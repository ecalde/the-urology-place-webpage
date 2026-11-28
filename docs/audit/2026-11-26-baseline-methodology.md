# Baseline audit methodology — 26 November 2026

This file freezes the verification methodology of the pre-improvement Website & SEO Benchmark Audit of https://theurologyplace.com. The audit report dated 26 November 2026 is the official baseline result. This document is the official baseline method.

No website code was changed while writing this file.

The final audit must use this methodology, these classification rules, and these measurement definitions. Do not change a threshold, a sample rule, a redirect rule, or a status rule in order to make the later result look better. A measurement that was not obtained is not a pass.

## Baseline identity

| Item | Frozen value |
|---|---|
| Audit date | 26 November 2026 |
| Production origin | `https://theurologyplace.com` |
| Git commit inspected | `d9e32dd107b4217ee44be8a80afcc2b367d9d5b5` |
| Deployment ID observed on asset URLs | `dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA` |
| Crawl instrument | `docs/audit/baseline-crawl.py`, copied unchanged from the script that produced the baseline |
| Saved crawl output used to write the inventories below | `/tmp/urology-audit/summary.json` from that run |

The crawl script’s opening comment says `Accept-Encoding` includes `br`. The code that actually ran does not. The executed behavior in the next sections is the baseline, not the comment where they differ.

## Instruments

Production HTML, redirects, sitemap rows, indexability, metadata, headings, structured-data detection, internal links, and same-host assets were measured by `docs/audit/baseline-crawl.py`.

That script uses Python 3, `curl`, and the standard-library HTML parser. It does not execute JavaScript. It does not use a browser. It does not use Lighthouse.

Repository inspection explained causes. It did not replace a production measurement. Files read for cause, not as the measurement, included `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `app/lib/site-metadata.ts`, `app/lib/clinic-info.ts`, `app/layout.tsx`, `app/components/navbar.tsx`, `app/components/footer.tsx`, `app/components/contact-form-fields.tsx`, `studio/routeInventory.generated.ts`, and the Sanity schema files for posts, the privacy policy, and treatment pages.

The prior SocialSaiya claims were read from `The Urology Place x SocialSaiya Pitch Deck.pdf` with `pypdf`. Those claims define what each finding is about. They are not evidence of the current site.

## HTTP request headers

### Page and document requests inside the crawl

`curl` flags and headers, for every page, sitemap, robots, and redirect hop:

- `-sS --max-redirs 0`
- `--max-time 30`
- `-A` `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`
- `Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8` for HTML chains
- `Accept: application/xml,text/xml,*/*` for the sitemap chain
- `Accept: text/plain` for the initial robots fetch
- `Accept-Language: en-US,en;q=0.9`
- `Accept-Encoding: gzip, deflate`
- `--compressed`, so curl decodes gzip or deflate before the body is parsed

Brotli is not offered on these crawl requests. This curl build could not decode brotli, and offering `br` would have left the body unreadable. Do not switch the crawl to brotli and then treat a decoded page as the same measurement.

Redirects are not followed by curl. The script records the status and `Location`, joins the location to the current URL, and requests the next hop. Maximum chain length is 8 hops. A repeated URL in one chain is a loop. A chain that does not finish is `too many redirects`.

Permanent redirect statuses are 301 and 308. Temporary redirect statuses are 302 and 307. Status 303 is followed and, for the sitemap, still counts as redirected. A redirect is appropriate for the developer domain when it lands on the matching public URL with 200. A redirect is still a redirected sitemap URL when the sitemap `<loc>` itself returns 3xx. Do not reclassify a www sitemap 308 as satisfactory merely because 308 is permanent.

### Asset requests inside the crawl

Same-host JavaScript, CSS, and image URLs use a separate curl call:

- `-sS --max-redirs 0 --max-time 30`
- same Chrome user agent
- `Accept: */*`
- `Accept-Encoding: gzip, deflate`
- no `--compressed`

The body is discarded. `Content-Encoding` must remain visible. A 3xx on this first response is a redirected asset. The script does not fetch the redirect target for assets.

One control request fetches the first tested JavaScript file that returned 200, with no `Accept-Encoding` header. Baseline control:

- URL: `https://theurologyplace.com/_next/static/chunks/0dbd1af413f92d72.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- Status 200
- No `Content-Encoding`
- `Content-Length` 25784
- Body length 25784 bytes

### Separate header probes, outside the crawl script

These used `curl -sI` or `curl -D -` with `--max-redirs 0` and the same Chrome user agent, unless a different user agent is named.

Host and scheme probes:

- `https://theurologyplace.com/robots.txt`
- `https://www.theurologyplace.com/robots.txt`
- `https://theurologyplace.com/sitemap.xml`
- `https://www.theurologyplace.com/sitemap.xml`
- `http://theurologyplace.vercel.app/`
- `https://theurologyplace.vercel.app/`
- `https://theurologyplace.com/`
- `http://theurologyplace.com/`
- `http://www.theurologyplace.com/`

Googlebot comparison, inside the crawl, used user agent `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)` and the same redirect chain. Paths: `/`, `/men/vasectomy`, `/men/low-testosterone`, `/robots.txt`. All four returned 200 with an empty `X-Robots-Tag`. This sample is not a Google index check.

Brotli probe that was actually recorded: the JavaScript URL extraction failed, so the request was sent to `https://theurologyplace.com` with `Accept-Encoding: br, gzip, deflate`. The response was HTTP 200, `content-encoding: br`, `content-type: text/html`. That is evidence for homepage HTML only. It is not evidence that JavaScript files are Brotli-compressed. The intended JavaScript Brotli request did not run.

Image-format probe that failed: the homepage logo `src` was requested with the HTML entity `&amp;` still in the URL and `Accept: image/avif,image/webp,image/apng,image/*,*/*;q=0.8`. The response was HTTP 400. That request is not an image-size result.

The 1.7 MB figure is the largest of the 40 crawl image requests, which did not send an image `Accept` header and did not send `Accept-Encoding`. Exact result: 1,717,130 bytes, `image/jpeg`, no `Content-Encoding`, status 200:

`https://theurologyplace.com/_next/image?url=/images/enlarged%20prostate/rezum-card.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`

On the rerun, report the largest tested same-host image by `Content-Length` under the same asset request. Do not substitute a browser-negotiated WebP or AVIF size for that figure.

## URL discovery and counting

### What “URLs tested: 176” means

176 is the number of distinct requested URL strings stored as page records. It is not 176 unique pages.

The raw list of 176 strings was not saved. The composition is fixed by the script and the saved output:

1. All 77 sitemap `<loc>` values, requested exactly as published. All 77 used the `www` host. The homepage loc was `https://www.theurologyplace.com` with no trailing slash.
2. All 75 static `path` values in `studio/routeInventory.generated.ts` that contain no `[`, each requested as `https://theurologyplace.com` plus that path.
3. The 28 `EXTRA_PATHS` in the crawl script. Eighteen of those paths were not already in the route inventory, so they added 18 requests. The other ten were duplicates of inventory paths and were not requested twice.
4. Six apex blog article URLs discovered from `<a href>` on fetched HTML. Their `www` copies were already in the sitemap seeds. These six are the only wave-2 additions required to reach 176.

170 seed strings + 6 discovered apex article URLs = 176. The crawl stopped at wave 4 or 450 records, whichever came first. This run did not hit the 450 cap.

A request string is deduped exactly. `https://www.theurologyplace.com/about-us` and `https://theurologyplace.com/about-us` are two requests and one final page.

### What “79 unique HTML pages” means

A unique HTML page is the normalized final URL of a request whose final response is status 200 and whose `Content-Type` contains `html`. Normalization:

