#!/usr/bin/env python3
"""Production measurements for Phase 8C. Not the frozen November 26 crawler.

Does not modify baseline-crawl.py, historical evidence, or production content.
Does not submit appointment forms.
"""

from __future__ import annotations

import html
import json
import os
import re
import subprocess
import tempfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from urllib.parse import parse_qsl, urlencode, urljoin, urlparse

ORIGIN = "https://theurologyplace.com"
APEX = "https://theurologyplace.com"
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
TITLE_WARN = 65
DESC_WARN = 160
QUERY = "ref=phase8c&utm_source=phase8c&utm_medium=audit&utm_campaign=consolidation"
FROZEN = os.path.join(
    os.path.dirname(__file__), "evidence", "2026-11-29-frozen-crawl-summary.json"
)
OUT = os.path.join(
    os.path.dirname(__file__), "evidence", "2026-11-29-phase-8c-production.json"
)

CONSOLIDATED = [
    ("/men/enlarged-prostate/contact-us", "/men/enlarged-prostate", "contact-enlarged-prostate", "Enlarged Prostate"),
    ("/men/enlarged-prostate/prostatic-artery-embolization/contact-us", "/men/enlarged-prostate/prostatic-artery-embolization", "men-pae-contact", "Prostatic Artery Embolization (PAE)"),
    ("/men/male-sexual-dysfunction/contact-us", "/men/male-sexual-dysfunction", "contact-male-sexual-dysfunction", "Erectile Dysfunction Treatment"),
    ("/men/male-sexual-dysfunction/gainswave/contact-us", "/men/male-sexual-dysfunction/gainswave", "contact-gainswave", "GAINSWave"),
    ("/men/male-sexual-dysfunction/peyronies/contact-us", "/men/male-sexual-dysfunction/peyronies", "contact-peyronies", "Peyronie's Disease"),
    ("/men/male-sexual-dysfunction/varicocele/contact-us", "/men/male-sexual-dysfunction/varicocele", "men-varicocele-contact", "Varicocele"),
    ("/men/prostate-cancer/contact-us", "/men/prostate-cancer", "men-prostate-cancer-contact", "Prostate Cancer"),
    ("/men/prostate-cancer/prostate-biopsies/contact-us", "/men/prostate-cancer/psa-transperineal-prostate-biopsy", "men-prostate-biopsy-contact", "Prostate Cancer"),
    ("/men/prostate-cancer/robotic-prostatectomy/contact-us", "/men/prostate-cancer/robotic-prostatectomy", "men-robotic-prostatectomy-contact", "Prostate Cancer"),
]
CONSOLIDATED_PATHS = {row[0] for row in CONSOLIDATED}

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

DEV_PATHS = [
    "/",
    "/men/vasectomy",
    "/men/kidney-stones",
    "/men/low-testosterone",
    "/men/enlarged-prostate/urolift",
    "/sitemap.xml",
    "/robots.txt",
    "/patient-resources/blog",
    "/about-us",
]

FORM_LABELS = [
    "Website",
    "First Name",
    "Last Name",
    "Phone Number",
    "Email",
    "Appointment Reason",
    "Best Way to Reach Me",
    "Best Time to Reach Me",
    "Message",
]


