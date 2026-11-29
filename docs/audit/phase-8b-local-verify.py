#!/usr/bin/env python3
"""Local Phase 8B checks against next start. Not the frozen production crawler.

Uses the frozen title, description, indexability, and server-HTML link rules,
with the request host replaced by the local server. Canonical tags are still
required to use https://theurologyplace.com.
"""

from __future__ import annotations

import html
import json
import os
import re
import subprocess
import tempfile
from collections import defaultdict
from html.parser import HTMLParser
from urllib.parse import parse_qs, urljoin, urlparse

ORIGIN = os.environ.get("PHASE8B_ORIGIN", "http://127.0.0.1:3020")
APEX = "https://theurologyplace.com"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FROZEN = os.path.join(os.path.dirname(__file__), "evidence", "2026-11-29-frozen-crawl-summary.json")
OUT = os.path.join(os.path.dirname(__file__), "evidence", "2026-11-29-phase-8b-local.json")
TITLE_WARN = 65
DESC_WARN = 160

CONSOLIDATED = {
    "/men/enlarged-prostate/contact-us": "/men/enlarged-prostate#contact-enlarged-prostate",
    "/men/enlarged-prostate/prostatic-artery-embolization/contact-us": "/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact",
    "/men/male-sexual-dysfunction/contact-us": "/men/male-sexual-dysfunction#contact-male-sexual-dysfunction",
    "/men/male-sexual-dysfunction/gainswave/contact-us": "/men/male-sexual-dysfunction/gainswave#contact-gainswave",
    "/men/male-sexual-dysfunction/peyronies/contact-us": "/men/male-sexual-dysfunction/peyronies#contact-peyronies",
    "/men/male-sexual-dysfunction/varicocele/contact-us": "/men/male-sexual-dysfunction/varicocele#men-varicocele-contact",
    "/men/prostate-cancer/contact-us": "/men/prostate-cancer#men-prostate-cancer-contact",
    "/men/prostate-cancer/prostate-biopsies/contact-us": "/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact",
    "/men/prostate-cancer/robotic-prostatectomy/contact-us": "/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact",
}

FAQ_PATHS = [
    "/men/adult-circumcision",
    "/men/enlarged-prostate",
    "/men/enlarged-prostate/laser-treatment",
    "/men/enlarged-prostate/rezum",
    "/men/low-testosterone",
    "/men/male-sexual-dysfunction/gainswave",
    "/men/prostate-cancer/robotic-prostatectomy",
    "/men/prostate-cancer/tulsa-for-prostate",
    "/men/vasectomy",
    "/women/bulkamid-for-stress-incontinence",
    "/women/emsella-for-incontinence",
    "/women/hormone-replacement-therapy",
    "/men/enlarged-prostate/urolift",
    "/men/male-sexual-dysfunction/peyronies",
    "/men/prostate-cancer/nuclear-medicine",
    "/men/bladder-cancer",
]


def curl(url: str) -> dict:
    body = tempfile.NamedTemporaryFile(delete=False)
    hdr = tempfile.NamedTemporaryFile(delete=False)
    body.close()
    hdr.close()
    cmd = [
        "curl", "-sS", "--max-redirs", "0", "-D", hdr.name, "-o", body.name,
        "-A", "Phase8BLocal/1.0", "--max-time", "30", "-w", "%{http_code}", url,
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=35)
    status = int((proc.stdout or "0").strip() or "0")
    raw = open(hdr.name, "rb").read().decode("iso-8859-1", "replace")
    data = open(body.name, "rb").read()
    os.unlink(body.name)
    os.unlink(hdr.name)
    headers = {}
    for line in raw.splitlines():
        if ":" in line and not line.upper().startswith("HTTP/"):
            key, value = line.split(":", 1)
            headers.setdefault(key.strip().lower(), []).append(value.strip())
    return {
        "status": status,
        "headers": headers,
        "location": headers.get("location", [""])[0],
        "body": data.decode("utf-8", "replace"),
        "error": (proc.stderr or "")[:200],
    }


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title_parts = []
        self._in_title = False
        self.metas = []
        self.anchors = []
        self.h1s = []
        self._in_h1 = False
        self._h1 = []
        self.canonical = ""
        self.ld = []
        self._in_ld = False
        self._ld = []
        self.ids = []

    def handle_starttag(self, tag, attrs):
        ad = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self._in_title = True
            self.title_parts = []
        if tag == "h1":
            self._in_h1 = True
            self._h1 = []
        if tag == "meta":
            self.metas.append(ad)
        if tag == "a" and "href" in ad:
            self.anchors.append(ad.get("href", ""))
        if tag == "link" and ad.get("rel", "").lower() == "canonical":
            self.canonical = ad.get("href", "")
        if tag == "script" and ad.get("type", "").lower() == "application/ld+json":
            self._in_ld = True
            self._ld = []
        if ad.get("id"):
            self.ids.append(ad["id"])

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag == "h1" and self._in_h1:
            self._in_h1 = False
            self.h1s.append(re.sub(r"\s+", " ", "".join(self._h1)).strip())
        if tag == "script" and self._in_ld:
            self._in_ld = False
            self.ld.append("".join(self._ld))

    def handle_data(self, data):
        if self._in_title:
            self.title_parts.append(data)
        if self._in_h1:
            self._h1.append(data)
        if self._in_ld:
            self._ld.append(data)