- Host is lowercased.
- A leading `www.` is removed.
- The fragment is dropped.
- A trailing slash is removed except on the root, which stays `https://theurologyplace.com/`.
- `theurologyplace.vercel.app` is kept as its own host if a final URL is still on that host.

79 normalized HTML finals = 77 indexable pages + 2 excluded pages.

### What “77 sitemap URLs” means

Count of `<loc>` elements in the production sitemap body. Classification uses the first response of that exact loc:

| First status | Class |
|---|---|
| 200 | `ok` |
| 301, 302, 303, 307, or 308 | `redirected` |
| 301–308 and the chain ends in 4xx, 5xx, or 0 | `redirected-broken` |
| 4xx, 5xx, or 0 | `broken` |
| Anything else | `other-<status>` |

Baseline: 77 redirected, 0 broken, 0 ok. Every first status was 308 to the apex, then 200. `robots.txt` contained `Sitemap: https://www.theurologyplace.com/sitemap.xml`.

A sitemap URL is broken when the chain ends in 4xx or 5xx or exceeds 8 hops. A host-canonical 308 is redirected, not ok, and not broken.

### Pages that are not the 79

Non-HTML finals, including the 16 legacy paths that returned 404, are requests but not unique HTML pages. They stay in the probe inventory. They are not added to the indexable count.

## Internal link discovery and counting

Incoming links are counted only from `<a href>` in fetched server HTML.

Ignored as links:

- empty href, or href that is only a fragment
- `mailto:`, `tel:`, `javascript:`, and `data:`
- anchors whose `rel` contains `nofollow`, case-insensitive
- a page linking to itself

Counted links are normalized with the same host, slash, and fragment rules as pages. The homepage key is `https://theurologyplace.com/`.

`inlinks` is the number of other unique HTML pages that contain at least one qualifying link to that URL. Multiple links from the same source count once.

An orphan is an indexable URL other than `https://theurologyplace.com/` whose `inlinks` is 0. Baseline: 21 orphans. The two excluded URLs can also show 0 incoming links; they are not part of the 21.

New crawl targets are qualifying links that start with `https://theurologyplace.com` and whose path does not start with `/_next`, `/images`, `/api`, or `/studio`.

Buttons are not links. A navigation label that is a `<button>` in the server HTML, with the destination present only after a click or only inside a closed submenu that does not emit an `<a href>`, contributes nothing. The baseline desktop HTML did contain many submenu anchors inside `hidden` hover menus, and those anchors were counted. The section labels Men, Women, Clinical Research, and Patient Resources were buttons, so `/men`, `/women`, `/clinical-research`, and `/patient-resources` had no incoming `<a href>` from that label. Seven procedure URLs were absent from the server HTML until a submenu control is opened. Those seven are part of the orphan set, not a second metric: Vanquish, Peyronie’s, varicocele, nuclear medicine, prostate biopsy, radiation treatments, and Zusduri.

On the rerun, keep counting server HTML only. Do not click menus open and then treat the newly visible links as if the baseline had counted them. If the server HTML later includes those anchors without a click, they count, because the same parser will see them.

## Metadata length thresholds

Source, for each unique HTML page:

- Title: text inside `<title>`, with script, style, and noscript content skipped, then internal whitespace collapsed to a single space, then stripped.
- Description: the first `<meta name="description" content="...">` only. `og:description` is not the description. The same whitespace collapse is applied.

Length is Python `len()` of that string. That is Unicode code points, not UTF-8 bytes, not pixels, and not Google’s display width.

| Condition | Threshold | Role |
|---|---|---|
| Missing title | length 0 | error condition for finding 09 |
| Missing description | length 0 | error condition for finding 09 |
| Long title | length greater than 65 | warning, not an automatic error |
| Long description | length greater than 160 | warning, not an automatic error |
| Duplicate title | exact stripped title shared by more than one indexable page | error condition for finding 09 |
| Duplicate description | exact stripped description shared by more than one indexable page | error condition for finding 09 |

Empty titles and empty descriptions are not grouped as duplicates. Duplicates are computed on indexable pages only.

Baseline, of 77 indexable pages: 0 missing titles, 0 duplicate titles, 22 titles of length 66 through 104, 0 missing descriptions, 0 duplicate descriptions, 14 descriptions of length 161 through 191. Homepage title length 44. Homepage description length 159. Homepage title text: `Urologist in San Antonio | The Urology Place`.

The crawl summary’s `homepage` object is null because the script looked up `https://theurologyplace.com` without the trailing slash. The reported homepage lengths came from the page row `https://theurologyplace.com/`. Use that key. Do not treat the null object as a missing title.

A page whose title or description is over the warning threshold is an optimization warning. It does not, by itself, make finding 09 a confirmed deficiency. Missing or duplicate metadata does.

## Heading duplication criteria

H1 text is the text inside each `<h1>`, with the same skip and whitespace rules as titles. The class attribute is stored and is not part of the comparison.

Among indexable pages:

| Condition | Rule |
|---|---|
| Zero H1 | `h1` count is 0 |
| Multiple H1 | `h1` count is greater than 1 |
| Duplicate H1 | the page has exactly one H1, and that exact text is shared by more than one such page |

Multiple-H1 pages are reported separately. They are not folded into the duplicate-H1 groups. Comparison is case-sensitive and exact after whitespace collapse. “HEMATURIA” does not match a differently cased or punctuated heading.

Baseline: 0 pages with zero H1, 0 pages with multiple H1s, 2 duplicate groups:

- `HEMATURIA` on `/men/hematuria` and `/women/hematuria`
- `Kidney Stone Treatment in San Antonio` on `/men/kidney-stones` and `/women/kidney-stones`

Homepage H1 text: `Experience Matters`.

Local relevance for the homepage is recorded from that H1 and from the homepage title. The baseline did not require the H1 itself to contain “San Antonio”. The title already contained it. Shared H1 text across the paired men’s and women’s pages, with one H1 each, was an optimization opportunity, not a confirmed deficiency. Zero or multiple H1s on an indexable page would be reported as the heading defect, not softened into a warning.

## Structured data validation criteria

No Google Rich Results Test, no Schema.org validator, and no third-party structured-data API was used. Do not add one on the rerun and then fail markup the baseline parser would have counted. Do not drop the parser and treat any `<script type="application/ld+json">` as valid.

Detection, per HTML page:

1. Collect each `script type="application/ld+json"` body, truncated to 20,000 characters.
2. Parse it as JSON. Walk objects and arrays. Record every `@type` string, or every string inside an `@type` array.
3. If `json.loads` throws, fall back to the regular expression `"@type"\s*:\s*"([^"]+)"` on that block.
4. Count `itemtype` attributes whose value matches `https?://schema.org`, case-insensitive. Baseline itemtype pages: 0.

A type is present only if step 2 or step 3 extracts it. A script that does not parse and contains no `@type` match is not present. Presence is not a success if the required type for that page is absent.

Types the original prompt required where the page calls for them:

| Role | Type strings that satisfy it |
|---|---|
| Clinic | `MedicalClinic` or `MedicalBusiness` |
| Physician | `Physician` |
| Breadcrumb | `BreadcrumbList` |
| FAQ | `FAQPage` |
| Article | `Article` or `BlogPosting` |

Baseline: `ld_count` was 0 on all 79 HTML pages, `ld_type_counts` was empty, and microdata pages were 0. Finding 11 was a confirmed deficiency because none of those types were extracted.

On the rerun, a page that should carry one of those types is covered only when the parser extracts that type. Blog articles are the article case. The homepage and contact/about pages are the clinic and physician case. Pages with a visible breadcrumb trail are the breadcrumb case. Pages with a visible question-and-answer block are the FAQ case. Do not mark the finding satisfactory because a type exists on one page while the other applicable pages still have none. Do not mark it satisfactory when the script tag is present but no type is extracted.

