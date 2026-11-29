#!/usr/bin/env python3
"""Supplemental internal-link check. Not part of the frozen November 26 crawler.

Reads public HTML, records source-to-target anchors, and checks destinations.
Does not modify docs/audit/baseline-crawl.py or production.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import tempfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlencode, urljoin, urlparse, urlunparse

ORIGIN = "https://theurologyplace.com"
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
OUT = os.path.join(os.path.dirname(__file__), "evidence", "2026-11-29-supplemental-links.json")
SUMMARY = "/tmp/urology-audit/summary.json"

ARTICLE_CHECKS = [
    {
        "name": "urolift-article",
        "page": f"{ORIGIN}/patient-resources/blog/urolift-myths-and-misconceptions",
        "expected_path": "/men/enlarged-prostate/urolift",
    },
    {
        "name": "testosterone-article",
        "page": f"{ORIGIN}/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors",
        "expected_path": "/men/low-testosterone",
    },
]


def curl(url: str, accept: str = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"):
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
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=35)
    except subprocess.TimeoutExpired:
        os.unlink(body.name)
        os.unlink(hdr.name)
        return {"url": url, "status": 0, "headers": {}, "body": "", "location": "", "error": "timeout"}
    try:
        status = int((proc.stdout or "").strip() or "0")
    except ValueError:
        status = 0
    raw = open(hdr.name, "rb").read().decode("iso-8859-1", "replace")
    data = open(body.name, "rb").read()
    os.unlink(body.name)
    os.unlink(hdr.name)
    headers = {}
    for line in raw.splitlines():
        if ":" in line and not line.upper().startswith("HTTP/"):
            k, v = line.split(":", 1)
            headers.setdefault(k.strip().lower(), []).append(v.strip())
    location = headers.get("location", [""])[0]
    return {
        "url": url,
        "status": status,
        "headers": headers,
        "body": data.decode("utf-8", "replace"),
        "location": location,
        "error": (proc.stderr or "")[:200] if status == 0 else "",
    }


def chain(url: str):
    hops = []
    current = url
    seen = set()
    for _ in range(8):
        if current in seen:
            hops.append({"url": current, "status": 0, "location": "", "error": "loop"})
            break
        seen.add(current)
        resp = curl(url=current)
        hops.append({"url": current, "status": resp["status"], "location": resp["location"], "error": resp["error"]})
        if resp["status"] in (301, 302, 303, 307, 308) and resp["location"]:
            current = urljoin(current, resp["location"])
            continue
        return hops, resp
    return hops, None


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ld_blocks = 0
        self._in_ld = False
        self._ld = []

    def handle_starttag(self, tag, attrs):
        ad = {k.lower(): (v or "") for k, v in attrs}
        if tag == "a" and "href" in ad:
            self.links.append({"href": ad.get("href", ""), "rel": ad.get("rel", "")})
        if tag == "script" and ad.get("type", "").lower() == "application/ld+json":
            self._in_ld = True
            self._ld = []

    def handle_endtag(self, tag):
        if tag == "script" and self._in_ld:
            self._in_ld = False
            self.ld_blocks += 1

    def handle_data(self, data):
        if self._in_ld:
            self._ld.append(data)


def norm_path(url: str, base: str):
    if not url or url.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
        return None
    absolute = urljoin(base, url)
    parts = urlparse(absolute)
    host = (parts.hostname or "").lower()
    if host.startswith("www."):
        host = host[4:]
    if host not in ("theurologyplace.com", "theurologyplace.vercel.app"):
        return None
    path = parts.path or "/"
    if path != "/" and path.endswith("/"):
        path = path[:-1]
    return {
        "host": host,
        "path": path,
        "query": parts.query,
        "absolute": absolute,
        "key": f"https://{host}{path}",
    }


def main():
    summary = json.load(open(SUMMARY))
    pages = [p["url"] for p in summary["pages"]]
    indexable = set(summary["summary"]["indexable_urls"])
    html_by_url = {}
    parsed = {}

    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(curl, url): url for url in pages}
        for fut in as_completed(futs):
            url = futs[fut]
            resp = fut.result()
            html_by_url[url] = resp

    edges = []
    ld_counts = {}
    faq_pages = []
    for url, resp in html_by_url.items():
        parser = LinkParser()
        body = resp["body"] if resp["status"] == 200 else ""
        if body:
            parser.feed(body)
        ld_counts[url] = parser.ld_blocks
        if "FAQPage" in body:
            faq_pages.append(url)
        questionish = len(re.findall(r"<button[^>]*>[^<]*\?", body))
        if questionish:
            faq_pages.append({"url": url, "question_buttons": questionish, "faqpage_in_html": "FAQPage" in body})
        for link in parser.links:
            rel = link["rel"].lower()
            if "nofollow" in rel:
                continue
            target = norm_path(link["href"], url)
            if not target:
                continue
            if target["host"] != "theurologyplace.com":
                edges.append({
                    "source": url,
                    "href": link["href"],
                    "rel": link["rel"],
                    "target_key": target["key"],
                    "kind": "developer-or-other-internal-host",
                })
                continue
            if target["key"] == url.rstrip("/") or (url.endswith("/") and target["path"] == "/"):
                # self links still recorded only when path differs after norm; skip exact self
                if target["path"] == urlparse(url).path.rstrip("/") or (target["path"] == "/" and urlparse(url).path in ("", "/")):
                    continue
            edges.append({
                "source": url,
                "href": link["href"],
                "rel": link["rel"],
                "target_key": target["key"],
                "target_path": target["path"],
                "query": target["query"],
                "kind": "internal",
            })

    internal = [e for e in edges if e["kind"] == "internal"]
    unique_targets = sorted({e["target_key"] for e in internal})
    target_status = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(chain, url): url for url in unique_targets}
        for fut in as_completed(futs):
            url = futs[fut]
            hops, final = fut.result()
            target_status[url] = {
                "hops": [{"status": h["status"], "location": h["location"]} for h in hops],
                "final_status": hops[-1]["status"] if hops else 0,
                "final_url": hops[-1]["url"] if hops else url,
            }

    broken = []
    redirecting = []
    for edge in internal:
        info = target_status.get(edge["target_key"])
        if not info:
            continue
        statuses = [h["status"] for h in info["hops"]]
        if any(s >= 400 or s == 0 for s in statuses) or (info["final_status"] and info["final_status"] >= 400):
            broken.append({**edge, "chain": info})
        elif statuses and statuses[0] in (301, 302, 303, 307, 308):
            redirecting.append({**edge, "chain": info})

    # collapse redirecting to unique target chains
    redirect_targets = {}
    for edge in redirecting:
        redirect_targets.setdefault(edge["target_key"], {"chain": edge["chain"], "sources": []})
        redirect_targets[edge["target_key"]]["sources"].append(edge["source"])

    probe_paths = [
        "/low-testosterone", "/urolift", "/men/urolift", "/enlarged-prostate/urolift",
        "/treatments/low-testosterone", "/treatments/urolift", "/services/low-testosterone",
        "/services/urolift", "/mens-health/low-testosterone", "/mens-health/urolift",
        "/low-t", "/testosterone", "/testosterone-replacement", "/urolift-system",
        "/prostatic-urethral-lift", "/men/low-testosterone/contact-us",
    ]
    linked_keys = {e["target_key"] for e in internal}
    probes = []
    for path in probe_paths:
        key = ORIGIN + path
        hops, _ = chain(key)
        probes.append({
            "url": key,
            "linked_from_html": key in linked_keys,
            "hops": [{"status": h["status"], "location": h["location"]} for h in hops],
        })

    articles = []
    for spec in ARTICLE_CHECKS:
        resp = html_by_url.get(spec["page"]) or curl(spec["page"])
        hrefs = []
        parser = LinkParser()
        if resp["status"] == 200:
            parser.feed(resp["body"])
        for link in parser.links:
            target = norm_path(link["href"], spec["page"])
            if target and target["path"] in ("/urolift", "/low-testosterone", spec["expected_path"], "/men/urolift"):
                hrefs.append({"href": link["href"], "rel": link["rel"], "path": target["path"]})
        dest = ORIGIN + spec["expected_path"]
        hops, _ = chain(dest)
        articles.append({
            "name": spec["name"],
            "page": spec["page"],
            "page_status": resp["status"],
            "matching_hrefs": hrefs,
            "direct_expected": any(h["path"] == spec["expected_path"] for h in hrefs),
            "legacy_href_present": any(h["path"] in ("/urolift", "/low-testosterone") for h in hrefs),
            "canonical_chain": [{"status": h["status"], "location": h["location"]} for h in hops],
        })

    query_checks = []
    for path, expect in (
        ("/urolift", "/men/enlarged-prostate/urolift"),
        ("/low-testosterone", "/men/low-testosterone"),
    ):
        url = f"{ORIGIN}{path}?utm_source=phase7&utm_medium=audit"
        hops, _ = chain(url)
        locs = [h["location"] for h in hops if h["location"]]
        query_checks.append({
            "url": url,
            "hops": [{"status": h["status"], "location": h["location"]} for h in hops],
            "permanent": bool(hops) and hops[0]["status"] in (301, 308),
            "query_preserved": any("utm_source=phase7" in (h["location"] or "") for h in hops),
            "lands_on_expected_path": any(urlparse(urljoin(ORIGIN, h["location"])).path.rstrip("/") == expect for h in hops if h["location"]),
        })

    # privacy and contact form excerpts
    privacy_url = f"{ORIGIN}/patient-resources/privacy-policy-hipaa"
    privacy = html_by_url.get(privacy_url, {})
    pbody = privacy.get("body", "")
    contact_url = f"{ORIGIN}/patient-resources/contact-us"
    contact = html_by_url.get(contact_url, {})
    cbody = contact.get("body", "")
    privacy_hrefs = sorted(set(re.findall(r'href="([^"]*privacy[^"]*)"', cbody, re.I)))
    # also other pages' privacy hrefs that are not the canonical path
    privacy_link_edges = [
        e for e in internal
        if "privacy" in e["target_path"] or "privacy" in e["href"].lower()
    ]

    indexable_ld = {u: n for u, n in ld_counts.items() if u in indexable}
    report = {
        "html_pages_fetched": len(pages),
        "html_200": sum(1 for r in html_by_url.values() if r["status"] == 200),
        "internal_edges": len(internal),
        "unique_internal_targets": len(unique_targets),
        "broken_internal_edges": broken,
        "redirecting_internal_targets": {
            k: {"sources": sorted(set(v["sources"])), "chain": v["chain"], "source_count": len(set(v["sources"]))}
            for k, v in sorted(redirect_targets.items())
        },
        "developer_host_edges": [e for e in edges if e["kind"] != "internal"],
        "legacy_probes": probes,
        "articles": articles,
        "query_preservation": query_checks,
        "json_ld_blocks_by_url": ld_counts,
        "json_ld_blocks_indexable_total": sum(indexable_ld.values()),
        "json_ld_blocks_all_html_total": sum(ld_counts.values()),
        "indexable_pages_with_ld": sum(1 for n in indexable_ld.values() if n),
        "faq_signals": [x for x in faq_pages if isinstance(x, dict)],
        "faqpage_string_pages": [u for u, n in ld_counts.items() if "FAQPage" in (html_by_url[u].get("body") or "")],
        "privacy": {
            "status": privacy.get("status"),
            "march_23": pbody.count("23 March 2026"),
            "12_april": pbody.count("12 April 2026"),
            "29_november": pbody.count("29 November 2026"),
            "last_updated_banner": len(re.findall(r"Last updated", pbody)),
            "last_updated_colon": pbody.count("Last Updated:"),
            "sample_caption": pbody.count("Sample HIPAA consent form (for reference only)"),
            "consent_image": "79e3abf56acd4c982dbb4c1969bf60645ee874cc" in pbody or "cdn.sanity.io" in pbody,
            "effective_date_sentence": " ".join(re.findall(r".{0,80}Effective Date.{0,160}", pbody)[:3]),
            "canonical": re.search(r'rel="canonical" href="([^"]+)"', pbody).group(1) if re.search(r'rel="canonical" href="([^"]+)"', pbody) else "",
            "in_sitemap": any("privacy-policy-hipaa" in row["loc"] for row in summary["sitemap_rows"]),
            "ld_blocks": ld_counts.get(privacy_url, 0),
            "faqpage": "FAQPage" in pbody,
        },
        "contact_privacy_hrefs": privacy_hrefs,
        "privacy_link_targets": sorted({e["target_key"] for e in privacy_link_edges}),
        "privacy_redirect_edge_count": sum(1 for e in privacy_link_edges if target_status.get(e["target_key"], {}).get("hops", [{}])[0].get("status") in (301, 302, 303, 307, 308)),
    }
    # drop bulky html from consideration; report is structured
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(report, f, indent=2)
    print("WROTE", OUT)
    print("broken_edges", len(broken))
    print("redirect_targets", len(redirect_targets))
    print("ld_indexable", report["json_ld_blocks_indexable_total"], "pages_with_ld", report["indexable_pages_with_ld"])
    print("faq_pages", len(report["faq_signals"]), "faqpage_string", len(report["faqpage_string_pages"]))
    print("articles", json.dumps(articles, indent=2)[:4000])
    print("query", json.dumps(query_checks, indent=2))
    print("privacy", json.dumps(report["privacy"], indent=2)[:2000])
    print("contact_privacy", privacy_hrefs)
    if broken:
        print("BROKEN SAMPLE", json.dumps(broken[:8], indent=2)[:3000])
    print("REDIRECT TARGETS")
    for k, v in list(redirect_targets.items())[:30]:
        print(k, v["chain"]["hops"], "sources", len(set(v["sources"])))


if __name__ == "__main__":
    main()