def meta_content(metas, name=None, prop=None):
    for meta in metas:
        if name and meta.get("name", "").lower() == name:
            return re.sub(r"\s+", " ", meta.get("content", "")).strip()
        if prop and meta.get("property", "").lower() == prop:
            return re.sub(r"\s+", " ", meta.get("content", "")).strip()
    return ""


def path_of(url: str) -> str:
    path = urlparse(url).path or "/"
    if path != "/" and path.endswith("/"):
        path = path[:-1]
    return path


def walk_types(node, found):
    if isinstance(node, dict):
        kind = node.get("@type")
        if isinstance(kind, str):
            found.append(kind)
        elif isinstance(kind, list):
            found.extend(str(item) for item in kind)
        for value in node.values():
            walk_types(value, found)
    elif isinstance(node, list):
        for item in node:
            walk_types(item, found)


def faq_entities(blocks):
    entities = []
    for raw in blocks:
        try:
            data = json.loads(raw)
        except json.JSONDecodeError:
            continue
        graph = data.get("@graph", [data]) if isinstance(data, dict) else []
        for node in graph:
            if not isinstance(node, dict):
                continue
            kind = node.get("@type")
            kinds = kind if isinstance(kind, list) else [kind]
            if "FAQPage" in kinds:
                entities.append(node)
    return entities