def curl(url: str, accept: str = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8") -> dict:
    body = tempfile.NamedTemporaryFile(delete=False)
    hdr = tempfile.NamedTemporaryFile(delete=False)
    body.close()
    hdr.close()
    cmd = [
        "curl", "-sS", "--max-redirs", "0", "-D", hdr.name, "-o", body.name,
        "-A", UA, "-H", f"Accept: {accept}", "-H", "Accept-Language: en-US,en;q=0.9",
        "--compressed", "-H", "Accept-Encoding: gzip, deflate",
        "--max-time", "30", "-w", "%{http_code}", url,
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=40)
        status = int((proc.stdout or "").strip() or "0")
        raw = open(hdr.name, "rb").read().decode("iso-8859-1", "replace")
        data = open(body.name, "rb").read()
        error = (proc.stderr or "")[:200] if status == 0 else ""
    except (subprocess.TimeoutExpired, ValueError) as exc:
        status, raw, data, error = 0, "", b"", str(exc)
    finally:
        os.unlink(body.name)
        os.unlink(hdr.name)
    headers = {}
    for line in raw.splitlines():
        if ":" in line and not line.upper().startswith("HTTP/"):
            key, value = line.split(":", 1)
            headers.setdefault(key.strip().lower(), []).append(value.strip())
    return {
        "url": url,
        "status": status,
        "headers": headers,
        "body": data.decode("utf-8", "replace"),
        "location": headers.get("location", [""])[0],
        "error": error,
    }


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title_parts = []
        self.in_title = False
        self.h1s = []
        self.in_h1 = False
        self.h1_parts = []
        self.metas = []
        self.canonical = ""
        self.ld = []
        self.in_ld = False
        self.ld_parts = []
        self.anchors = []
        self.ids = []

    def handle_starttag(self, tag, attrs):
        ad = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self.in_title = True
        if tag == "h1":
            self.in_h1 = True
            self.h1_parts = []
        if tag == "meta":
            self.metas.append(ad)
        if tag == "link" and ad.get("rel", "").lower() == "canonical":
            self.canonical = ad.get("href", "")
        if tag == "script" and ad.get("type", "").lower() == "application/ld+json":
            self.in_ld = True
            self.ld_parts = []
        if tag == "a" and ad.get("href"):
            self.anchors.append(ad["href"])
        if ad.get("id"):
            self.ids.append(ad["id"])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "h1" and self.in_h1:
            text = re.sub(r"\s+", " ", "".join(self.h1_parts)).strip()
            if text:
                self.h1s.append(text)
            self.in_h1 = False
        if tag == "script" and self.in_ld:
            self.ld.append("".join(self.ld_parts))
            self.in_ld = False

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)
        if self.in_h1:
            self.h1_parts.append(data)
        if self.in_ld:
            self.ld_parts.append(data)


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


def squash(value: str) -> str:
    return re.sub(r"\s+([.,;:!?])", r"\1", re.sub(r"\s+", " ", value or "")).strip()


def follow(url: str, limit: int = 4):
    hops = []
    current = url
    seen = []
    for _ in range(limit):
        if current in seen:
            hops.append({"url": current, "status": 0, "location": "", "loop": True})
            break
        seen.append(current)
        resp = curl(current)
        hops.append({"url": current, "status": resp["status"], "location": resp["location"], "body": resp["body"], "headers": resp["headers"]})
        if resp["status"] not in (301, 302, 303, 307, 308) or not resp["location"]:
            break
        current = urljoin(current, resp["location"].split("#", 1)[0])
    return hops


def analyze(path: str, resp: dict) -> dict:
    parser = Parser()
    parser.feed(resp["body"] if resp["status"] == 200 else "")
    title = re.sub(r"\s+", " ", "".join(parser.title_parts)).strip()
    description = meta_content(parser.metas, name="description")
    canon_path = path_of(parser.canonical) if parser.canonical else ""
    canon_host = (urlparse(parser.canonical).hostname or "").lower().removeprefix("www.")
    robot_vals = [
        meta.get("content", "")
        for meta in parser.metas
        if meta.get("name", "").lower() in ("robots", "googlebot")
    ]
    robot_vals.extend(resp["headers"].get("x-robots-tag", []))
    noindex = any(token in " ".join(robot_vals).lower() for token in ("noindex", "none"))
    html_ok = resp["status"] == 200 and ("<html" in resp["body"][:800].lower() or resp["body"].lstrip().lower().startswith("<!doctype"))
    canonical_ok = bool(parser.canonical) and canon_host == "theurologyplace.com" and canon_path == path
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
    return {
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
        "noindex": noindex,
        "html_ok": html_ok,
        "indexable": resp["status"] == 200 and html_ok and not noindex and canonical_ok,
        "h1s": parser.h1s,
        "h1_count": len(parser.h1s),
        "ld_count": len(parser.ld),
        "ld_types": sorted(set(types)),
        "ld_parsed": parsed_ok,
        "faq_entities": len(faqs),
        "faq_questions": questions,
        "anchors": parser.anchors,
        "ids": parser.ids,
        "body": resp["body"],
    }