## Indexability classification

A unique HTML page is technically indexable only when all of the following are true:

1. Final HTTP status is 200.
2. The response is HTML (`Content-Type` contains `html`, or the body starts with a doctype or `<html`).
3. `robots.txt` does not disallow the path for Googlebot, or for `User-agent: *` when no Googlebot group exists.
4. Neither the meta `robots` content, the meta `googlebot` content, nor the `X-Robots-Tag` header contains the token `noindex` or `none`.
5. There is no canonical mismatch.

The robots matcher is the crawl script’s matcher, not the full robots.txt specification. It compiles each disallow rule with `*` as `.*` and tests `re.match` from the start of the path. Baseline disallows were `/studio`, `/studio/`, `/studio/*`, `/api`, `/api/`, `/api/*`, `/circumcision-photos`, `/circumcision-photos/`, and `/circumcision-photos/*`.

Canonical mismatch is true only when a canonical URL normalizes to an `https://theurologyplace.com` URL and that URL differs from the page’s own normalized URL. A missing canonical is not a mismatch. A canonical on another host does not set this flag. Keep that rule. Do not invent a stricter canonical failure on the rerun.

Technically indexable is not the same thing as indexed by Google. The baseline did not have Search Console. A web search for `site:theurologyplace.vercel.app` was the only public-index check, and it was used for the developer domain, not as proof that the 77 pages are indexed.

Intentional exclusions in the baseline are the two pages that were both disallowed and `noindex`:

- `https://theurologyplace.com/studio`
- `https://theurologyplace.com/circumcision-photos`

An unintentionally excluded page would be a public content URL that fails the indexable test for a reason other than those two deliberate exclusions, or a public content URL absent from both the crawl and the sitemap. Baseline: 77 indexable, 0 unintentional exclusions.

## Asset sample

Discovery walks `<script src>`, stylesheet `<link>`, `<img src>`, and the first URL in a `<source src>` or `<source srcset>`. Only hosts `theurologyplace.com`, `www.theurologyplace.com`, and `theurologyplace.vercel.app` are eligible. The homepage’s resources are ordered first, then other pages. Caps:

| Kind | Discovered on baseline | Cap | Tested |
|---|---:|---:|---:|
| script | 41 | 60 | 41 |
| style | 2 | 30 | 2 |
| image | 119 | 40 | 40 |

Tested total: 83. Redirected assets: 0. Encoding of tested assets: gzip 39, no `Content-Encoding` 44.

JavaScript: 37 gzip, 4 without `Content-Encoding`. Those four `Content-Length` values were 447, 496, 342, and 283 bytes. CSS: both gzip. Images: all 40 tested images had no `Content-Encoding`. Finding 12 did not treat uncompressed images, or those four small scripts, as a deficiency. The pass rule was: no same-host asset in the tested sample redirects, and JavaScript and CSS responses advertise gzip when the file is larger than those small chunks. HTML Brotli is a separate homepage header fact, not part of the 83.

Image `alt` was counted and did not decide a scorecard row. Across unique HTML pages the parser saw 337 image resources, 0 missing an `alt` attribute, and 16 with an empty `alt`. `<source>` resources were stored as already having alt, so they do not increase the missing-alt count. Keep reporting the counts. Do not create a new deficiency from empty alt.

Every `<img>` examined in server HTML used a responsive `srcset`. Viewport meta `width=device-width, initial-scale=1` was present on all 79 HTML pages. Both facts are part of the performance row’s measured portion. They do not replace Core Web Vitals.

## External verification tools

| Tool | What was requested | How the baseline used the result |
|---|---|---|
| PageSpeed Insights API v5 | `https://www.googleapis.com/pagespeedonline/v5/runPagespeed` for `https://theurologyplace.com`, strategies `mobile` and `desktop`, categories `performance`, `seo`, and `accessibility`, no API key | Both requests failed. The report records HTTP 429. No LCP, INP, CLS, or performance score was stored. |
| Sanity MCP `query_documents` | Project `5zd6me01`, dataset `production`, perspective `published`. Posts ordered by `publishedAt`, all `treatmentPage` documents, `homeAnnouncement` documents, and the `privacyPolicy` document | Published article inventory and the treatment-page document count. The rendered blog index, not this query, supplied the public dates in finding 07. Treatment-page documents: 0. |
| Web search | `site:theurologyplace.vercel.app` | No indexed developer-domain URLs were found. Search Console was not available. |
| Web search | `"The Urology Place" Birdeye San Antonio Huebner` and `site:birdeye.com "The Urology Place" San Antonio` | One public Birdeye card was read: 4.6 from 513 reviews, Huebner address without a suite, opening time shown as 9:00 a.m. A second profile and claim status were not confirmed. The card URL was not stored in the crawl output. |
| Web search and WebFetch | WebMD queries, then `https://doctor.webmd.com/doctor/naveen-kella-8b106e11-7f96-450b-a895-5d26b86dc13f-overview` and `https://doctor.webmd.com/practice/the-urology-place-cbb21ed7-be2a-e211-a42c-001f29e3eb44` | Physician profile showed Suite 120. Practice profile showed 1010 NW Loop 410, Suite 100A, phone (210) 308-2911, and different physicians. |
| Web search and WebFetch | MapQuest queries, then `https://www.mapquest.com/us/texas/the-urology-place-371074663` | Main San Antonio profile showed Suite 120. |
| WebFetch, curl, and the Cursor browser | `https://www.yelp.com/biz/the-urology-place-san-antonio` | Curl with a desktop Chrome user agent returned HTTP 403 and a 776-byte block page. The browser did not render the listing. No star rating or review count was read from Yelp. |
| Web search and a fetched LinkedIn profile | `"The Urology Place" OR "Naveen Kella" LinkedIn San Antonio urologist` | Company page `https://www.linkedin.com/company/invita-clinic` exists and is not linked in the footer. The fetched profile text said about 2,500 robotic surgeries. The website text said more than 3,000. |
| Direct production curl | Privacy page, blog index, contact page, homepage | Dates, NAP strings, form href, and visible blog dates. |

Footer profiles recorded from production HTML, not from a logged-in social session:

- `https://www.facebook.com/UrologyPlace`
- `https://www.youtube.com/channel/UCB2d_EhaltoTvQeVTKibmJQ`
- `https://x.com/theurologyplace`
- `https://www.instagram.com/theurologyplace/`
- `https://www.tiktok.com/@theurology.place?_r=1&_t=ZT-96Ab08kzP93`

Analytics detection was a text search of the 79 HTML bodies for `googletagmanager.com`, `gtag(`, `gtag.js`, `G-` plus six or more alphanumerics, `GTM-`, `fbq(`, `connect.facebook.net`, `callrail`, and `clarity.ms`. Baseline counts were all zero. Absence of those strings is not a Search Console or ranking measurement.

Blog article count is the number of indexable URLs containing the substring `/blog/`. That includes article permalinks and excludes the index `/patient-resources/blog`. Baseline: 6. Public dates are the visible month-day-year strings on `https://theurologyplace.com/patient-resources/blog`. Baseline newest dates: 14 November 2019, 13 November 2019, 23 October 2019. If Sanity `publishedAt` and the rendered date disagree, the rendered date is the finding 07 date. Report the Sanity value beside it. Do not replace the rendered date with the CMS date.

Treatment coverage counts, from indexable URLs:

- Men’s treatment pages: path contains `/men/` and does not contain `contact-us`. Baseline: 28.
- Women’s treatment pages: path contains `/women/` and does not contain `contact-us`. Baseline: 6.
- Contact URLs are counted separately and are not treatment pages.

Credibility sentences were read from the rendered About page: board certification, a fellowship, more than 3,000 robotic prostate surgeries, and more than 100 physicians proctored. They are quotations of the page, not independently verified medical facts.