def main():
    frozen = json.load(open(FROZEN, encoding="utf-8"))
    original = frozen["summary"]["indexable_urls"]
    robots = curl(ORIGIN + "/robots.txt")
    sitemap_resp = curl(ORIGIN + "/sitemap.xml")
    locs = re.findall(r"<loc>([^<]+)</loc>", sitemap_resp["body"])
    robots_sitemap = re.findall(r"(?im)^Sitemap:\s*(\S+)", robots["body"])

    pages = {}
    for loc in locs:
        local = ORIGIN + path_of(loc)
        pages[path_of(loc)] = curl(local)

    analyses = {}
    for loc in locs:
        resp = pages[path_of(loc)]
        parser = Parser()
        parser.feed(resp["body"] if resp["status"] == 200 else "")
        title = re.sub(r"\s+", " ", "".join(parser.title_parts)).strip()
        description = meta_content(parser.metas, name="description")
        path = path_of(loc)
        canon_path = path_of(parser.canonical) if parser.canonical else ""
        canon_host = (urlparse(parser.canonical).hostname or "").lower().removeprefix("www.")
        robot_vals = [
            meta.get("content", "")
            for meta in parser.metas
            if meta.get("name", "").lower() in ("robots", "googlebot")
        ]
        robot_vals.extend(resp["headers"].get("x-robots-tag", []))
        noindex = any(token in " ".join(robot_vals).lower() for token in ("noindex", "none"))
        disallowed = path in ("/studio", "/circumcision-photos") or "/studio/" in (path + "/")
        html_ok = resp["status"] == 200 and ("<html" in resp["body"][:500].lower() or resp["body"].lstrip().lower().startswith("<!doctype"))
        canonical_ok = bool(parser.canonical) and canon_host == "theurologyplace.com" and canon_path == path
        indexable = resp["status"] == 200 and html_ok and not noindex and not disallowed and canonical_ok
        types = []
        parsed_ok = True
        for raw in parser.ld:
            try:
                walk_types(json.loads(raw), types)
            except json.JSONDecodeError:
                parsed_ok = False
                types.extend(re.findall(r'"@type"\s*:\s*"([^"]+)"', raw))
        faqs = faq_entities(parser.ld)
        questions = []
        for entity in faqs:
            for item in entity.get("mainEntity") or []:
                if not isinstance(item, dict):
                    continue
                answer = item.get("acceptedAnswer") or {}
                questions.append({
                    "name": item.get("name"),
                    "type": item.get("@type"),
                    "answer_type": answer.get("@type") if isinstance(answer, dict) else None,
                    "answer": answer.get("text") if isinstance(answer, dict) else None,
                })
        analyses[path] = {
            "path": path,
            "status": resp["status"],
            "location": resp["location"],
            "title": title,
            "title_len": len(title),
            "description": description,
            "description_len": len(description),
            "og_title": meta_content(parser.metas, prop="og:title"),
            "og_description": meta_content(parser.metas, prop="og:description"),
            "twitter_title": meta_content(parser.metas, name="twitter:title"),
            "twitter_description": meta_content(parser.metas, name="twitter:description"),
            "canonical": parser.canonical,
            "canonical_ok": canonical_ok,
            "h1s": parser.h1s,
            "indexable": indexable,
            "noindex": noindex,
            "ld_count": len(parser.ld),
            "ld_types": sorted(set(types)),
            "ld_parsed": parsed_ok,
            "faq_entities": len(faqs),
            "faq_questions": questions,
            "anchors": parser.anchors,
            "ids": parser.ids,
        }

    indexable = [row for row in analyses.values() if row["indexable"]]
    titles = defaultdict(list)
    descriptions = defaultdict(list)
    for row in indexable:
        titles[row["title"]].append(row["path"])
        descriptions[row["description"]].append(row["path"])

    inlinks = defaultdict(int)
    developer = []
    redirect_links = []
    broken_links = []
    checked_targets = {}
    for row in indexable:
        for href in row["anchors"]:
            if not href or href.startswith(("#", "mailto:", "tel:", "javascript:")):
                continue
            absolute = urljoin(APEX + row["path"], href)
            host = (urlparse(absolute).hostname or "").lower()
            if "vercel.app" in host or "vercel.app" in href.lower():
                developer.append({"source": row["path"], "href": href})
                continue
            if host not in ("theurologyplace.com", "127.0.0.1", ""):
                continue
            target = path_of(absolute)
            if target == row["path"]:
                continue
            inlinks[target] += 1
            if target not in checked_targets:
                checked_targets[target] = curl(ORIGIN + target)
            status = checked_targets[target]["status"]
            if status in (301, 302, 303, 307, 308):
                redirect_links.append({
                    "source": row["path"],
                    "target": target,
                    "status": status,
                    "location": checked_targets[target]["location"],
                })
            elif status >= 400 or status == 0:
                broken_links.append({"source": row["path"], "target": target, "status": status})

    indexable_paths = {row["path"] for row in indexable}
    orphans = sorted(path for path in indexable_paths if path != "/" and inlinks[path] == 0)

    redirects = []
    query = "utm_source=phase8b&utm_medium=local&utm_campaign=consolidation"
    for source, destination in CONSOLIDATED.items():
        resp = curl(f"{ORIGIN}{source}?{query}")
        dest_path, _, fragment = destination.partition("#")
        bare = curl(ORIGIN + dest_path)
        location = resp["location"]
        parsed = urlparse(location)
        redirects.append({
            "source": source,
            "destination": destination,
            "status": resp["status"],
            "location": location,
            "final_status": bare["status"],
            "query_before_fragment": (
                parsed.query == query
                and parsed.fragment == fragment
                and path_of(location) == dest_path
            ),
            "location_has_query_then_hash": f"?{query}#{fragment}" in location,
        })

    legacy = []
    for source, expect in (
        ("/urolift", "/men/enlarged-prostate/urolift"),
        ("/low-testosterone", "/men/low-testosterone"),
        ("/privacy-policy", "/patient-resources/privacy-policy-hipaa"),
    ):
        resp = curl(f"{ORIGIN}{source}?{query}")
        parsed = urlparse(resp["location"])
        final = curl(ORIGIN + expect)
        legacy.append({
            "source": source,
            "status": resp["status"],
            "location": resp["location"],
            "query_preserved": query in (resp["location"] or ""),
            "path": path_of(resp["location"]) if resp["location"] else "",
            "expected_path": expect,
            "final_status": final["status"],
        })

    reconciliation = []
    for url in original:
        path = path_of(url)
        if path in CONSOLIDATED:
            row = next(item for item in redirects if item["source"] == path)
            reconciliation.append({
                "url": url,
                "path": path,
                "class": "consolidated-308",
                "status": row["status"],
                "location": row["location"],
            })
        else:
            resp = pages.get(path) or curl(ORIGIN + path)
            analysis = analyses.get(path)
            reconciliation.append({
                "url": url,
                "path": path,
                "class": "indexable-200" if analysis and analysis["indexable"] else "unexpected",
                "status": resp["status"],
                "indexable": bool(analysis and analysis["indexable"]),
                "location": resp["location"],
            })

    privacy = analyses.get("/patient-resources/privacy-policy-hipaa", {})
    privacy_html = pages.get("/patient-resources/privacy-policy-hipaa", {}).get("body", "")
    contact_html = pages.get("/patient-resources/contact-us", {}).get("body", "")

    faq_rows = []
    for path in FAQ_PATHS:
        row = analyses.get(path)
        if not row:
            faq_rows.append({"path": path, "missing": True})
            continue
        body = pages[path]["body"]
        visible_text = re.sub(r"<script[\s\S]*?</script>", " ", body, flags=re.I)
        visible_text = re.sub(r"<[^>]+>", " ", visible_text)
        visible_text = html.unescape(re.sub(r"\s+", " ", visible_text))
        visible = []
        for question in row["faq_questions"]:
            name = question.get("name") or ""
            answer = question.get("answer") or ""
            def squash(value: str) -> str:
                return re.sub(r"\s+([.,;:!?])", r"\1", re.sub(r"\s+", " ", value)).strip()

            visible_cmp = squash(visible_text)
            lines = [squash(line) for line in answer.split("\n")]
            lines = [line for line in lines if line]
            answer_in_html = bool(lines) and all(line in visible_cmp for line in lines)
            visible.append({
                "question": name,
                "question_in_html": squash(name) in visible_cmp,
                "answer_in_html": answer_in_html,
                "valid_shape": question.get("type") == "Question" and question.get("answer_type") == "Answer" and bool(name) and bool(answer),
            })
        faq_rows.append({
            "path": path,
            "questions": len(row["faq_questions"]),
            "faq_entities": row["faq_entities"],
            "ld_count": row["ld_count"],
            "ld_parsed": row["ld_parsed"],
            "visible_correspondence": all(item["question_in_html"] and item["answer_in_html"] and item["valid_shape"] for item in visible),
            "questions_missing_from_html": [item["question"] for item in visible if not item["question_in_html"] or not item["answer_in_html"] or not item["valid_shape"]],
        })

    report = {
        "origin": ORIGIN,
        "sitemap_status": sitemap_resp["status"],
        "sitemap_count": len(locs),
        "sitemap_duplicate_count": len(locs) - len(set(locs)),
        "sitemap_non_apex": [loc for loc in locs if not loc.startswith(APEX + "/") and loc != APEX],
        "sitemap_with_fragment": [loc for loc in locs if "#" in loc],
        "sitemap_redirects": [
            {"loc": loc, "status": pages[path_of(loc)]["status"], "location": pages[path_of(loc)]["location"]}
            for loc in locs
            if pages[path_of(loc)]["status"] != 200
        ],
        "sitemap_locs": locs,
        "robots_sitemap": robots_sitemap,
        "robots_has_studio": "Disallow: /studio" in robots["body"],
        "robots_has_photos": "Disallow: /circumcision-photos" in robots["body"],
        "indexable_count": len(indexable),
        "indexable_paths": sorted(indexable_paths),
        "shared_h1s": {
            text: paths
            for text, paths in defaultdict(list, {text: [row["path"] for row in indexable if text in row["h1s"]] for text in {h for row in indexable for h in row["h1s"]}}).items()
            if len(paths) > 1
        },
        "long_titles": [{"path": row["path"], "len": row["title_len"], "title": row["title"]} for row in indexable if row["title_len"] > TITLE_WARN],
        "missing_titles": [row["path"] for row in indexable if row["title_len"] == 0],
        "duplicate_titles": {title: paths for title, paths in titles.items() if title and len(paths) > 1},
        "long_descriptions": [{"path": row["path"], "len": row["description_len"]} for row in indexable if row["description_len"] > DESC_WARN],
        "missing_descriptions": [row["path"] for row in indexable if row["description_len"] == 0],
        "duplicate_descriptions": {text: paths for text, paths in descriptions.items() if text and len(paths) > 1},
        "titles_missing_brand": [row["path"] for row in indexable if not row["title"].endswith("| The Urology Place")],
        "og_title_mismatch": [row["path"] for row in indexable if row["og_title"] != row["title"]],
        "twitter_title_mismatch": [row["path"] for row in indexable if row["twitter_title"] != row["title"]],
        "og_description_mismatch": [row["path"] for row in indexable if row["og_description"] != row["description"]],
        "twitter_description_mismatch": [row["path"] for row in indexable if row["twitter_description"] != row["description"]],
        "indexable_with_ld": sum(1 for row in indexable if row["ld_count"]),
        "ld_block_total": sum(row["ld_count"] for row in indexable),
        "faq_rows": faq_rows,
        "faq_question_total": sum(row.get("questions", 0) for row in faq_rows),
        "orphans": orphans,
        "developer_homepage_links": [item for item in developer if item["source"] == "/"],
        "developer_links": developer,
        "redirecting_internal_links": redirect_links,
        "broken_internal_links": broken_links,
        "inlink_scope": {
            "pages_parsed": len(indexable),
            "rule": "server-rendered a[href] on indexable HTML",
            "excluded": ["fragment-only", "mailto", "tel", "javascript", "external hosts other than the apex and the developer domain", "JavaScript-only links"],
        },
        "redirects": redirects,
        "legacy": legacy,
        "reconciliation": reconciliation,
        "reconciliation_counts": {
            "original": len(original),
            "indexable_200": sum(1 for row in reconciliation if row["class"] == "indexable-200"),
            "consolidated_308": sum(1 for row in reconciliation if row["class"] == "consolidated-308"),
            "unexpected": [row for row in reconciliation if row["class"] == "unexpected"],
        },
        "privacy": {
            "status": pages.get("/patient-resources/privacy-policy-hipaa", {}).get("status"),
            "canonical": privacy.get("canonical"),
            "ten_march": privacy_html.count("10 March 2026"),
            "twenty_nine_november": privacy_html.count("29 November 2026"),
            "march_23": privacy_html.count("23 March 2026"),
            "april_12": privacy_html.count("12 April 2026"),
            "sample_caption": privacy_html.count("Sample HIPAA"),
            "caption": "HIPAA consent form for text-message preferences (for reference only)" in privacy_html,
            "alt": 'alt="HIPAA Consent Form"' in privacy_html or "HIPAA Consent Form" in privacy_html,
            "asset": "44355d12e490cd73fb168a2d30eb83727550bb44" in privacy_html,
            "in_sitemap": any(path_of(loc) == "/patient-resources/privacy-policy-hipaa" for loc in locs),
            "ld_count": privacy.get("ld_count", 0),
            "contact_privacy_hrefs": sorted(set(re.findall(r'href="([^"]*privacy[^"]*)"', contact_html))),
        },
        "consolidated_in_sitemap": [loc for loc in locs if path_of(loc) in CONSOLIDATED],
        "tulsa_contact_linked": "/men/prostate-cancer/tulsa-for-prostate/contact-us" in (pages.get("/men/prostate-cancer/tulsa-for-prostate", {}).get("body") or ""),
        "tulsa_out_of_town": "/patient-resources/out-of-town-patients" in (pages.get("/men/prostate-cancer/tulsa-for-prostate", {}).get("body") or ""),
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as handle:
        json.dump(report, handle, indent=2)
    print(json.dumps({
        "sitemap": report["sitemap_count"],
        "indexable": report["indexable_count"],
        "orphans": report["orphans"],
        "shared_h1s": report["shared_h1s"],
        "long_titles": len(report["long_titles"]),
        "long_descriptions": len(report["long_descriptions"]),
        "missing_titles": report["missing_titles"],
        "duplicate_titles": report["duplicate_titles"],
        "missing_descriptions": report["missing_descriptions"],
        "duplicate_descriptions": list(report["duplicate_descriptions"])[:5],
        "og_title_mismatch": report["og_title_mismatch"],
        "twitter_title_mismatch": report["twitter_title_mismatch"],
        "og_description_mismatch": report["og_description_mismatch"],
        "twitter_description_mismatch": report["twitter_description_mismatch"],
        "brand": report["titles_missing_brand"],
        "ld_pages": report["indexable_with_ld"],
        "ld_blocks": report["ld_block_total"],
        "faq_questions": report["faq_question_total"],
        "faq_problems": [row for row in faq_rows if row.get("missing") or not row.get("visible_correspondence") or row.get("faq_entities") != 1],
        "redirect_failures": [row for row in redirects if row["status"] != 308 or not row["query_before_fragment"] or row["final_status"] != 200],
        "legacy": legacy,
        "reconciliation": report["reconciliation_counts"],
        "sitemap_redirects": report["sitemap_redirects"],
        "broken": report["broken_internal_links"][:10],
        "redirecting_links": report["redirecting_internal_links"][:15],
        "developer": report["developer_links"],
        "privacy": report["privacy"],
        "robots": report["robots_sitemap"],
        "consolidated_in_sitemap": report["consolidated_in_sitemap"],
        "tulsa": [report["tulsa_contact_linked"], report["tulsa_out_of_town"]],
    }, indent=2))


if __name__ == "__main__":
    main()
