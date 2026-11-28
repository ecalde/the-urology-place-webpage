#!/usr/bin/env python3
"""Reproducible production crawl for The Urology Place SEO audit.

Measurement rules (keep stable across audit runs):
- User-Agent: current Chrome desktop string below.
- Accept-Encoding: gzip, deflate, br, with curl --compressed.
- Do not follow redirects on the first request. Record the chain, then fetch the final URL.
- Permanent redirects are 301 and 308. Temporary redirects are 302 and 307.
- A sitemap URL is "redirected" when its first response is 3xx, even if the hop is a permanent host canonicalization.
- A sitemap URL is "broken" when the chain ends in a 4xx or 5xx, or the chain exceeds 8 hops.
- Technically indexable: final HTTP 200, HTML, not disallowed by robots.txt, no noindex/none in meta robots, meta googlebot, or X-Robots-Tag, and canonical is absent or normalizes to the same origin-stripped path.
- Title warning: more than 65 characters. Description warning: more than 160 characters.
- Those length thresholds are warnings, not automatic errors.
- Public page: technically indexable HTML URL.
- Incoming crawlable link: <a href> from another fetched HTML document, without rel=nofollow, normalized to https://theurologyplace.com<path> with trailing slash removed.
- Asset sample prefers homepage resources, then other pages, capped as ASSET_CAPS.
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
from urllib.parse import urljoin, urlparse

OUT_DIR = "/tmp/urology-audit"
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
GOOGLEBOT = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
ORIGIN = "https://theurologyplace.com"
WORKERS = 8
TITLE_WARN = 65
DESC_WARN = 160
ASSET_CAPS = {"script": 60, "style": 30, "image": 40}

EXTRA_PATHS = [
    "/low-testosterone",
    "/urolift",
    "/men/urolift",
    "/men/low-testosterone",
    "/men/enlarged-prostate/urolift",
    "/enlarged-prostate/urolift",
    "/treatments/low-testosterone",
    "/treatments/urolift",
    "/services/low-testosterone",
    "/services/urolift",
    "/mens-health/low-testosterone",
    "/mens-health/urolift",
    "/low-t",
    "/testosterone",
    "/testosterone-replacement",
    "/urolift-system",
    "/prostatic-urethral-lift",
    "/men/low-testosterone/contact-us",
    "/men/enlarged-prostate/urolift/contact-us",
    "/privacy-policy",
    "/patient-resources/privacy-policy-hipaa",
    "/circumcision-photos",
    "/studio",
    "/men/bladder-cancer/zusduri-bcg",
    "/men/bladder-cancer/zusduri-bcg-en-block",
    "/men/prostate-cancer/prostate-biopsy",
    "/men/prostate-cancer/transperineal-prostate-biopsy",
    "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
]

VERCEL_PATHS = [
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


def curl(url: str, ua: str = UA, accept: str = "*/*", encoding: bool = True, max_time: int = 30):
    """encoding=True sends gzip/deflate and lets curl decode. This curl build cannot decode brotli."""
    body = tempfile.NamedTemporaryFile(delete=False)
    hdr = tempfile.NamedTemporaryFile(delete=False)
    body.close()
    hdr.close()
    cmd = [
        "curl",
        "-sS",
        "--max-redirs",
        "0",
        "-D",
        hdr.name,
        "-o",
        body.name,
        "-A",
        ua,
        "-H",
        f"Accept: {accept}",
        "-H",
        "Accept-Language: en-US,en;q=0.9",
        "--max-time",
        str(max_time),
    ]
    if encoding:
        cmd += ["--compressed", "-H", "Accept-Encoding: gzip, deflate"]
    cmd += ["-w", "%{http_code}", url]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=max_time + 5)
    except subprocess.TimeoutExpired:
        os.unlink(body.name)
        os.unlink(hdr.name)
        return {"url": url, "status": 0, "error": "timeout", "headers": {}, "body": b"", "location": ""}
    code_txt = (proc.stdout or "").strip()
    try:
        status = int(code_txt or "0")
    except ValueError:
        status = 0
    raw_headers = open(hdr.name, "rb").read().decode("iso-8859-1", "replace")
    data = open(body.name, "rb").read()
    os.unlink(body.name)
    os.unlink(hdr.name)
    headers = {}
    for line in raw_headers.splitlines():
        if ":" in line and not line.upper().startswith("HTTP/"):
            k, v = line.split(":", 1)
            headers.setdefault(k.strip().lower(), []).append(v.strip())
    location = headers.get("location", [""])[0]
    if status == 0 and proc.returncode != 0:
        return {
            "url": url,
            "status": 0,
            "error": (proc.stderr or "curl failed")[:300],
            "headers": headers,
            "body": data,
            "location": location,
        }
    return {"url": url, "status": status, "error": "", "headers": headers, "body": data, "location": location}


def header(resp, name: str) -> str:
    return " ".join(resp["headers"].get(name.lower(), []))


def chain(url: str, ua: str = UA, accept: str = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"):
    hops = []
    current = url
    seen = set()
    final = None
    for _ in range(8):
        if current in seen:
            hops.append({"url": current, "status": 0, "location": "", "error": "loop"})
            break
        seen.add(current)
        resp = curl(current, ua=ua, accept=accept)
        hop = {
            "url": current,
            "status": resp["status"],
            "location": resp["location"],
            "error": resp["error"],
            "content_type": header(resp, "content-type"),
            "content_encoding": header(resp, "content-encoding"),
            "x_robots": header(resp, "x-robots-tag"),
            "cache": header(resp, "x-vercel-cache"),
        }
        hops.append(hop)
        if resp["status"] in (301, 302, 303, 307, 308) and resp["location"]:
            current = urljoin(current, resp["location"])
            continue
        final = resp
        break
    else:
        hops.append({"url": current, "status": 0, "location": "", "error": "too many redirects"})
    return hops, final


def norm_internal(url: str, base: str = ORIGIN):
    if not url or url.startswith(("mailto:", "tel:", "javascript:", "data:")):
        return None
    absolute = urljoin(base, url)
    parts = urlparse(absolute)
    if parts.scheme not in ("http", "https"):
        return None
    host = (parts.hostname or "").lower()
    if host.startswith("www."):
        host = host[4:]
    path = parts.path or "/"
    if path != "/" and path.endswith("/"):
        path = path[:-1]
    if host == "theurologyplace.com":
        return f"https://theurologyplace.com{path}"
    if host == "theurologyplace.vercel.app":
        return f"https://theurologyplace.vercel.app{path}"
    return absolute.split("#")[0]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_title = False
        self.title_parts = []
        self.in_h1 = False
        self.h1_class = ""
        self.h1_parts = []
        self.h1s = []
        self.metas = []
        self.anchors = []
        self.resources = []
        self.in_ld = False
        self.ld_parts = []
        self.ld = []
        self.viewport = ""
        self.skip_depth = 0
        self._tag_stack = []

    def handle_starttag(self, tag, attrs):
        a = {k.lower(): (v or "") for k, v in attrs}
        tag = tag.lower()
        self._tag_stack.append(tag)
        if tag in ("script", "style", "noscript"):
            self.skip_depth += 1
        if tag == "title":
            self.in_title = True
        if tag == "h1":
            self.in_h1 = True
            self.h1_class = a.get("class", "")
            self.h1_parts = []
        if tag == "meta":
            self.metas.append(a)
            if a.get("name", "").lower() == "viewport":
                self.viewport = a.get("content", "")
        if tag == "a":
            self.anchors.append({"href": a.get("href", ""), "rel": a.get("rel", "")})
        if tag == "link":
            rel = a.get("rel", "").lower()
            href = a.get("href", "")
            if "stylesheet" in rel and href:
                self.resources.append({"kind": "style", "url": href})
            if rel == "canonical" or "canonical" in rel.split():
                self.resources.append({"kind": "canonical", "url": href})
        if tag == "script":
            src = a.get("src", "")
            typ = a.get("type", "").lower()
            if src:
                self.resources.append({"kind": "script", "url": src})
            if typ == "application/ld+json":
                self.in_ld = True
                self.ld_parts = []
        if tag == "img":
            self.resources.append(
                {
                    "kind": "image",
                    "url": a.get("src", ""),
                    "alt": a.get("alt"),
                    "has_alt": "alt" in a,
                }
            )
        if tag == "source":
            src = a.get("src") or a.get("srcset", "").split(",")[0].strip().split(" ")[0]
            if src:
                self.resources.append({"kind": "image", "url": src, "alt": "", "has_alt": True})

    def handle_endtag(self, tag):
        tag = tag.lower()
        if self._tag_stack:
            self._tag_stack.pop()
        if tag in ("script", "style", "noscript") and self.skip_depth:
            self.skip_depth -= 1
        if tag == "title":
            self.in_title = False
        if tag == "h1" and self.in_h1:
            text = re.sub(r"\s+", " ", "".join(self.h1_parts)).strip()
            self.h1s.append({"text": text, "class": self.h1_class})
            self.in_h1 = False
        if tag == "script" and self.in_ld:
            raw = "".join(self.ld_parts).strip()
            if raw:
                self.ld.append(raw[:20000])
            self.in_ld = False

    def handle_data(self, data):
        if self.in_title and self.skip_depth == 0:
            self.title_parts.append(data)
        if self.in_h1 and self.skip_depth == 0:
            self.h1_parts.append(data)
        if self.in_ld:
            self.ld_parts.append(data)


def robots_disallows(robots_txt: str, path: str) -> bool:
    blocks = []
    for line in robots_txt.splitlines():
        line = line.split("#", 1)[0].strip()
        if not line or ":" not in line:
            continue
        key, val = [p.strip() for p in line.split(":", 1)]
        lk = key.lower()
        if lk == "user-agent":
            blocks.append((val.lower(), []))
        elif lk == "disallow" and blocks:
            blocks[-1][1].append(val)
    star = []
    google = []
    for agent, dis in blocks:
        if agent == "*":
            star.extend(dis)
        elif "googlebot" in agent:
            google.extend(dis)
    chosen = google or star

    def match(rule: str, path: str) -> bool:
        if not rule:
            return False
        pattern = re.escape(rule).replace(r"\*", ".*")
        return re.match("^" + pattern, path) is not None

    return any(match(rule, path) for rule in chosen)


def has_noindex(values: list[str]) -> bool:
    for value in values:
        tokens = [t.strip().lower() for t in value.split(",")]
        if "noindex" in tokens or "none" in tokens:
            return True
    return False


def ld_types(raw_blocks: list[str]) -> list[str]:
    types = []

    def walk(node):
        if isinstance(node, dict):
            t = node.get("@type")
            if isinstance(t, str):
                types.append(t)
            elif isinstance(t, list):
                types.extend(str(x) for x in t)
            for v in node.values():
                walk(v)
        elif isinstance(node, list):
            for item in node:
                walk(item)

    for raw in raw_blocks:
        try:
            walk(json.loads(raw))
        except Exception:
            found = re.findall(r'"@type"\s*:\s*"([^"]+)"', raw)
            types.extend(found)
    return types


def load_static_paths() -> list[str]:
    root = "/Users/edwincalderon/Documents/github/theurologyplace-webpage/studio/routeInventory.generated.ts"
    text = open(root, encoding="utf-8").read()
    paths = re.findall(r'"path":\s*"([^"]+)"', text)
    return [p for p in paths if "[" not in p]


def load_extra_file() -> list[str]:
    path = os.path.join(OUT_DIR, "extra-urls.txt")
    if not os.path.exists(path):
        return []
    return [line.strip() for line in open(path, encoding="utf-8") if line.strip()]


def analyze_html(final_url: str, resp) -> dict:
    ctype = header(resp, "content-type")
    body = resp["body"]
    try:
        html = body.decode("utf-8")
    except UnicodeDecodeError:
        html = body.decode("utf-8", "replace")
    parser = PageParser()
    try:
        parser.feed(html)
    except Exception as exc:
        parser.feed_error = str(exc)
    title = re.sub(r"\s+", " ", "".join(parser.title_parts)).strip()
    metas = parser.metas
    desc = ""
    robot_vals = []
    for meta in metas:
        name = (meta.get("name") or meta.get("property") or "").lower()
        content = meta.get("content", "")
        if name in ("description", "og:description") and name == "description" and not desc:
            desc = re.sub(r"\s+", " ", content).strip()
        if name in ("robots", "googlebot"):
            robot_vals.append(content)
    canonical = ""
    for res in parser.resources:
        if res["kind"] == "canonical" and res.get("url"):
            canonical = urljoin(final_url, res["url"])
            break
    xrobots = header(resp, "x-robots-tag")
    if xrobots:
        robot_vals.append(xrobots)
    path = urlparse(final_url).path or "/"
    if path != "/" and path.endswith("/"):
        path = path[:-1]
    disallowed = robots_disallows(ROBOTS_TXT, path)
    noindex = has_noindex(robot_vals)
    canon_norm = norm_internal(canonical, final_url) if canonical else ""
    self_norm = norm_internal(final_url)
    canonical_mismatch = bool(canon_norm and canon_norm.startswith("https://theurologyplace.com") and canon_norm != self_norm)
    html_ok = "html" in ctype.lower() or html.lstrip().lower().startswith("<!doctype html") or "<html" in html[:500].lower()
    reasons = []
    if resp["status"] != 200:
        reasons.append(f"status {resp['status']}")
    if not html_ok:
        reasons.append("not html")
    if disallowed:
        reasons.append("robots.txt disallow")
    if noindex:
        reasons.append("noindex")
    if canonical_mismatch:
        reasons.append(f"canonical {canon_norm}")
    indexable = resp["status"] == 200 and html_ok and not disallowed and not noindex and not canonical_mismatch
    anchors = []
    for anchor in parser.anchors:
        href = anchor["href"].strip()
        if not href or href.startswith("#"):
            continue
        target = norm_internal(href, final_url)
        if not target:
            continue
        anchors.append({"target": target, "rel": anchor["rel"], "raw": href})
    types = ld_types(parser.ld)
    imgs = [r for r in parser.resources if r["kind"] == "image" and r.get("url")]
    return {
        "title": title,
        "title_len": len(title),
        "description": desc,
        "description_len": len(desc),
        "h1s": parser.h1s,
        "canonical": canonical,
        "robots": robot_vals,
        "noindex": noindex,
        "disallowed": disallowed,
        "indexable": indexable,
        "reasons": reasons,
        "anchors": anchors,
        "resources": [r for r in parser.resources if r["kind"] in ("script", "style", "image")],
        "ld_types": types,
        "ld_count": len(parser.ld),
        "viewport": parser.viewport,
        "html_len": len(html),
        "itemtype": len(re.findall(r"itemtype\s*=\s*['\"]https?://schema.org", html, re.I)),
        "analytics": {
            "googletagmanager": "googletagmanager.com" in html,
            "gtag": "gtag(" in html or "gtag.js" in html,
            "ga4": bool(re.search(r"\bG-[A-Z0-9]{6,}\b", html)),
            "gtm": bool(re.search(r"\bGTM-[A-Z0-9]+\b", html)),
            "facebook_pixel": "fbq(" in html or "connect.facebook.net" in html,
            "callrail": "callrail" in html.lower(),
            "clarity": "clarity.ms" in html,
        },
        "vercel_hrefs": sorted({a["raw"] for a in anchors if "vercel.app" in a["raw"].lower() or "vercel.app" in a["target"]}),
        "html_has_vercel": "vercel.app" in html.lower(),
    }


ROBOTS_TXT = ""


def main():
    global ROBOTS_TXT
    os.makedirs(OUT_DIR, exist_ok=True)
    robots_resp = curl(ORIGIN + "/robots.txt", accept="text/plain")
    ROBOTS_TXT = robots_resp["body"].decode("utf-8", "replace")
    open(os.path.join(OUT_DIR, "robots.txt"), "w").write(ROBOTS_TXT)
    sm_hops, sm_final = chain(ORIGIN + "/sitemap.xml", accept="application/xml,text/xml,*/*")
    sm_body = sm_final["body"].decode("utf-8", "replace") if sm_final else ""
    open(os.path.join(OUT_DIR, "sitemap.xml"), "w").write(sm_body)
    locs = re.findall(r"<loc>\s*([^<]+)\s*</loc>", sm_body)
    print(f"SITEMAP_LOCS {len(locs)} robots_status {robots_resp['status']} sitemap_status {sm_hops[0]['status']}", flush=True)

    seeds = []
    for loc in locs:
        seeds.append(loc.strip())
    for path in load_static_paths() + EXTRA_PATHS:
        seeds.append(ORIGIN + path)
    for extra in load_extra_file():
        seeds.append(extra if extra.startswith("http") else ORIGIN + extra)

    # First wave: seeds. Later waves: newly discovered internal HTML links.
    seen = set()
    queue = []
    for url in seeds:
        n = norm_internal(url) or url
        key = url if "://" in url else n
        if url not in seen:
            seen.add(url)
            queue.append(url)

    page_records = {}
    order = []

    def fetch_one(url):
        hops, final = chain(url)
        record = {"requested": url, "hops": [{k: h[k] for k in ("url", "status", "location", "error", "content_type", "x_robots") if k in h} for h in hops]}
        if final and final["status"] == 200 and "html" in header(final, "content-type").lower():
            record["analysis"] = analyze_html(hops[-1]["url"], final)
            record["final_url"] = hops[-1]["url"]
        elif final:
            record["final_url"] = hops[-1]["url"]
            record["final_status"] = final["status"]
            record["content_type"] = header(final, "content-type")
        else:
            record["final_url"] = hops[-1]["url"] if hops else url
            record["final_status"] = hops[-1]["status"] if hops else 0
        return record

    wave = 0
    while queue and len(page_records) < 450:
        wave += 1
        batch = queue
        queue = []
        print(f"WAVE {wave} urls {len(batch)}", flush=True)
        with ThreadPoolExecutor(max_workers=WORKERS) as pool:
            futs = {pool.submit(fetch_one, url): url for url in batch}
            for fut in as_completed(futs):
                url = futs[fut]
                try:
                    rec = fut.result()
                except Exception as exc:
                    rec = {"requested": url, "error": str(exc), "hops": []}
                page_records[url] = rec
                order.append(url)
                analysis = rec.get("analysis")
                if not analysis:
                    continue
                for anchor in analysis["anchors"]:
                    target = anchor["target"]
                    if not target.startswith(ORIGIN):
                        continue
                    if target not in seen and target not in page_records:
                        path = urlparse(target).path
                        if path.startswith(("/_next", "/images", "/api", "/studio")):
                            continue
                        seen.add(target)
                        queue.append(target)
        if wave >= 4:
            break

    # Sitemap evaluation uses the exact <loc> request.
    sitemap_rows = []
    for loc in locs:
        rec = page_records.get(loc)
        if not rec:
            sitemap_rows.append({"loc": loc, "first": None, "final_status": None, "class": "not-fetched"})
            continue
        hops = rec.get("hops") or []
        first = hops[0]["status"] if hops else 0
        last = hops[-1]["status"] if hops else 0
        if first in (301, 302, 303, 307, 308):
            kind = "redirected"
            if last >= 400 or last == 0:
                kind = "redirected-broken"
        elif first >= 400 or first == 0:
            kind = "broken"
        elif first == 200:
            kind = "ok"
        else:
            kind = f"other-{first}"
        sitemap_rows.append(
            {
                "loc": loc,
                "first": first,
                "location": hops[0].get("location") if hops else "",
                "final": hops[-1]["url"] if hops else "",
                "final_status": last,
                "hops": [h["status"] for h in hops],
                "class": kind,
            }
        )

    # Unique final HTML pages.
    finals = {}
    for rec in page_records.values():
        analysis = rec.get("analysis")
        if not analysis:
            continue
        final_url = norm_internal(rec.get("final_url") or "") or rec.get("final_url")
        prev = finals.get(final_url)
        if prev is None or len(analysis.get("anchors") or []) > len(prev.get("anchors") or []):
            finals[final_url] = analysis
            finals[final_url]["final_url"] = final_url

    incoming = defaultdict(set)
    for src, analysis in finals.items():
        for anchor in analysis["anchors"]:
            if "nofollow" in anchor["rel"].lower():
                continue
            target = anchor["target"]
            if target.startswith(ORIGIN) and target != src:
                incoming[target].add(src)

    indexable = []
    excluded = []
    for url, analysis in sorted(finals.items()):
        row = {
            "url": url,
            "indexable": analysis["indexable"],
            "reasons": analysis["reasons"],
            "title": analysis["title"],
            "title_len": analysis["title_len"],
            "description_len": analysis["description_len"],
            "description": analysis["description"],
            "h1s": [h["text"] for h in analysis["h1s"]],
            "h1_classes": [h["class"] for h in analysis["h1s"]],
            "canonical": analysis["canonical"],
            "ld_types": analysis["ld_types"],
            "ld_count": analysis["ld_count"],
            "itemtype": analysis["itemtype"],
            "inlinks": len(incoming.get(url, [])),
            "viewport": bool(analysis["viewport"]),
        }
        if analysis["indexable"]:
            indexable.append(row)
        else:
            excluded.append(row)

    def dup_groups(rows, key):
        groups = defaultdict(list)
        for row in rows:
            value = row[key].strip()
            if value:
                groups[value].append(row["url"])
        return {k: v for k, v in groups.items() if len(v) > 1}

    title_dups = dup_groups(indexable, "title")
    desc_dups = dup_groups(indexable, "description")
    h1_key_rows = []
    multi_h1 = []
    zero_h1 = []
    for row in indexable:
        if len(row["h1s"]) == 0:
            zero_h1.append(row["url"])
        elif len(row["h1s"]) > 1:
            multi_h1.append({"url": row["url"], "h1s": row["h1s"], "classes": row["h1_classes"]})
        else:
            h1_key_rows.append(row)
    h1_dups = defaultdict(list)
    for row in h1_key_rows:
        h1_dups[row["h1s"][0]].append(row["url"])
    h1_dups = {k: v for k, v in h1_dups.items() if len(v) > 1}

    long_titles = [r for r in indexable if r["title_len"] > TITLE_WARN]
    long_desc = [r for r in indexable if r["description_len"] > DESC_WARN]
    missing_title = [r["url"] for r in indexable if r["title_len"] == 0]
    missing_desc = [r["url"] for r in indexable if r["description_len"] == 0]
    orphans = [r["url"] for r in indexable if r["url"] != ORIGIN and r["inlinks"] == 0]

    # Assets
    asset_urls = {"script": [], "style": [], "image": []}
    seen_assets = set()

    def push_assets(analysis, priority=False):
        for res in analysis["resources"]:
            kind = res["kind"]
            if kind not in asset_urls or not res.get("url"):
                continue
            absolute = urljoin(ORIGIN + "/", res["url"])
            if absolute in seen_assets:
                continue
            host = (urlparse(absolute).hostname or "").lower()
            if host not in ("theurologyplace.com", "www.theurologyplace.com", "theurologyplace.vercel.app"):
                continue
            seen_assets.add(absolute)
            item = (0 if priority else 1, absolute, kind)
            asset_urls[kind].append(item)

    home = finals.get(ORIGIN)
    if home:
        push_assets(home, True)
    for url, analysis in finals.items():
        if url != ORIGIN:
            push_assets(analysis, False)

    asset_results = []
    asset_jobs = []
    for kind, items in asset_urls.items():
        items.sort()
        for item in items[: ASSET_CAPS[kind]]:
            asset_jobs.append((kind, item[1]))

    def fetch_asset(kind, url):
        # Do not decode. Header must still show Content-Encoding. Offer gzip only;
        # a separate brotli probe is recorded for one file.
        body = tempfile.NamedTemporaryFile(delete=False)
        hdr = tempfile.NamedTemporaryFile(delete=False)
        body.close()
        hdr.close()
        cmd = [
            "curl", "-sS", "--max-redirs", "0", "-D", hdr.name, "-o", body.name,
            "-A", UA, "-H", "Accept: */*", "-H", "Accept-Encoding: gzip, deflate",
            "--max-time", "30", "-w", "%{http_code}", url,
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=35)
        raw_headers = open(hdr.name, "rb").read().decode("iso-8859-1", "replace")
        os.unlink(body.name)
        os.unlink(hdr.name)
        headers = {}
        status_line = ""
        for line in raw_headers.splitlines():
            if line.upper().startswith("HTTP/"):
                status_line = line
            elif ":" in line:
                k, v = line.split(":", 1)
                headers.setdefault(k.strip().lower(), []).append(v.strip())
        try:
            status = int((proc.stdout or "0").strip() or "0")
        except ValueError:
            status = 0
        location = headers.get("location", [""])[0]
        return {
            "kind": kind,
            "url": url,
            "first": status,
            "location": location,
            "final_status": status,
            "content_encoding": " ".join(headers.get("content-encoding", [])),
            "content_type": " ".join(headers.get("content-type", [])),
            "content_length": " ".join(headers.get("content-length", [])),
            "redirected": status in (301, 302, 303, 307, 308),
            "status_line": status_line,
        }

    with ThreadPoolExecutor(max_workers=WORKERS) as pool:
        futs = [pool.submit(fetch_asset, k, u) for k, u in asset_jobs]
        for fut in as_completed(futs):
            asset_results.append(fut.result())

    # Uncompressed control: one JS file without Accept-Encoding.
    uncompressed_control = None
    js_sample = next((a["url"] for a in asset_results if a["kind"] == "script" and a["final_status"] == 200), None)
    if js_sample:
        bare = curl(js_sample, accept="*/*", encoding=False)
        uncompressed_control = {
            "url": js_sample,
            "status": bare["status"],
            "content_encoding": header(bare, "content-encoding"),
            "content_length": header(bare, "content-length"),
            "bytes": len(bare["body"]),
        }

    # Developer domain.
    vercel = []
    for path in VERCEL_PATHS:
        hops, _final = chain("https://theurologyplace.vercel.app" + ("" if path == "/" else path))
        vercel.append({"path": path, "hops": [{"url": h["url"], "status": h["status"], "location": h.get("location", "")} for h in hops]})

    # Googlebot comparison.
    gbot = []
    for path in ["/", "/men/vasectomy", "/men/low-testosterone", "/robots.txt"]:
        hops, final = chain(ORIGIN + path if path != "/robots.txt" else ORIGIN + "/robots.txt", ua=GOOGLEBOT)
        gbot.append({"path": path, "first": hops[0]["status"] if hops else 0, "final": hops[-1]["url"] if hops else "", "x_robots": hops[-1].get("x_robots", "") if hops else ""})

    # Homepage specific.
    home_analysis = finals.get(ORIGIN, {})
    privacy = finals.get(ORIGIN + "/patient-resources/privacy-policy-hipaa", {})
    privacy_links = []
    if privacy:
        for anchor in privacy.get("anchors", []):
            privacy_links.append({"raw": anchor["raw"], "target": anchor["target"], "rel": anchor["rel"]})

    # Status of legacy probes.
    probes = []
    for path in EXTRA_PATHS:
        url = ORIGIN + path
        rec = page_records.get(url)
        if not rec:
            probes.append({"url": url, "missing": True})
            continue
        hops = rec.get("hops") or []
        probes.append(
            {
                "url": url,
                "hops": [h["status"] for h in hops],
                "final": hops[-1]["url"] if hops else "",
                "location": hops[0].get("location") if hops else "",
            }
        )

    http_errors = []
    for url, rec in page_records.items():
        hops = rec.get("hops") or []
        if not hops:
            continue
        last = hops[-1]["status"]
        first = hops[0]["status"]
        if first >= 400 or last >= 400 or first == 0 or last == 0:
            http_errors.append(
                {
                    "url": url,
                    "hops": [h["status"] for h in hops],
                    "final": hops[-1]["url"],
                    "location": hops[0].get("location", ""),
                }
            )
    vercel_mentions = []
    for url, analysis in sorted(finals.items()):
        if analysis.get("vercel_hrefs") or analysis.get("html_has_vercel"):
            vercel_mentions.append({"url": url, "hrefs": analysis.get("vercel_hrefs") or []})

    img_stats = {"total": 0, "missing_alt_attr": 0, "empty_alt": 0}
    for analysis in finals.values():
        for res in analysis["resources"]:
            if res["kind"] != "image":
                continue
            img_stats["total"] += 1
            if not res.get("has_alt"):
                img_stats["missing_alt_attr"] += 1
            elif not (res.get("alt") or "").strip():
                img_stats["empty_alt"] += 1

    analytics_any = defaultdict(int)
    for analysis in finals.values():
        for k, v in analysis["analytics"].items():
            if v:
                analytics_any[k] += 1

    summary = {
        "robots_status": robots_resp["status"],
        "robots_sitemap_line": [ln for ln in ROBOTS_TXT.splitlines() if "sitemap" in ln.lower()],
        "robots_disallow": [ln for ln in ROBOTS_TXT.splitlines() if ln.lower().startswith("disallow")],
        "sitemap_loc_count": len(locs),
        "sitemap_www": sum(1 for loc in locs if "://www." in loc),
        "sitemap_apex": sum(1 for loc in locs if "://theurologyplace.com" in loc and "://www." not in loc),
        "sitemap_class_counts": dict(defaultdict(int, {k: sum(1 for r in sitemap_rows if r["class"] == k) for k in {r["class"] for r in sitemap_rows}})),
        "fetched_requests": len(page_records),
        "unique_html": len(finals),
        "indexable_count": len(indexable),
        "excluded_count": len(excluded),
        "excluded": excluded,
        "orphans": orphans,
        "missing_title": missing_title,
        "missing_desc": missing_desc,
        "long_titles": [{"url": r["url"], "len": r["title_len"], "title": r["title"]} for r in long_titles],
        "long_descriptions": [{"url": r["url"], "len": r["description_len"], "description": r["description"][:220]} for r in long_desc],
        "duplicate_titles": title_dups,
        "duplicate_descriptions": {k[:180]: v for k, v in desc_dups.items()},
        "multi_h1": multi_h1,
        "zero_h1": zero_h1,
        "duplicate_h1": h1_dups,
        "homepage": {
            "title": home_analysis.get("title"),
            "title_len": home_analysis.get("title_len"),
            "description": home_analysis.get("description"),
            "description_len": home_analysis.get("description_len"),
            "h1s": home_analysis.get("h1s"),
            "vercel_hrefs": home_analysis.get("vercel_hrefs"),
            "html_has_vercel": home_analysis.get("html_has_vercel"),
            "ld_types": home_analysis.get("ld_types"),
            "analytics": home_analysis.get("analytics"),
            "viewport": home_analysis.get("viewport"),
        },
        "ld_pages": sum(1 for a in finals.values() if a["ld_count"]),
        "ld_type_counts": dict(defaultdict(int)),
        "itemtype_pages": sum(1 for a in finals.values() if a["itemtype"]),
        "analytics_pages": dict(analytics_any),
        "img_stats": img_stats,
        "viewport_missing": [u for u, a in finals.items() if not a["viewport"]],
        "assets": {
            "discovered": {k: len(v) for k, v in asset_urls.items()},
            "tested": len(asset_results),
            "redirected": [a for a in asset_results if a["redirected"]],
            "uncompressed": [a for a in asset_results if a["final_status"] == 200 and not a["content_encoding"]],
            "encodings": dict(defaultdict(int)),
            "control_without_accept_encoding": uncompressed_control,
        },
        "vercel": vercel,
        "googlebot_sample": gbot,
        "http_errors": http_errors,
        "vercel_mentions": vercel_mentions,
        "probes": probes,
        "privacy_h1": privacy.get("h1s"),
        "privacy_title": privacy.get("title"),
        "privacy_link_count": len(privacy_links),
        "privacy_links": privacy_links[:80],
        "indexable_urls": [r["url"] for r in indexable],
    }
    type_counts = defaultdict(int)
    for analysis in finals.values():
        for t in set(analysis["ld_types"]):
            type_counts[t] += 1
    summary["ld_type_counts"] = dict(type_counts)
    enc_counts = defaultdict(int)
    for a in asset_results:
        enc_counts[a["content_encoding"] or "(none)"] += 1
    summary["assets"]["encodings"] = dict(enc_counts)
    summary["sitemap_class_counts"] = {}
    for row in sitemap_rows:
        summary["sitemap_class_counts"][row["class"]] = summary["sitemap_class_counts"].get(row["class"], 0) + 1

    # Pages mentioning phone/address/hours for NAP. Store small excerpts later from a dedicated pass.
    nap_paths = ["/", "/patient-resources/contact-us", "/about-us"]
    summary["nap_note"] = "see page fetch"

    evidence_path = os.path.join(OUT_DIR, "summary.json")
    # Drop bulky anchor lists from finals before saving a lighter page index.
    page_index = []
    for url, analysis in sorted(finals.items()):
        page_index.append(
            {
                "url": url,
                "indexable": analysis["indexable"],
                "reasons": analysis["reasons"],
                "title": analysis["title"],
                "title_len": analysis["title_len"],
                "description": analysis["description"],
                "description_len": analysis["description_len"],
                "h1s": analysis["h1s"],
                "canonical": analysis["canonical"],
                "ld_types": analysis["ld_types"],
                "inlinks": len(incoming.get(url, [])),
                "vercel_hrefs": analysis["vercel_hrefs"],
                "html_has_vercel": analysis["html_has_vercel"],
            }
        )
    payload = {
        "summary": summary,
        "pages": page_index,
        "sitemap_rows": sitemap_rows,
        "assets": asset_results,
    }
    with open(evidence_path, "w") as f:
        json.dump(payload, f)
    print("WROTE", evidence_path, flush=True)
    print(json.dumps({k: summary[k] for k in (
        "sitemap_loc_count", "sitemap_www", "sitemap_apex", "sitemap_class_counts",
        "fetched_requests", "unique_html", "indexable_count", "excluded_count",
        "orphans", "missing_title", "missing_desc", "ld_pages", "ld_type_counts",
        "itemtype_pages", "analytics_pages", "img_stats", "homepage", "assets",
        "vercel", "googlebot_sample"
    )}, indent=2)[:20000])
    print("LONG_TITLES", len(summary["long_titles"]), "LONG_DESC", len(summary["long_descriptions"]))
    print("DUP_TITLES", len(summary["duplicate_titles"]), "DUP_DESC", len(summary["duplicate_descriptions"]))
    print("MULTI_H1", len(summary["multi_h1"]), "DUP_H1", len(summary["duplicate_h1"]), "ZERO_H1", len(summary["zero_h1"]))
    print("EXCLUDED_SAMPLE")
    for row in excluded[:30]:
        print(row["url"], row["reasons"])


if __name__ == "__main__":
    main()