Business-information strings that had to match on the homepage footer and the contact page: `9618 Huebner Road, Suite 120`, `San Antonio, TX 78240`, `210-617-3670`, `8:00 am - 5:00 pm`, Saturday `Appointment Only`, Sunday `Closed`. Third-party pages are compared with those strings. A third-party mismatch is an external responsibility. A mismatch between two pages of this website would be a website deficiency.

Privacy dates are visible strings on the rendered policy page, not file modification times. Baseline: banner `12 April 2026`; body `Last Updated: 23 March 2026`; the effective-date sentence contained no calendar date; image caption `Sample HIPAA consent form (for reference only)`. The contact page contained the href `https://www.theurologyplace.com/privacy-policy`. The recorded redirect result for that href was 308 and then 307 before the policy. The menu href `/patient-resources/privacy-policy-hipaa` returned 200. Apex `/privacy-policy` returned 307 then 200 to that policy.

## Status assignment

Each of the 15 findings receives exactly one status. Partial evidence stays inside the row. It does not create a second status and it does not move the row to a kinder status.

The executive-summary totals count the 15 findings only. The additional capability rows are not added to those totals. Baseline totals were 5 confirmed deficiencies, 1 not reproduced, 2 optimization opportunities, 3 external responsibilities, 0 intentional, 3 verified satisfactory, and 1 unable to verify.

| Status | Assign it when |
|---|---|
| ✅ Verified satisfactory | The required measurement was obtained and the pass rule for that ID is met. |
| ⚠️ Confirmed deficiency | The required measurement was obtained and the fail rule for that ID is met, and the defect is on this website. |
| 🔵 Optimization opportunity | The only misses are the warning-level metadata or heading conditions, or a capability gap that the ID’s fail rule does not treat as a defect. |
| ⚪ Not reproduced | The specific broken URLs from the prior audit return 200, are linked from the site, and no sitemap loc or discovered internal link returns 4xx or 5xx. |
| 🔒 Intentional behavior | The condition is a deliberate exclusion or redirect that the pass rule already names. Do not use this label to move a remaining deficiency out of the deficiency count. Baseline used it zero times. The studio and photo-gallery exclusions were described inside finding 01, which stayed satisfactory. |
| ➖ External responsibility | The measured discrepancy is on a third-party account or is unpublished editorial content. Website contradictions stay deficiencies. |
| ❔ Unable to verify | The request was blocked, rate-limited, or the account was inaccessible, so the number was not read. |

Unavailable measurements stay `❔`. They are not satisfactory, not “not reproduced”, and not zero defects.

### Rules for the 15 findings

**01 Indexability.** Satisfactory when every public content page in the crawl is technically indexable, and the only non-indexable HTML pages are `/studio` and `/circumcision-photos` with both robots disallow and `noindex`. Confirmed deficiency when any other public content page is non-indexable or missing from the crawl while still linked or present in the sitemap. The four-URL Googlebot sample must still be reported. It cannot by itself make the row satisfactory or unsatisfactory.

**02 Developer domain.** Test the same nine paths on `https://theurologyplace.vercel.app`: `/`, `/men/vasectomy`, `/men/kidney-stones`, `/men/low-testosterone`, `/men/enlarged-prostate/urolift`, `/sitemap.xml`, `/robots.txt`, `/patient-resources/blog`, `/about-us`. Satisfactory when each first response is 301 or 308 to the matching `https://theurologyplace.com` URL and that URL then returns 200, and a `site:theurologyplace.vercel.app` search shows no indexed copies. Confirmed deficiency when any tested path returns 200 on the developer host or the search shows indexed copies. Missing Search Console does not downgrade this row when those two checks pass. Say that Search Console was not available.

**03 Broken treatment URLs.** The named live URLs are `/men/low-testosterone` and `/men/enlarged-prostate/urolift`. Not reproduced when both return 200, both are present in navigation anchors, and no sitemap loc or discovered internal link ends in 4xx or 5xx. The 16 legacy guesses that returned 404 are recorded in the probe list and do not flip this status. Confirmed deficiency when either named URL is 4xx or 5xx, or a sitemap loc or discovered internal link is 4xx or 5xx.

**04 XML sitemap.** Report total locs, redirected locs, and broken locs using the classes above. Confirmed deficiency when the redirected count is greater than 0 or the broken count is greater than 0. Satisfactory only when every loc’s first response is 200 and the final status is 200. A permanent www-to-apex 308 remains a redirected URL. Also report the sitemap URL declared in `robots.txt`.

**05 Homepage links.** Inspect `<a href>` on the homepage HTML for `theurologyplace.vercel.app`. Baseline found four: in-office anesthesia, prostate artery embolization, varicocele, and Vanquish. Confirmed deficiency when any homepage href still uses that host, even if the destination redirects. Satisfactory when the homepage HTML contains no such href.

**06 Business listings.** Repeat the Birdeye, WebMD, and MapQuest searches and fetch the same WebMD and MapQuest URLs. External responsibility when the site’s own NAP matches itself and the remaining differences are on those third-party profiles. If a listing page cannot be opened, say that profile was not verified. Do not reuse 4.6, 513, Suite 120, or the Loop 410 address as a new measurement. Confirmed deficiency only for a contradiction between pages on `theurologyplace.com`. That contradiction is finding 13’s website half, not a reason to relabel the directories as a website defect.

**07 Blog content.** Count indexable `/blog/` URLs and read visible dates on the blog index. External responsibility when the count and dates are measured and the gap is unpublished content. The baseline did not treat six old articles as a broken template. A broken blog index, a 4xx article that is linked or in the sitemap, or a rendered date that disagrees with itself on the page would be a website deficiency and must not be hidden in this external row.

**08 Internal linking.** Confirmed deficiency when the orphan count, under the server-HTML rule, is greater than 0. Satisfactory when that count is 0. Report the orphan URLs. Being in the sitemap does not remove a page from the orphan count. Do not lower the count by opening menus in a browser.

**09 Metadata.** Optimization opportunity when there are zero missing and zero duplicate titles and descriptions, and the only misses are titles longer than 65 or descriptions longer than 160. Confirmed deficiency when any indexable page has a missing or duplicate title or description. Length warnings remain warnings even if the count of long titles falls. Do not raise the 65 or 160 thresholds.

**10 Page headings.** Optimization opportunity when every indexable page has exactly one H1 and the only issue is a duplicated H1 string or a homepage H1 that does not itself contain a city, while the homepage title does. Confirmed deficiency when any indexable page has zero H1s or more than one H1. Do not stop counting a duplicated string because the two pages serve different audiences.

**11 Structured data.** Confirmed deficiency when the parser extracts none of the applicable types. Satisfactory only when every applicable type defined above is extracted on the pages that call for it. A single homepage block does not cover article pages that still have none.

**12 Technical resources.** Satisfactory when the tested asset sample has zero redirected URLs and JavaScript and CSS advertise gzip, with the same allowance for very small JavaScript files that omit `Content-Encoding`. Report the small files’ byte sizes. Confirmed deficiency when any tested same-host asset redirects, or a non-trivial JavaScript or CSS file is returned with no `Content-Encoding` while the request offered gzip. Uncompressed images stay in the performance notes and do not, by themselves, fail this row. Do not shrink the sample below the caps to avoid a large file.

**13 Business information.** Compare footer and contact page strings. External responsibility when those website surfaces agree and Birdeye, WebMD, or MapQuest do not. Confirmed deficiency when the website surfaces disagree with each other. Do not mark the row satisfactory by ignoring a third-party mismatch, and do not mark the website failed because a directory is wrong.