def main():
    frozen = json.load(open(FROZEN, encoding="utf-8"))
    original = frozen["summary"]["indexable_urls"]
    robots = curl(ORIGIN + "/robots.txt", accept="text/plain")
    sitemap_resp = curl(ORIGIN + "/sitemap.xml", accept="application/xml,text/xml,*/*")
    locs = re.findall(r"<loc>\s*([^<]+)\s*</loc>", sitemap_resp["body"])
    robots_sitemap = re.findall(r"(?im)^Sitemap:\s*(\S+)", robots["body"])

    fetch_paths = []
    for loc in locs:
        fetch_paths.append(path_of(loc))
    for url in original:
        fetch_paths.append(path_of(url))
    fetch_paths.extend([
        "/men/prostate-cancer/tulsa-for-prostate/contact-us",
        "/patient-resources/out-of-town-patients",
        "/privacy-policy",
        "/studio",
        "/circumcision-photos",
    ])
    fetch_paths = list(dict.fromkeys(fetch_paths))

    pages = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(curl, ORIGIN + path): path for path in fetch_paths}
        for fut in as_completed(futs):
            path = futs[fut]
            pages[path] = fut.result()

    analyses = {path: analyze(path, resp) for path, resp in pages.items() if path not in CONSOLIDATED_PATHS}

    redirects = []
    for source, dest, fragment, reason in CONSOLIDATED:
        hops = follow(f"{ORIGIN}{source}?{QUERY}")
        first = hops[0]
        location = first["location"]
        parsed = urlparse(urljoin(ORIGIN, location)) if location else None
        dest_resp = pages.get(dest) or curl(ORIGIN + dest)
        body = dest_resp["body"]
        id_count = len(re.findall(rf'id="{re.escape(fragment)}"', body))
        labels_present = all(label in body for label in FORM_LABELS)
        sms = "SMS" in body or "text message" in body.lower()
        source_values = re.findall(r'name="sourcePath" value="([^"]+)"', body)
        reason_prop = reason in body and ("defaultAppointmentReason" in body or "appointmentReason" in body)
        redirects.append({
            "source": source,
            "destination_path": dest,
            "fragment": fragment,
            "expected_reason": reason,
            "first_status": first["status"],
            "location": location,
            "hop_count": len(hops),
            "hop_statuses": [hop["status"] for hop in hops],
            "loop": any(hop.get("loop") for hop in hops),
            "query_keys": dict(parse_qsl(parsed.query)) if parsed else {},
            "location_path": path_of(location) if location else "",
            "location_fragment": parsed.fragment if parsed else "",
            "query_before_fragment": bool(parsed) and parsed.query and parsed.fragment == fragment and f"?{parsed.query}#{fragment}" in location,
            "utm_preserved": bool(parsed) and dict(parse_qsl(parsed.query)).get("utm_source") == "phase8c" and dict(parse_qsl(parsed.query)).get("utm_medium") == "audit" and dict(parse_qsl(parsed.query)).get("utm_campaign") == "consolidation",
            "ref_preserved": bool(parsed) and dict(parse_qsl(parsed.query)).get("ref") == "phase8c",
            "final_status": dest_resp["status"],
            "anchor_count": id_count,
            "scroll_mt": f'id="{fragment}"' in body and "scroll-mt-28" in body,
            "form_present": "<form" in body.lower(),
            "labels_present": labels_present,
            "sms_choice_present": sms,
            "source_path_values_on_destination": sorted(set(source_values)),
            "reason_present_in_html": reason_prop,
            "enabled_controls_note": "HTML contains the form fields. Browser pass confirms the selected reason and that controls are usable.",
        })

    indexable = []
    for loc in locs:
        row = analyses.get(path_of(loc))
        if row and row["indexable"]:
            indexable.append(row)
    indexable_paths = {row["path"] for row in indexable}

    titles = defaultdict(list)
    descriptions = defaultdict(list)
    h1_map = defaultdict(list)
    for row in indexable:
        titles[row["title"]].append(row["path"])
        descriptions[row["description"]].append(row["path"])
        for text in row["h1s"]:
            h1_map[text].append(row["path"])

    inlinks = defaultdict(int)
    developer = []
    internal_to_consolidated = []
    for row in indexable:
        for href in row["anchors"]:
            if not href or href.startswith(("#", "mailto:", "tel:", "javascript:")):
                continue
            absolute = urljoin(APEX + row["path"], href)
            host = (urlparse(absolute).hostname or "").lower()
            if "vercel.app" in host or "vercel.app" in href.lower():
                developer.append({"source": row["path"], "href": href})
                continue
            if host not in ("theurologyplace.com", ""):
                continue
            target = path_of(absolute)
            if target == row["path"]:
                continue
            inlinks[target] += 1
            if target in CONSOLIDATED_PATHS:
                internal_to_consolidated.append({"source": row["path"], "target": target, "href": href})

    orphans = sorted(path for path in indexable_paths if path != "/" and inlinks[path] == 0)

    reconciliation = []
    for url in original:
        path = path_of(url)
        if path in CONSOLIDATED_PATHS:
            row = next(item for item in redirects if item["source"] == path)
            kind = "approved-permanent-redirect" if row["first_status"] == 308 else "unexpected"
            reconciliation.append({"path": path, "class": kind, "status": row["first_status"], "location_path": row["location_path"], "fragment": row["location_fragment"]})
        else:
            row = analyses.get(path)
            kind = "indexable-200" if row and row["indexable"] else "unexpected"
            reconciliation.append({"path": path, "class": kind, "status": None if not row else row["status"], "indexable": bool(row and row["indexable"]), "canonical_ok": None if not row else row["canonical_ok"], "noindex": None if not row else row["noindex"]})

    faq_rows = []
    for path in FAQ_PATHS:
        row = analyses.get(path)
        if not row:
            faq_rows.append({"path": path, "missing": True})
            continue
        visible_text = re.sub(r"<script[\s\S]*?</script>", " ", row["body"], flags=re.I)
        visible_text = re.sub(r"<style[\s\S]*?</style>", " ", visible_text, flags=re.I)
        visible_text = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", visible_text)))
        visible_cmp = squash(visible_text)
        missing = []
        for question in row["faq_questions"]:
            name = squash(question.get("name") or "")
            answer = question.get("answer") or ""
            lines = [squash(line) for line in answer.split("\n")]
            lines = [line for line in lines if line]
            ok = (
                question.get("type") == "Question"
                and question.get("answer_type") == "Answer"
                and bool(name)
                and bool(lines)
                and name in visible_cmp
                and all(line in visible_cmp for line in lines)
            )
            if not ok:
                missing.append(name or "(blank)")
        faq_rows.append({
            "path": path,
            "questions": len(row["faq_questions"]),
            "faq_entities": row["faq_entities"],
            "ld_count": row["ld_count"],
            "ld_parsed": row["ld_parsed"],
            "visible_correspondence": not missing and row["faq_entities"] == 1,
            "questions_failing_correspondence": missing,
        })

    privacy = analyses.get("/patient-resources/privacy-policy-hipaa", {})
    privacy_html = privacy.get("body", "")
    visible_policy = re.sub(r"<script[\s\S]*?</script>", " ", privacy_html, flags=re.I)
    visible_policy = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", visible_policy)))
    dates = re.findall(r"\d{1,2} [A-Z][a-z]+ 2026", visible_policy)
    imgs = re.findall(r'<img[^>]+>', privacy_html, flags=re.I)
    img_alts = re.findall(r'<img[^>]*alt="([^"]*)"', privacy_html, flags=re.I)
    img_srcs = re.findall(r'<img[^>]*src="([^"]+)"', privacy_html, flags=re.I)
    caption_match = re.search(r"HIPAA consent form for text-message preferences \(for reference only\)", visible_policy)
    contact_hrefs = {}
    for path, row in analyses.items():
        if "contact" not in path and path not in ("/",):
            continue
        hrefs = sorted(set(re.findall(r'href="([^"]*privacy[^"]*)"', row.get("body", ""), flags=re.I)))
        if hrefs:
            contact_hrefs[path] = hrefs

    privacy_redirect = follow(ORIGIN + "/privacy-policy?" + QUERY)
    tulsa = analyses.get("/men/prostate-cancer/tulsa-for-prostate", {})
    tulsa_contact = analyses.get("/men/prostate-cancer/tulsa-for-prostate/contact-us", {})
    tulsa_hrefs = [href for href in tulsa.get("anchors", []) if "contact-us" in href or "out-of-town" in href]

    legacy = []
    for source, expect, permanent in (
        ("/urolift", "/men/enlarged-prostate/urolift", True),
        ("/low-testosterone", "/men/low-testosterone", True),
        ("/privacy-policy", "/patient-resources/privacy-policy-hipaa", False),
    ):
        hops = follow(f"{ORIGIN}{source}?{QUERY}")
        first = hops[0]
        parsed = urlparse(urljoin(ORIGIN, first["location"])) if first["location"] else None
        legacy.append({
            "source": source,
            "status": first["status"],
            "location": first["location"],
            "path": path_of(first["location"]) if first["location"] else "",
            "expected_path": expect,
            "query_preserved": bool(parsed) and "utm_source=phase8c" in (parsed.query or ""),
            "permanent": first["status"] in (301, 308),
            "expected_permanent": permanent,
            "final_status": pages.get(expect, {}).get("status"),
            "hop_statuses": [hop["status"] for hop in hops],
        })

    dev = []
    for path in DEV_PATHS:
        resp = curl("https://theurologyplace.vercel.app" + path)
        loc = resp["location"]
        parsed = urlparse(urljoin("https://theurologyplace.com", loc)) if loc else None
        dev.append({
            "path": path,
            "status": resp["status"],
            "location_host": parsed.hostname if parsed else "",
            "location_path": path_of(loc) if loc else "",
            "permanent": resp["status"] in (301, 308),
        })

    exclusions = {
        "/studio": {"status": pages.get("/studio", {}).get("status"), "robots": "/studio" in robots["body"]},
        "/circumcision-photos": {"status": pages.get("/circumcision-photos", {}).get("status"), "robots": "/circumcision-photos" in robots["body"]},
    }

    type_pages = defaultdict(int)
    for row in indexable:
        for kind in row["ld_types"]:
            type_pages[kind] += 1

    schema_results = []
    for path in FAQ_PATHS:
        row = analyses.get(path)
        if not row:
            schema_results.append({"path": path, "error": "page missing"})
            continue
        doc = "<!doctype html><html><head>" + "".join(
            f'<script type="application/ld+json">{block}</script>' for block in Parser().feed(row["body"]) or []
        )
        # Re-parse blocks directly from the stored analysis by extracting scripts again.
        parser = Parser()
        parser.feed(row["body"])
        wrapped = "<!doctype html><html><head>" + "".join(
            f"<script type=\"application/ld+json\">{block}</script>" for block in parser.ld
        ) + "</head><body></body></html>"
        proc = subprocess.run(
            [
                "curl", "-sS", "--max-time", "45",
                "-A", UA,
                "-H", "Content-Type: application/x-www-form-urlencoded",
                "--data-urlencode", f"url={ORIGIN}{path}",
                "https://validator.schema.org/validate",
            ],
            capture_output=True,
            text=True,
            timeout=50,
        )
        raw = proc.stdout or ""
        if raw.startswith(")]}'"):
            raw = raw[4:]
        parsed_validator = None
        try:
            parsed_validator = json.loads(raw) if raw.strip().startswith("{") else None
        except json.JSONDecodeError:
            parsed_validator = None
        fetch_status = None
        errors = None
        warnings = None
        if isinstance(parsed_validator, dict):
            errors = parsed_validator.get("totalNumErrors")
            warnings = parsed_validator.get("totalNumWarnings")
            fetch_status = (parsed_validator.get("fetch") or {}).get("status") if isinstance(parsed_validator.get("fetch"), dict) else parsed_validator.get("fetch")
        schema_results.append({
            "path": path,
            "http_ok": proc.returncode == 0 and bool(raw.strip()),
            "parsed": parsed_validator is not None,
            "errors": errors,
            "warnings": warnings,
            "fetch": fetch_status,
            "response_prefix": (proc.stdout or "")[:80],
            "stderr": (proc.stderr or "")[:160],
            "extracted_blocks": len(parser.ld),
            "note": "URL submission to validator.schema.org. Extracted-block fallback is recorded only as block count.",
        })
        del wrapped
        del doc

    report = {
        "origin": ORIGIN,
        "sitemap_status": sitemap_resp["status"],
        "sitemap_count": len(locs),
        "sitemap_duplicate_count": len(locs) - len(set(locs)),
        "sitemap_non_apex": [loc for loc in locs if not loc.startswith(APEX)],
        "sitemap_with_fragment": [loc for loc in locs if "#" in loc],
        "sitemap_not_200": [
            {"loc": loc, "status": pages[path_of(loc)]["status"], "location": pages[path_of(loc)]["location"]}
            for loc in locs if pages[path_of(loc)]["status"] != 200
        ],
        "robots_status": robots["status"],
        "robots_sitemap": robots_sitemap,
        "robots_disallow": [ln for ln in robots["body"].splitlines() if ln.lower().startswith("disallow")],
        "indexable_count": len(indexable),
        "indexable_paths": sorted(indexable_paths),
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
        "h1_not_one": [{"path": row["path"], "count": row["h1_count"], "h1s": row["h1s"]} for row in indexable if row["h1_count"] != 1],
        "shared_h1s": {text: paths for text, paths in h1_map.items() if len(set(paths)) > 1},
        "indexable_with_ld": sum(1 for row in indexable if row["ld_count"]),
        "ld_block_total": sum(row["ld_count"] for row in indexable),
        "ld_unparsed": [row["path"] for row in indexable if not row["ld_parsed"]],
        "ld_type_page_counts": dict(type_pages),
        "faq_rows": faq_rows,
        "faq_page_count": sum(1 for row in faq_rows if row.get("faq_entities")),
        "faq_question_total": sum(row.get("questions", 0) for row in faq_rows),
        "orphans": orphans,
        "developer_links": developer,
        "developer_homepage_links": [item for item in developer if item["source"] == "/"],
        "internal_links_to_consolidated": internal_to_consolidated,
        "redirects": redirects,
        "reconciliation_counts": dict(defaultdict(int, {row["class"]: 0 for row in reconciliation})),
        "reconciliation": reconciliation,
        "legacy": legacy,
        "developer_domain": dev,
        "exclusions": exclusions,
        "tulsa": {
            "page_status": tulsa.get("status"),
            "page_indexable": tulsa.get("indexable"),
            "contact_status": tulsa_contact.get("status"),
            "contact_indexable": tulsa_contact.get("indexable"),
            "contact_canonical": tulsa_contact.get("canonical"),
            "relevant_hrefs": tulsa_hrefs,
            "out_of_town_status": pages.get("/patient-resources/out-of-town-patients", {}).get("status"),
        },
        "privacy": {
            "status": privacy.get("status"),
            "indexable": privacy.get("canonical_ok") and privacy.get("status") == 200 and not privacy.get("noindex"),
            "canonical": privacy.get("canonical"),
            "ld_count": privacy.get("ld_count"),
            "ld_types": privacy.get("ld_types"),
            "h1s": privacy.get("h1s"),
            "visible_2026_dates": dates,
            "ten_march_count": visible_policy.count("10 March 2026"),
            "sample_count": visible_policy.lower().count("sample"),
            "hippa_text_count": visible_policy.count("HIPPA"),
            "caption_exact": bool(caption_match),
            "img_alts": img_alts,
            "img_srcs": img_srcs[:4],
            "img_count": len(imgs),
            "narrative_markers": {
                "information": "information" in visible_policy.lower(),
                "sms": "SMS" in visible_policy or "text message" in visible_policy.lower(),
                "security": "security" in visible_policy.lower(),
                "rights": "right" in visible_policy.lower(),
            },
            "contact_privacy_hrefs": contact_hrefs,
            "privacy_policy_redirect": [
                {"status": hop["status"], "location": hop["location"]} for hop in privacy_redirect
            ],
        },
    }
    counts = defaultdict(int)
    for row in reconciliation:
        counts[row["class"]] += 1
    report["reconciliation_counts"] = dict(counts)
    report["schema_validator"] = schema_results

    # Drop page bodies before writing.
    for row in report["redirects"]:
        row.pop("body", None)
    with open(OUT, "w", encoding="utf-8") as handle:
        json.dump(report, handle, indent=2)
        handle.write("\n")
    print(json.dumps({
        "sitemap_count": report["sitemap_count"],
        "indexable_count": report["indexable_count"],
        "orphans": report["orphans"],
        "long_titles": len(report["long_titles"]),
        "long_descriptions": len(report["long_descriptions"]),
        "ld_block_total": report["ld_block_total"],
        "faq_question_total": report["faq_question_total"],
        "reconciliation_counts": report["reconciliation_counts"],
        "redirect_statuses": [row["first_status"] for row in report["redirects"]],
        "schema_parsed": sum(1 for row in schema_results if row.get("parsed")),
    }, indent=2))


if __name__ == "__main__":
    main()