**14 Online reputation.** Unable to verify when Yelp returns 403 or the page does not render, even if Apple Maps or MapQuest shows a Yelp module. That module is not a Yelp rating. Satisfactory only when the live Yelp listing at the same URL renders and the rating and review count are read from that page. Do not copy a rating forward from the November 23 deck.

**15 Privacy policy.** Confirmed deficiency when the rendered page shows more than one calendar date, the effective-date line has no calendar date, the caption says the form is a sample, or the form href is a URL whose first response is a redirect. Satisfactory when one visible last-updated date is used, the effective line contains a calendar date, the caption does not say “sample”, and the form href’s first response is 200 on the policy URL. The menu link being correct does not cancel a redirecting form href.

### Additional capability rows

These rows use the same status labels and are reported separately from the 15.

| Capability | Baseline status rule that was applied |
|---|---|
| Performance and mobile usability | `❔` because PageSpeed returned 429 and no Core Web Vitals number was measured. Viewport and `srcset` were satisfactory facts inside the row. The 1,717,130-byte JPEG was reported and did not convert the row into a pass. A later successful PageSpeed run can fill this row. A 429, timeout, or missing field stays unable to verify. |
| Treatment coverage and credibility | `✅` because the 28 and 6 counts included the named conditions and the About page stated the credential sentences. A removed treatment URL that was indexable in the baseline must be listed as a baseline URL that is gone, not silently dropped. |
| Sanity CMS | `🔵` because posts, the privacy policy, team profiles, and homepage announcements publish from Sanity, while `treatmentPage` documents in the published production dataset were 0 and service pages remained hardcoded. Satisfactory only when treatment pages are documents in that dataset, or the row explicitly still says they are hardcoded. Zero documents is not a publishing success. |
| Search visibility and analytics | `🔵` because the HTML contained none of the analytics strings, and Search Console, analytics accounts, and live rankings could not be opened. Missing accounts stay unable to verify for the ranking half and an optimization gap for the missing code. Do not infer traffic or rankings. |
| Social media and content | `🔵` because the five footer profiles were present, LinkedIn was not linked, and the surgery counts disagreed. A new footer link is a measured change. The surgery-count disagreement remains until both public texts match or the row quotes both current texts. |

### Rebuild conclusion

The baseline conclusion was that a complete rebuild is not technically necessary. On the rerun, answer yes only if the measured defects cannot be corrected in the current site. Do not answer yes because a vendor proposed a redesign. Do not answer no by leaving confirmed deficiencies off the list.

## Inventory changes on the final audit

Keep three lists:

1. Baseline URLs that still resolve to the same normalized final URL.
2. Baseline URLs that are gone, renamed, or now non-200. Name the baseline URL and the new status or destination.
3. URLs that were not in the baseline unique-HTML list, the baseline probe list, or the baseline sitemap locs.

Score findings 01 through 15 on the full current crawl with the rules above. Then, in the supporting evidence, give the same counts restricted to the baseline URL set.

A new URL that fails a rule counts in the current finding and is labeled new. It is not a baseline regression.

A baseline URL that is removed is not an improvement unless the finding was specifically that URL and the report says it was removed. Deleting an orphan without a replacement link is a removal, not evidence that internal linking passed. If the orphan count falls only because pages were deleted, report both the deletion and the remaining orphan count.

New sitemap locs are included in the sitemap totals and listed as new. Baseline locs that disappear are listed as removed. Do not calculate the redirected percentage on the new set alone and compare it with the baseline percentage.

Asset filenames will change with the deployment ID. Compare them by role, not by the `dpl_` query string: tested count against the same caps, redirected count, and `Content-Encoding` for script and style. State the new deployment ID. Do not treat a new hashed filename as a new page.

## Measurements that must not be treated as successes

- PageSpeed Insights was not measured. There is no baseline LCP, INP, CLS, or performance score.
- Yelp’s rating and review count were not read.
- Search Console was not opened. Index counts, coverage, and queries are unknown.
- Analytics accounts were not opened.
- Live San Antonio Google rankings were not measured.
- Birdeye claim status, and whether a second Birdeye profile exists, were not confirmed.
- The JavaScript Brotli probe did not run. Homepage HTML Brotli was observed.
- The logo image request with an escaped URL returned HTTP 400 and is not a size.
- The crawl does not execute JavaScript, so links that appear only after a click were not incoming links.
- Googlebot was sampled on four URLs. That is not evidence the 77 pages are indexed.
- Empty image alt text was counted and was not a scorecard pass or fail.
- The null `homepage` object in the crawl summary is a lookup miss, not a missing homepage.

If the same tool fails again, repeat the unable-to-verify status. Do not fill the cell from the November 23 deck, from memory, or from a partial screenshot.

## Instrument quirks to preserve

Preserve these so the rerun measures the same thing. Do not “fix” them inside the scoring run.

- Homepage metrics come from `https://theurologyplace.com/`, not from the summary field keyed without the slash.
- Crawl `Accept-Encoding` is `gzip, deflate`, with `--compressed` for HTML and without `--compressed` for assets.
- Canonicals on other hosts do not set `canonical_mismatch`.
- `<source>` image resources count as having an alt attribute.
- Duplicate H1 grouping ignores pages that do not have exactly one H1.
- `og:description` is not the meta description.
- Length is Python `len()` after whitespace collapse.
- Sitemap locs are classified by the first response, before the hop to apex.
- Asset caps stay 60 scripts, 30 styles, and 40 images, homepage resources first.
- Legacy 404 probes stay in the probe appendix and do not, by themselves, fail finding 03.

The frozen script is `docs/audit/baseline-crawl.py`. Run that file for the crawl portion. If production paths change, let the script’s discovery add them, then split the results with the inventory rules above. Do not edit the thresholds in the script between the baseline and the final audit.

## Appendix A — 77 indexable baseline URLs

- `https://theurologyplace.com/`
- `https://theurologyplace.com/about-us`
- `https://theurologyplace.com/clinical-research`
- `https://theurologyplace.com/clinical-research/bladder-cancer-studies`
- `https://theurologyplace.com/clinical-research/bph-studies`
- `https://theurologyplace.com/clinical-research/hypertension-studies`
- `https://theurologyplace.com/clinical-research/prostate-cancer-studies`
- `https://theurologyplace.com/clinical-research/urinary-incontinence-studies`
- `https://theurologyplace.com/financing`
- `https://theurologyplace.com/in-office-anesthesia`
- `https://theurologyplace.com/join-our-team`
- `https://theurologyplace.com/men`
- `https://theurologyplace.com/men/adult-circumcision`
- `https://theurologyplace.com/men/bladder-cancer`
- `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- `https://theurologyplace.com/men/enlarged-prostate`
- `https://theurologyplace.com/men/enlarged-prostate/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/itind`
- `https://theurologyplace.com/men/enlarged-prostate/itind/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/laser-treatment`
- `https://theurologyplace.com/men/enlarged-prostate/laser-treatment/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization`
- `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/rezum`
- `https://theurologyplace.com/men/enlarged-prostate/rezum/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/urolift`
- `https://theurologyplace.com/men/enlarged-prostate/urolift/contact-us`
- `https://theurologyplace.com/men/hematuria`
- `https://theurologyplace.com/men/kidney-stones`
- `https://theurologyplace.com/men/low-testosterone`
- `https://theurologyplace.com/men/male-sexual-dysfunction`
- `https://theurologyplace.com/men/male-sexual-dysfunction/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/gainswave`
- `https://theurologyplace.com/men/male-sexual-dysfunction/gainswave/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/peyronies`
- `https://theurologyplace.com/men/male-sexual-dysfunction/peyronies/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/varicocele`
- `https://theurologyplace.com/men/male-sexual-dysfunction/varicocele/contact-us`
- `https://theurologyplace.com/men/mens-wellness`
- `https://theurologyplace.com/men/prostate-cancer`
- `https://theurologyplace.com/men/prostate-cancer/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/nuclear-medicine`
- `https://theurologyplace.com/men/prostate-cancer/nuclear-medicine/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/prostate-biopsies/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- `https://theurologyplace.com/men/prostate-cancer/radiation-treatments`
- `https://theurologyplace.com/men/prostate-cancer/radiation-treatments/brachytherapy`
- `https://theurologyplace.com/men/prostate-cancer/radiation-treatments/rectal-spacer`
- `https://theurologyplace.com/men/prostate-cancer/robotic-prostatectomy`
- `https://theurologyplace.com/men/prostate-cancer/robotic-prostatectomy/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate`
- `https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/vanquish`
- `https://theurologyplace.com/men/urinary-incontinence`
- `https://theurologyplace.com/men/vasectomy`
- `https://theurologyplace.com/patient-resources`
- `https://theurologyplace.com/patient-resources/appointment-policy`
- `https://theurologyplace.com/patient-resources/blog`
- `https://theurologyplace.com/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon`
- `https://theurologyplace.com/patient-resources/blog/meet-your-provider-chris-garcia-fnp`
- `https://theurologyplace.com/patient-resources/blog/meet-your-provider-sho-grant-pa`
- `https://theurologyplace.com/patient-resources/blog/movember-is-not-only-about-cancer`
- `https://theurologyplace.com/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors`
- `https://theurologyplace.com/patient-resources/blog/urolift-myths-and-misconceptions`
- `https://theurologyplace.com/patient-resources/contact-us`
- `https://theurologyplace.com/patient-resources/insurance`
- `https://theurologyplace.com/patient-resources/out-of-town-patients`
- `https://theurologyplace.com/patient-resources/patient-portal`
- `https://theurologyplace.com/patient-resources/physician-referral`
- `https://theurologyplace.com/patient-resources/privacy-policy-hipaa`
- `https://theurologyplace.com/women`
- `https://theurologyplace.com/women/bulkamid-for-stress-incontinence`
- `https://theurologyplace.com/women/emsella-for-incontinence`
- `https://theurologyplace.com/women/hematuria`
- `https://theurologyplace.com/women/hormone-replacement-therapy`
- `https://theurologyplace.com/women/hormone-replacement-therapy/post-insertion-instructions`
- `https://theurologyplace.com/women/kidney-stones`

## Appendix B — 2 intentionally excluded HTML URLs

- `https://theurologyplace.com/circumcision-photos` — robots.txt disallow and `noindex`
- `https://theurologyplace.com/studio` — robots.txt disallow and `noindex`

## Appendix C — 21 baseline orphans

These are indexable URLs with zero incoming crawlable links. The homepage is not an orphan.

- `https://theurologyplace.com/clinical-research`
- `https://theurologyplace.com/men`
- `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- `https://theurologyplace.com/men/enlarged-prostate/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/gainswave/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/peyronies`
- `https://theurologyplace.com/men/male-sexual-dysfunction/peyronies/contact-us`
- `https://theurologyplace.com/men/male-sexual-dysfunction/varicocele`
- `https://theurologyplace.com/men/male-sexual-dysfunction/varicocele/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/nuclear-medicine`
- `https://theurologyplace.com/men/prostate-cancer/prostate-biopsies/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- `https://theurologyplace.com/men/prostate-cancer/radiation-treatments`
- `https://theurologyplace.com/men/prostate-cancer/robotic-prostatectomy/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate/contact-us`
- `https://theurologyplace.com/men/prostate-cancer/vanquish`
- `https://theurologyplace.com/patient-resources`
- `https://theurologyplace.com/women`

## Appendix D — 77 sitemap `<loc>` values

Every loc returned 308, then 200 on the apex. Class: redirected. Broken: 0.

- `https://www.theurologyplace.com`
- `https://www.theurologyplace.com/about-us`
- `https://www.theurologyplace.com/clinical-research`
- `https://www.theurologyplace.com/clinical-research/bladder-cancer-studies`
- `https://www.theurologyplace.com/clinical-research/bph-studies`
- `https://www.theurologyplace.com/clinical-research/hypertension-studies`
- `https://www.theurologyplace.com/clinical-research/prostate-cancer-studies`
- `https://www.theurologyplace.com/clinical-research/urinary-incontinence-studies`
- `https://www.theurologyplace.com/financing`
- `https://www.theurologyplace.com/in-office-anesthesia`
- `https://www.theurologyplace.com/join-our-team`
- `https://www.theurologyplace.com/men`
- `https://www.theurologyplace.com/men/adult-circumcision`
- `https://www.theurologyplace.com/men/bladder-cancer`
- `https://www.theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- `https://www.theurologyplace.com/men/enlarged-prostate`
- `https://www.theurologyplace.com/men/enlarged-prostate/contact-us`
- `https://www.theurologyplace.com/men/enlarged-prostate/itind`
- `https://www.theurologyplace.com/men/enlarged-prostate/itind/contact-us`
- `https://www.theurologyplace.com/men/enlarged-prostate/laser-treatment`
- `https://www.theurologyplace.com/men/enlarged-prostate/laser-treatment/contact-us`
- `https://www.theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization`
- `https://www.theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
- `https://www.theurologyplace.com/men/enlarged-prostate/rezum`
- `https://www.theurologyplace.com/men/enlarged-prostate/rezum/contact-us`
- `https://www.theurologyplace.com/men/enlarged-prostate/urolift`
- `https://www.theurologyplace.com/men/enlarged-prostate/urolift/contact-us`
- `https://www.theurologyplace.com/men/hematuria`
- `https://www.theurologyplace.com/men/kidney-stones`
- `https://www.theurologyplace.com/men/low-testosterone`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/contact-us`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/gainswave`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/gainswave/contact-us`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/peyronies`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/peyronies/contact-us`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/varicocele`
- `https://www.theurologyplace.com/men/male-sexual-dysfunction/varicocele/contact-us`
- `https://www.theurologyplace.com/men/mens-wellness`
- `https://www.theurologyplace.com/men/prostate-cancer`
- `https://www.theurologyplace.com/men/prostate-cancer/contact-us`
- `https://www.theurologyplace.com/men/prostate-cancer/nuclear-medicine`
- `https://www.theurologyplace.com/men/prostate-cancer/nuclear-medicine/contact-us`
- `https://www.theurologyplace.com/men/prostate-cancer/prostate-biopsies/contact-us`
- `https://www.theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- `https://www.theurologyplace.com/men/prostate-cancer/radiation-treatments`
- `https://www.theurologyplace.com/men/prostate-cancer/radiation-treatments/brachytherapy`
- `https://www.theurologyplace.com/men/prostate-cancer/radiation-treatments/rectal-spacer`
- `https://www.theurologyplace.com/men/prostate-cancer/robotic-prostatectomy`
- `https://www.theurologyplace.com/men/prostate-cancer/robotic-prostatectomy/contact-us`
- `https://www.theurologyplace.com/men/prostate-cancer/tulsa-for-prostate`
- `https://www.theurologyplace.com/men/prostate-cancer/tulsa-for-prostate/contact-us`
- `https://www.theurologyplace.com/men/prostate-cancer/vanquish`
- `https://www.theurologyplace.com/men/urinary-incontinence`
- `https://www.theurologyplace.com/men/vasectomy`
- `https://www.theurologyplace.com/patient-resources`
- `https://www.theurologyplace.com/patient-resources/appointment-policy`
- `https://www.theurologyplace.com/patient-resources/blog`
- `https://www.theurologyplace.com/patient-resources/contact-us`
- `https://www.theurologyplace.com/patient-resources/insurance`
- `https://www.theurologyplace.com/patient-resources/out-of-town-patients`
- `https://www.theurologyplace.com/patient-resources/patient-portal`
- `https://www.theurologyplace.com/patient-resources/physician-referral`
- `https://www.theurologyplace.com/patient-resources/privacy-policy-hipaa`
- `https://www.theurologyplace.com/women`
- `https://www.theurologyplace.com/women/bulkamid-for-stress-incontinence`
- `https://www.theurologyplace.com/women/emsella-for-incontinence`
- `https://www.theurologyplace.com/women/hematuria`
- `https://www.theurologyplace.com/women/hormone-replacement-therapy`
- `https://www.theurologyplace.com/women/hormone-replacement-therapy/post-insertion-instructions`
- `https://www.theurologyplace.com/women/kidney-stones`
- `https://www.theurologyplace.com/patient-resources/blog/meet-your-provider-chris-garcia-fnp`
- `https://www.theurologyplace.com/patient-resources/blog/urolift-myths-and-misconceptions`
- `https://www.theurologyplace.com/patient-resources/blog/movember-is-not-only-about-cancer`
- `https://www.theurologyplace.com/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon`
- `https://www.theurologyplace.com/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors`
- `https://www.theurologyplace.com/patient-resources/blog/meet-your-provider-sho-grant-pa`

## Appendix E — legacy and alternate probes

Sixteen of these returned 404. They are not sitemap URLs and were not discovered as internal links. Finding 03 did not fail because of them.

- `https://theurologyplace.com/low-testosterone` hops `[404]` final `https://theurologyplace.com/low-testosterone`
- `https://theurologyplace.com/urolift` hops `[404]` final `https://theurologyplace.com/urolift`
- `https://theurologyplace.com/men/urolift` hops `[404]` final `https://theurologyplace.com/men/urolift`
- `https://theurologyplace.com/men/low-testosterone` hops `[200]` final `https://theurologyplace.com/men/low-testosterone`
- `https://theurologyplace.com/men/enlarged-prostate/urolift` hops `[200]` final `https://theurologyplace.com/men/enlarged-prostate/urolift`
- `https://theurologyplace.com/enlarged-prostate/urolift` hops `[404]` final `https://theurologyplace.com/enlarged-prostate/urolift`
- `https://theurologyplace.com/treatments/low-testosterone` hops `[404]` final `https://theurologyplace.com/treatments/low-testosterone`
- `https://theurologyplace.com/treatments/urolift` hops `[404]` final `https://theurologyplace.com/treatments/urolift`
- `https://theurologyplace.com/services/low-testosterone` hops `[404]` final `https://theurologyplace.com/services/low-testosterone`
- `https://theurologyplace.com/services/urolift` hops `[404]` final `https://theurologyplace.com/services/urolift`
- `https://theurologyplace.com/mens-health/low-testosterone` hops `[404]` final `https://theurologyplace.com/mens-health/low-testosterone`
- `https://theurologyplace.com/mens-health/urolift` hops `[404]` final `https://theurologyplace.com/mens-health/urolift`
- `https://theurologyplace.com/low-t` hops `[404]` final `https://theurologyplace.com/low-t`
- `https://theurologyplace.com/testosterone` hops `[404]` final `https://theurologyplace.com/testosterone`
- `https://theurologyplace.com/testosterone-replacement` hops `[404]` final `https://theurologyplace.com/testosterone-replacement`
- `https://theurologyplace.com/urolift-system` hops `[404]` final `https://theurologyplace.com/urolift-system`
- `https://theurologyplace.com/prostatic-urethral-lift` hops `[404]` final `https://theurologyplace.com/prostatic-urethral-lift`
- `https://theurologyplace.com/men/low-testosterone/contact-us` hops `[404]` final `https://theurologyplace.com/men/low-testosterone/contact-us`
- `https://theurologyplace.com/men/enlarged-prostate/urolift/contact-us` hops `[200]` final `https://theurologyplace.com/men/enlarged-prostate/urolift/contact-us`
- `https://theurologyplace.com/privacy-policy` hops `[307, 200]` final `https://theurologyplace.com/patient-resources/privacy-policy-hipaa`
- `https://theurologyplace.com/patient-resources/privacy-policy-hipaa` hops `[200]` final `https://theurologyplace.com/patient-resources/privacy-policy-hipaa`
- `https://theurologyplace.com/circumcision-photos` hops `[200]` final `https://theurologyplace.com/circumcision-photos`
- `https://theurologyplace.com/studio` hops `[200]` final `https://theurologyplace.com/studio`
- `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg` hops `[307, 200]` final `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block` hops `[200]` final `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- `https://theurologyplace.com/men/prostate-cancer/prostate-biopsy` hops `[307, 308, 200]` final `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- `https://theurologyplace.com/men/prostate-cancer/transperineal-prostate-biopsy` hops `[308, 200]` final `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy` hops `[200]` final `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`

## Appendix F — developer-domain paths

All nine first responses were 308 to the matching public URL, then 200.

- `https://theurologyplace.vercel.app/`
- `https://theurologyplace.vercel.app/men/vasectomy`
- `https://theurologyplace.vercel.app/men/kidney-stones`
- `https://theurologyplace.vercel.app/men/low-testosterone`
- `https://theurologyplace.vercel.app/men/enlarged-prostate/urolift`
- `https://theurologyplace.vercel.app/sitemap.xml`
- `https://theurologyplace.vercel.app/robots.txt`
- `https://theurologyplace.vercel.app/patient-resources/blog`
- `https://theurologyplace.vercel.app/about-us`

## Appendix G — tested assets

Discovered and not tested: 79 images beyond the 40-image cap. No discovered script or stylesheet was left untested.

### Scripts (41)

- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/0dbd1af413f92d72.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/0b2158f38b6e8a6e.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/272568be8581d54c.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/28fee9e33fb0c056.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/21fec642bb3565c4.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/272bc160be3778c8.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/4164617dfb4c8ba7.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `447` `https://theurologyplace.com/_next/static/chunks/4d6241716c61f642.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/62efc09267450937.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/3a9fec17052a431c.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/3f557455b00ae4a8.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/4fa395d360c87cc3.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/4b2263b6e6fee230.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/6690eed0f086baf5.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/6874ee2f48483a46.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/69a3c14e70fe1d5d.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/73e3194f06db260e.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/70179d2d5bfdd7b1.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/69178179302fea10.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `496` `https://theurologyplace.com/_next/static/chunks/834eb12bb90c2a7f.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/7e01a8c2fc60d0d4.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/8ceef90876f60e08.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/862172a8ac846b67.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/a437ce37d1e406b5.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/a49cbb6443338d49.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/a515587b236519b1.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/a6dad97d9634a72d.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/af85912a07d1a761.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/bd401718ed0cd0aa.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `342` `https://theurologyplace.com/_next/static/chunks/c40ba0e581dcd00e.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/d598f1f652e2d146.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/b31890fb07bb3ee7.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `283` `https://theurologyplace.com/_next/static/chunks/d96012bcfc98706a.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/bdb79840575437e6.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/dfa05acbc0af29b1.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/e4705681d443bf5c.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/e86ae85a6aa78004.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/e5e9d8709c806e67.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/f8731a34e9802491.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/turbopack-b58b1578cc2b8d4f.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/eea315c05213bf74.js?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`

### Styles (2)

- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/2ed6aaee1ea2a2de.css?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `gzip` `(no content-length)` `https://theurologyplace.com/_next/static/chunks/7af0e173cf372ed8.css?dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`

### Images (40)

Sorted by `Content-Length`, largest first. Length unit is the header value in bytes.

- `200` `(none)` `1717130` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2Frezum-card.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `725183` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarge%2520prostate%2520laser%2520treatment%2FIMG_0751%252B2-1920w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `397749` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2Fmaxresdefault.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `392450` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2Fpexels-photo-18798923-1920w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `360750` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%2520cancer%2Fpexels-photo-3900424-2880w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `358546` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fadult%2520circumcision%2Fphoto-1530645298377-82c8416d3f90-1920w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `336690` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2Fbike-fix-man-944beee9-1920w.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `203658` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-6129116-2880w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `203658` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%2520cancer%2Fpexels-photo-6129116-2880w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `194352` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2Frectal%2520spacer%2520process.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `176681` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2Fphoto-1491484925566-336b202157a5-2880w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `169240` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-256262-b26f680d-1920w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `167952` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbph%2520studies%2Fphoto-1589447388921-2c2c70d26d0a-2880w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `152912` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-7691884-1920w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `149272` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2FBlue%252Band%252BBlack%252BComparison%252BChart%252BPresentation-1920w.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `132798` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-11288654-1200h.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `121928` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2Fphoto-1606940743881-b33f4b04d661.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `119188` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%2520cancer%2FBlog_Post-Bladder_Cancer.webp&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `94573` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-9202352-2880w.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `89199` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2Fwoman-with-hat-snow-1920w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `87019` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-8428371-1200h.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `78347` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2Fbrachtherapy.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `76794` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2FOR%252BPICTURE-2880w.JPG&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `64246` `https://theurologyplace.com/_next/image?url=%2Fimages%2Femsella%20for%20incontinence%2Fem2-1920w.JPG&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `56471` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2Fhipxray.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `49941` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2FAnkit%2520Agarwal%2520MD%2520MBA.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `47506` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-7722794-1200h.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `44235` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbladder%20cancer%2Fpexels-photo-5721559-1200h.jpeg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `28711` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2FTheUrologyPlaceLogo.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `23794` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbph%2520studies%2FStage%252B3%252BBPH-1000h.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `23452` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbph%2520studies%2FStage%252B2%252BBPH-1000h.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `22659` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbph%2520studies%2FStage%252B1%252BBPH-1000h.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `22318` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbph%2520studies%2FBPH%252BNormal-1000h.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `20354` `https://theurologyplace.com/_next/image?url=%2Fimages%2Femsella%20for%20incontinence%2Ftwo-1920w.JPG&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `20081` `https://theurologyplace.com/_next/image?url=%2Fimages%2Femsella%20for%20incontinence%2FScreen%2BShot%2B2018-12-31%2Bat%2B12.46.08%2BAM-1920w.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `16160` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2Fitind-card.png&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `12729` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2FTheUrologyPlaceLogo.png&w=384&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `7995` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fenlarged%2520prostate%2Fsandeep-1-e1750158588460.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `6541` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbrachytherapy%2Fprostate_seed.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`
- `200` `(none)` `5354` `https://theurologyplace.com/_next/image?url=%2Fimages%2Fbranding%2Fwoman-smiling-portrait-outside-1920w.jpg&w=3840&q=75&dpl=dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA`

## Appendix H — baseline metadata and heading outliers

### Titles longer than 65 characters (22)

- 104 — `https://theurologyplace.com/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors`
- 80 — `https://theurologyplace.com/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon`
- 73 — `https://theurologyplace.com/men/bladder-cancer/zusduri-bcg-en-block`
- 73 — `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization`
- 72 — `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
- 71 — `https://theurologyplace.com/clinical-research/urinary-incontinence-studies`
- 71 — `https://theurologyplace.com/men/prostate-cancer/radiation-treatments/rectal-spacer`
- 71 — `https://theurologyplace.com/patient-resources/blog/meet-your-provider-chris-garcia-fnp`
- 70 — `https://theurologyplace.com/men/urinary-incontinence`
- 69 — `https://theurologyplace.com/men/male-sexual-dysfunction/gainswave`
- 68 — `https://theurologyplace.com/men/enlarged-prostate`
- 68 — `https://theurologyplace.com/men/enlarged-prostate/laser-treatment/contact-us`
- 68 — `https://theurologyplace.com/men/male-sexual-dysfunction`
- 68 — `https://theurologyplace.com/patient-resources/blog/movember-is-not-only-about-cancer`
- 67 — `https://theurologyplace.com/men/male-sexual-dysfunction/peyronies/contact-us`
- 67 — `https://theurologyplace.com/men/prostate-cancer/vanquish`
- 67 — `https://theurologyplace.com/patient-resources/blog/meet-your-provider-sho-grant-pa`
- 67 — `https://theurologyplace.com/patient-resources/blog/urolift-myths-and-misconceptions`
- 67 — `https://theurologyplace.com/women/bulkamid-for-stress-incontinence`
- 67 — `https://theurologyplace.com/women/kidney-stones`
- 66 — `https://theurologyplace.com/clinical-research/prostate-cancer-studies`
- 66 — `https://theurologyplace.com/men/enlarged-prostate/contact-us`

### Descriptions longer than 160 characters (14)

- 191 — `https://theurologyplace.com/men/prostate-cancer/vanquish`
- 184 — `https://theurologyplace.com/women`
- 181 — `https://theurologyplace.com/men/enlarged-prostate/itind`
- 178 — `https://theurologyplace.com/men/enlarged-prostate/prostatic-artery-embolization`
- 177 — `https://theurologyplace.com/men/adult-circumcision`
- 175 — `https://theurologyplace.com/men/enlarged-prostate/laser-treatment`
- 174 — `https://theurologyplace.com/men`
- 174 — `https://theurologyplace.com/men/prostate-cancer/psa-transperineal-prostate-biopsy`
- 174 — `https://theurologyplace.com/women/bulkamid-for-stress-incontinence`
- 168 — `https://theurologyplace.com/men/enlarged-prostate/urolift`
- 168 — `https://theurologyplace.com/men/prostate-cancer`
- 166 — `https://theurologyplace.com/men/prostate-cancer/nuclear-medicine`
- 163 — `https://theurologyplace.com/men/enlarged-prostate/rezum`
- 161 — `https://theurologyplace.com/clinical-research/bph-studies`

### Duplicate H1 groups

- `HEMATURIA` — `https://theurologyplace.com/men/hematuria`, `https://theurologyplace.com/women/hematuria`
- `Kidney Stone Treatment in San Antonio` — `https://theurologyplace.com/men/kidney-stones`, `https://theurologyplace.com/women/kidney-stones`

## Appendix I — baseline scorecard statuses

These statuses are the benchmark. The final audit replaces the measured result, not these definitions.

| ID | Status on 26 November 2026 |
|---|---|
| 01 Indexability | ✅ Verified satisfactory |
| 02 Developer domain | ✅ Verified satisfactory |
| 03 Broken treatment URLs | ⚪ Not reproduced |
| 04 XML sitemap | ⚠️ Confirmed deficiency |
| 05 Homepage links | ⚠️ Confirmed deficiency |
| 06 Business listings | ➖ External responsibility |
| 07 Blog content | ➖ External responsibility |
| 08 Internal linking | ⚠️ Confirmed deficiency |
| 09 Metadata | 🔵 Optimization opportunity |
| 10 Page headings | 🔵 Optimization opportunity |
| 11 Structured data | ⚠️ Confirmed deficiency |
| 12 Technical resources | ✅ Verified satisfactory |
| 13 Business information | ➖ External responsibility |
| 14 Online reputation | ❔ Unable to verify |
| 15 Privacy policy | ⚠️ Confirmed deficiency |

| Capability | Status on 26 November 2026 |
|---|---|
| Performance and mobile usability | ❔ Unable to verify |
| Treatment coverage and credibility | ✅ Verified satisfactory |
| Sanity CMS | 🔵 Optimization opportunity |
| Search visibility and analytics | 🔵 Optimization opportunity |
| Social media and content | 🔵 Optimization opportunity |
