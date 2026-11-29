# Final technical audit — The Urology Place

**Verification date:** 29 November 2026  
**Site:** https://theurologyplace.com  
**Prepared for review before presentation to Dr. Naveen Kella**

This is an audit and measurement report. Phase 7 did not change the website, the Sanity content, the frozen crawler, or the November 26 scoring rules.

The report is ready for presentation. Mandatory crawl and supplemental link measurements were collected. Search Console, rankings, real-user Core Web Vitals, Yelp, and the third-party directory pages were not re-opened. Those limits are stated where they apply. They do not make the technical benchmark provisional.

## 1. Executive summary

SocialSaiya’s 23 November 2026 pitch reported an SE Ranking health score of 78/100, 485 issues, and 69 errors, and recommended a website rebuild. An independent crawl on 26 November 2026 confirmed some of those technical claims, did not reproduce others, and concluded that a rebuild was not required to correct the defects that were actually measured.

The confirmed website defects have been corrected inside the existing Next.js, Sanity, and Vercel site. The final crawl on 29 November 2026 still finds the same 77 technically indexable public pages. Sitemap addresses, developer-domain links, broken article links, internal links to category and treatment pages, metadata length, headings, structured data, and the privacy-policy link behavior all changed in the direction the baseline rules required.

Three findings remain open under those same rules, and only in part:

- Nine dedicated appointment URLs are still not linked from other pages.
- Twelve public pages show a question-and-answer section, and none of them includes `FAQPage` markup. That omission was intentional.
- The privacy policy’s two “last updated” dates now match, and the contact forms link directly to the policy. The legal effective date is still blank, and the consent-form caption still says the image is a sample.

Laboratory Lighthouse measurements, collected before the final privacy-content deployment, show large mobile loading improvements on the homepage and the UroLift article. They are not real-user Core Web Vitals and they are not a new SE Ranking score. No ranking, traffic, or appointment increase is claimed.

A complete website rebuild was not technically necessary for the defects this audit confirmed.

## 2. Scope and methodology

### What was measured on 29 November 2026

| Measurement | Instrument | Result location |
|---|---|---|
| Frozen technical crawl | Unchanged `docs/audit/baseline-crawl.py` | `docs/audit/evidence/2026-11-29-frozen-crawl-summary.json` |
| Source-to-target internal links | New audit-only script `docs/audit/supplemental-internal-links.py` | `docs/audit/evidence/2026-11-29-supplemental-links.json` |
| Visible FAQ sections | Separate production HTML scan, reported apart from the frozen crawl | Listed in section 4, finding 11 |
| Privacy page | Production HTML plus a browser check at desktop width and at 390×844 | Section 9 |
| Lighthouse | Existing raw JSON, re-aggregated. Not rerun. | `docs/audit/evidence/2026-11-29-lighthouse-medians.json` |
| Deployment identity | Production HTML `dpl_` value and Vercel CLI 41.4.1 build logs | `docs/audit/evidence/2026-11-29-deployment-verification.json` |

The frozen rules are in `docs/audit/2026-11-26-baseline-methodology.md`. Thresholds were not changed. Title and description length is Python `len()` after whitespace collapse. A title longer than 65 characters, or a description longer than 160, is a warning. Missing or duplicate metadata is the error condition. Orphans are indexable URLs other than the homepage with zero incoming `<a href>` links in server HTML. Buttons are not links. The crawler does not run JavaScript.

### Production deployment the crawl actually hit

The crawl was run only after the live HTML was identified.

| Deployment | Role | Vercel ID | Git commit from the build log | Created (Central) |
|---|---|---|---|---|
| Live production during this audit | Aliased to theurologyplace.com | `dpl_HVhh7vn5aysvoJ9snTDH81ABBiZz` | `916b5c6d7aa79f464cd603d4e93b9bc07fccda3c` | 29 Nov 2026, 10:22 |
| Phase 3A privacy release | Previous production alias | `dpl_Hzi4rFbwaY8S4PzdLEbuVdjw6ef2` | `d75f3def1f6527aaa40f8f592b8591f1e6536137` | 29 Nov 2026, 10:06 |
| Phase 6A performance release | Lighthouse target | `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV` | `4a1427ee2f8feb726193eff3d1007934c2ecec53` | Confirmed in the 14:35 UTC build log |

The mapping was confirmed from Vercel build logs (`Cloning github.com/theurologyplace/theurologyplace-website … Commit: …`). Phase 6A had not confirmed its own mapping. This audit did.

`916b5c6` is the commit `Update phase6 verify`. Its only file difference from the Phase 3A commit is four audit helper files under `.tmp-phase6a-prod-verify/`. Those files are not application pages. The crawl therefore measures the Phase 3A website code, served from a later deployment that Vercel created when that documentation commit was pushed to `main`. The expected Phase 3A deployment ID was no longer the production alias when the crawl started.

The November 26 baseline deployment was `dpl_E7L1HK5tH2Z4twDvM9842ZgtyLVA` at commit `d9e32dd107b4217ee44be8a80afcc2b367d9d5b5`.

### Evidence that is not a substitute for this crawl

The original `/tmp/urology-audit/summary.json` from 26 November is gone. A later sandboxed run overwrote it with HTTP status 0. The frozen baseline numbers used below are the inventories in the methodology file, not a reconstruction.

These standalone write-ups were not in the repository:

- A narrative “Website & SEO Benchmark Audit” document separate from the methodology file.
- Phase 1, 2, 3, 4, and 5 implementation reports as their own files.
- A completed Phase 6A production report. `.tmp-phase6a-prod-verify/prior-prod-verify-report.md` is an earlier draft that says Lighthouse did not run. The 48 raw JSON files were present later and were re-aggregated here.
- Phase 3A’s written completion note, except the migration snapshots in the agent store and the commit itself.

Git history, the methodology, the blind-spot note, the Lighthouse JSON, the Phase 3A migration snapshots, and this crawl are the evidence actually used. Where a number comes only from an earlier verification, the table says so.

### Dates that must not be collapsed

| Date | What it is |
|---|---|
| 23 November 2026 | SocialSaiya SE Ranking audit and pitch deck |
| 26 November 2026 | Independent technical baseline and frozen rules |
| 28 November 2026, evening Central | Phase 6 Lighthouse baseline. Fetch times are 29 November 05:37–05:53 UTC. Deployment inside those files: `dpl_9VrtW3JteqVmTZLYoAWuL7pkYf9H` |
| 29 November 2026, 15:09–15:22 UTC | Phase 6A Lighthouse, against `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV` |
| 29 November 2026, after 16:22 UTC | This technical crawl, against `dpl_HVhh7vn5aysvoJ9snTDH81ABBiZz` |

Phase 6A Lighthouse numbers are not new measurements of the Phase 3A or documentation deployment. The Phase 3A code change is privacy-policy date and field handling. It does not change image delivery or the scripts those Lighthouse runs measured, so the suite was not repeated.

## 3. Original SocialSaiya audit

Source: `The Urology Place x SocialSaiya Pitch Deck.pdf` (26 pages, prepared by Saiya Patel, November 2026). The file is outside this repository, at `Documents/The Urology Place/`. Page text was extracted with pypdf. The deck’s own source note says the audit was an SE Ranking crawl on 23 November 2026, and that the listings and search check used a web search tool rather than a signed-in Google search.

The deck’s headline figures are SE Ranking’s: health score 78/100, 485 issues, 69 errors, 162 pages crawled, 77 indexable pages. This audit did not run SE Ranking. Those headline figures are not recomputed, and no improvement over 78/100 or over 485 issues is claimed.

The 15 findings, using the deck’s own register on page 22, are:

| ID | SocialSaiya claim | Deck evidence |
|---|---|---|
| 01 | 85 of 162 crawled pages cannot be indexed | Register and pages 10–11, 23 |
| 02 | Developer copy is listed in search and uses a temporary 302 redirect | `theurologyplace.vercel.app`; pages 6–7, 10–11, 23 |
| 03 | Low testosterone and UroLift URLs return 4xx | Pages 10–11, 23 |
| 04 | 76 sitemap URLs redirect instead of returning the final address | Pages 10–11, 23 |
| 05 | Four homepage “Learn more” links point at the developer copy | Page 11 |
| 06 | Two unclaimed Birdeye profiles; old address and phone on WebMD and MapQuest | Pages 6, 12 |
| 07 | Blog stopped in November 2019 | Pages 6, 10, 23. Newest post cited as 14 November 2019 |
| 08 | 22 pages have no internal links | Pages 10–11, 23 |
| 09 | 22 titles and 16 meta descriptions are too long | Pages 10–11, 23 |
| 10 | 4 pages share an H1. Homepage H1 is “Experience Matters” and names no treatment or city | Pages 10–11, 23 |
| 11 | No structured data was found | Pages 22–23, 25. Recommended types include MedicalClinic, Physician, FAQ, and Article |
| 12 | JavaScript, CSS, and images redirect; 59 JavaScript files are uncompressed | Page 23. The deck also says Core Web Vitals were rated Great |
| 13 | Suite is missing or mixed on listings | Page 12: Birdeye, WebMD, MapQuest, Zocdoc, RealSelf |
| 14 | Yelp is 2.9 stars from 32 reviews | Pages 6 and 12 |
| 15 | Privacy page links and dates conflict | Page 22 register only. The deck does not quote the dates |

The deck’s proposed fix for the technical items included a permanent redirect of the developer host, restored treatment URLs, a clean sitemap, rewritten titles and headings, internal links, schema, and then a redesigned site with a page for each treatment. The one-time website price in the deck is $3,895.

## 4. Complete 15-finding assessment

Statuses use the frozen labels. Partial work does not clear a finding whose pass rule is still unmet.

### 01 — Non-indexable pages

**Claim.** 85 of 162 crawled pages cannot be indexed.  
**Baseline, 26 November.** 77 technically indexable HTML pages. The only non-indexable HTML pages were `/studio` and `/circumcision-photos`, each disallowed in `robots.txt` and marked `noindex`. Status: verified satisfactory. The 85-page list was not in the preserved evidence, so those 85 URLs were not re-requested one by one.  
**Classification of the claim.** Not reproduced as an unintentional indexability defect on the public pages this crawler measures. The two exclusions are intentional and are not defects.  
**Remediation.** None required for those two exclusions.  
**This crawl.** 79 unique HTML pages. 77 indexable. The same two exclusions, for the same two reasons. Googlebot sample of `/`, `/men/vasectomy`, `/men/low-testosterone`, and `/robots.txt` returned 200 with an empty `X-Robots-Tag`.  
**Final status.** Verified satisfactory for technical indexability.  
**Remaining.** Actual Google indexing is not known. Technical indexability is not indexing. No developer work.

### 02 — Developer-domain indexing

**Claim.** `theurologyplace.vercel.app` appears in search and only 302-redirects.  
**Baseline.** All nine tested paths returned 308 to the matching `https://theurologyplace.com` URL, then 200. A public `site:` search found no indexed copies. Search Console was not available. Status: verified satisfactory for that redirect test. The baseline did not prove removal from Google’s index.  
**Classification of the claim.** Redirect behavior was not a 302. Presence in Google’s index was not confirmed by Search Console.  
**Remediation.** No redirect change was required for this finding. Homepage links that used the developer host were removed under finding 05.  
**This crawl.** The same nine paths still return 308, then 200. A public web search for `site:theurologyplace.vercel.app` returned no results. That search is not Search Console.  
**Final status.** Verified satisfactory for permanent redirect behavior.  
**Remaining.** Confirming that Google has dropped any previously indexed developer URLs requires Search Console. Marketing or whoever holds that account. Do not treat the redirect, or the verification DNS record found in Phase 6, as proof of deindexing or of a completed Search Console setup.

### 03 — Broken treatment links

**Claim.** The low-testosterone and UroLift treatment URLs return 4xx.  
**Baseline.** `/men/low-testosterone` and `/men/enlarged-prostate/urolift` returned 200. Sixteen legacy guesses returned 404 and were not scored as broken internal links. Status: not reproduced.  
**What the frozen crawl missed.** `docs/audit/2026-11-28-crawler-blind-spots.md` records two article links that did return 404. The UroLift article pointed at `https://www.theurologyplace.com/urolift`. The testosterone article pointed at `https://www.theurologyplace.com/low-testosterone`. Each `www` URL 308-redirected to the apex and then 404’d. The frozen crawler had already seeded those paths, did not store the source-to-target edge, and the scoring rule exempted the legacy probe list. The November 26 benchmark did not detect these two failures.  
**Remediation.** The article links were changed to the canonical treatment paths. `/urolift` and `/low-testosterone` were given permanent redirects.  
**Frozen crawl today.** Both canonical treatment URLs return 200. `/urolift` and `/low-testosterone` return 308, then 200. Fourteen other legacy probes still return 404. The frozen summary still cannot say whether a 404 is linked.  
**Supplemental check today.** Zero broken internal edges. The UroLift article links directly to `/men/enlarged-prostate/urolift` (three anchors, all that path). The testosterone article links directly to `/men/low-testosterone` (three anchors). Both destinations return 200. Neither article still contains the legacy path. The fourteen 404 probes are not linked from the fetched HTML. They are not broken internal links.  
**Query preservation.** `/urolift?utm_source=phase7&utm_medium=audit` returns 308 to `/men/enlarged-prostate/urolift` with the same query, then 200. `/low-testosterone` with the same query returns 308 to `/men/low-testosterone` with the query, then 200. Both first statuses are permanent.  
**Final status.** Not reproduced, which is the frozen label when the named treatment URLs are healthy and no discovered internal link fails. The two article defects that the baseline missed are remediated on the supplemental evidence.  
**Remaining.** None for these URLs.

### 04 — XML sitemap

**Claim.** 76 sitemap URLs redirect.  
**Baseline.** 77 `<loc>` values, every one on `www`, every first response 308, then 200. `robots.txt` advertised the `www` sitemap. Status: confirmed deficiency. The deck’s 76 and this crawl’s 77 are different instruments; the baseline did not adopt 76.  
**Remediation.** Sitemap locations and the robots sitemap line were moved to the apex host.  
**This crawl.** 77 `<loc>` values, all on `https://theurologyplace.com`, all class `ok` (first response 200, final 200). Zero redirected. Zero broken. `robots.txt` contains `Sitemap: https://theurologyplace.com/sitemap.xml`. The privacy policy URL is in the sitemap.  
**Final status.** Verified satisfactory.  
**Remaining.** Google’s processing of the sitemap is unknown without Search Console.

### 05 — Homepage links to the developer domain

**Claim.** Four homepage “Learn more” links use the developer host.  
**Baseline.** Four homepage hrefs: in-office anesthesia, prostate artery embolization, varicocele, and Vanquish. Status: confirmed deficiency.  
**Remediation.** Those hrefs were pointed at the public site.  
**This crawl.** The homepage record `https://theurologyplace.com/` has `vercel_hrefs` empty and `html_has_vercel` false. `vercel_mentions` is empty. The supplemental pass found zero anchors to `theurologyplace.vercel.app`.  
**Final status.** Verified satisfactory.  
**Remaining.** None.

### 06 — Business listings

**Claim.** Two unclaimed Birdeye profiles, and an old Loop 410 address and a different phone on WebMD and MapQuest.  
**Baseline.** The website’s own footer and contact page agreed: `9618 Huebner Road, Suite 120`, `San Antonio, TX 78240`, `210-617-3670`. Third-party pages differed. Status: external responsibility. The baseline numbers for Birdeye stars and review counts were not stored as a reusable measurement.  
**This audit.** Homepage and contact HTML still contain that Huebner address, suite, city, phone, `8:00 am`, Saturday, and `Appointment Only`. Birdeye, WebMD, and MapQuest were not fetched again. Their current cards are not a new measurement.  
**Final status.** External responsibility.  
**Remaining.** Listings work is marketing, using the website’s NAP as the source of truth. No website contradiction was found between the homepage and the contact page.

### 07 — Blog content

**Claim.** The blog stopped in November 2019. The deck cites 14 November 2019.  
**Baseline.** Six indexable `/blog/` URLs. Visible dates on the index included 14 November 2019, 13 November 2019, and 23 October 2019. Status: external responsibility, because the gap is unpublished content rather than a broken template.  
**This crawl.** Still six indexable articles. The blog index `<time>` values are still November 14, 2019, November 13, 2019, and October 23, 2019. The index returns 200. The six articles return 200 and are in the sitemap.  
**Final status.** External responsibility.  
**Remaining.** New patient guides, author attribution, and medical review are a clinic and marketing content program. They are not a broken blog.

### 08 — Internal linking

**Claim.** 22 pages have no internal links.  
**Baseline.** 21 indexable orphans under the server-HTML rule: 4 category hubs (`/men`, `/women`, `/clinical-research`, `/patient-resources`), 7 treatment pages, and 10 contact routes. Status: confirmed deficiency. Being in the sitemap did not remove an orphan.  
**Remediation.** Category and treatment destinations were added to server-rendered navigation. The dedicated appointment routes were left in place. They were not deleted, redirected, consolidated, or marked `noindex`.  
**This crawl.** 9 orphans, all contact routes:

- `/men/enlarged-prostate/contact-us`
- `/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
- `/men/male-sexual-dysfunction/contact-us`
- `/men/male-sexual-dysfunction/gainswave/contact-us`
- `/men/male-sexual-dysfunction/peyronies/contact-us`
- `/men/male-sexual-dysfunction/varicocele/contact-us`
- `/men/prostate-cancer/contact-us`
- `/men/prostate-cancer/prostate-biopsies/contact-us`
- `/men/prostate-cancer/robotic-prostatectomy/contact-us`

The four category hubs and the seven previously unlinked treatment pages now have incoming links (78 other HTML pages in this crawl, which is consistent with a sitewide header or footer). `/men/prostate-cancer/tulsa-for-prostate/contact-us` is no longer an orphan. No baseline URL was removed to shrink the count.  
**Final status.** Confirmed deficiency. The frozen pass rule is zero orphans. Twelve of the 21 are now linked. Nine appointment URLs are still unlinked because the parent treatment pages already contain the appointment form. That is a product choice, not a deletion.  
**Remaining.** The clinic can decide whether those nine URLs should be linked, left as direct-only addresses, or later consolidated. No change was made in this phase.

### 09 — Metadata

**Claim.** 22 titles and 16 meta descriptions are too long.  
**Baseline.** Of 77 indexable pages: 0 missing titles, 0 duplicate titles, 22 titles longer than 65 characters, 0 missing descriptions, 0 duplicate descriptions, 14 descriptions longer than 160. Status: optimization opportunity, because length is a warning and missing or duplicate metadata is the defect.  
**Remediation.** Titles and descriptions were shortened except where the clinic name and the service name could not both fit under 65 characters without becoming unclear.  
**This crawl.** 0 missing, 0 duplicate titles, 0 duplicate descriptions, 0 descriptions over 160. Three titles remain over 65:

| Length | Title | URL |
|---:|---|---|
| 69 | GAINSWave for Erectile Dysfunction in San Antonio \| The Urology Place | `/men/male-sexual-dysfunction/gainswave` |
| 67 | Zusduri & BCG for Bladder Cancer in San Antonio \| The Urology Place | `/men/bladder-cancer/zusduri-bcg-en-block` |
| 66 | Schedule Enlarged Prostate Care in San Antonio \| The Urology Place | `/men/enlarged-prostate/contact-us` |

Homepage title remains `Urologist in San Antonio | The Urology Place` (44). Homepage description remains 159 characters.  
**Final status.** Optimization opportunity. The three warnings are justified and were not forced under 65. The finding is not a metadata defect.  
**Remaining.** None required. Further shortening would drop the place name or the practice name.

### 10 — Page headings

**Claim.** Four pages share an H1, and the homepage H1 “Experience Matters” names no treatment or city.  
**Baseline.** Every indexable page had exactly one H1. Two shared strings: `HEMATURIA` on the men’s and women’s hematuria pages, and `Kidney Stone Treatment in San Antonio` on the men’s and women’s kidney-stone pages. Homepage H1: `Experience Matters`. Status: optimization opportunity. Zero or multiple H1s would have been a defect.  
**Remediation.** Shared H1s were made specific to each page. The homepage H1 was changed to `Urology Care in San Antonio`. “Experience Matters” remains the visual tagline.  
**This crawl.** 0 pages with zero H1s, 0 with more than one, 0 shared H1 strings among indexable pages. Homepage H1 text is `Urology Care in San Antonio`.  
**Final status.** Verified satisfactory. The conditions that defined the opportunity are gone, and the defect condition was never present.  
**Remaining.** None.

### 11 — Structured data

**Claim.** No structured data was found. The deck asked for MedicalClinic, Physician, FAQ, and Article schema.  
**Baseline.** `ld_count` was 0 on all 79 HTML pages. No schema.org `itemtype`. Status: confirmed deficiency, because none of the required types were extracted. No Rich Results test was used. Presence was never treated as a ranking or rich-result guarantee.  
**Remediation.** JSON-LD was added across public pages. `FAQPage` was intentionally omitted.  
**This crawl, frozen parser.** 77 of 77 indexable pages have extracted types. `MedicalClinic` on 79 HTML pages. `Physician` on the homepage, About Us, and the contact page. `BreadcrumbList` on 77 pages (the homepage and `/studio` do not have a breadcrumb trail). `BlogPosting` on all 6 articles. `FAQPage` on 0 pages. Microdata `itemtype` pages: 0.  
**Supplemental block count.** 154 `application/ld+json` blocks on the 77 indexable pages, 2 per page. One excluded page (`/studio`) has 1 block. `/circumcision-photos` has 2. This matches the earlier production verification. It is a script-tag count, not a Google rich-result eligibility test.  
**FAQ gap.** A separate HTML scan found the words “Frequently Asked Questions” or “Frequently asked” on 12 indexable pages, and `FAQPage` on none:

`/men/adult-circumcision`, `/men/enlarged-prostate`, `/men/enlarged-prostate/laser-treatment`, `/men/enlarged-prostate/rezum`, `/men/low-testosterone`, `/men/male-sexual-dysfunction/gainswave`, `/men/prostate-cancer/robotic-prostatectomy`, `/men/prostate-cancer/tulsa-for-prostate`, `/men/vasectomy`, `/women/bulkamid-for-stress-incontinence`, `/women/emsella-for-incontinence`, `/women/hormone-replacement-therapy`.

The frozen pass rule is satisfied only when every applicable type is extracted on the pages that call for it. Visible question-and-answer sections are the FAQ case. The original fail rule (“none of the applicable types”) is no longer true. The pass rule is still not met.  
**Final status.** Not fully resolved. Clinic, physician, breadcrumb, and article types are present. `FAQPage` is not. This is not a claim that Google will show rich results, and it is not a claim that adding `FAQPage` would change rankings.  
**Remaining.** Adding `FAQPage` would be a later developer decision. It was intentionally left out of the approved work. No change was made in this phase.

### 12 — Technical resources

**Claim.** JavaScript, CSS, and images redirect, and 59 JavaScript files are uncompressed.  
**Baseline.** 83 tested assets, 0 redirected. JavaScript: 37 gzip and 4 small files without `Content-Encoding` (447, 496, 342, and 283 bytes). Both stylesheets gzip. Images uncompressed, which the rule does not treat as a failure. Status: verified satisfactory.  
**This crawl.** 84 tested assets (42 scripts, 2 styles, 40 images). 0 redirected. Encodings: gzip 40, none 44. Scripts: 38 gzip and the same four small sizes (447, 496, 342, 283). Both stylesheets gzip. All 40 tested images have no `Content-Encoding`. The largest tested image, under the frozen asset request that does not ask for AVIF, is still the 1,717,130-byte JPEG for the Rezūm card. That figure is not the browser-negotiated size reported in the Lighthouse section.  
**Final status.** Verified satisfactory.  
**Remaining.** None under this rule. Image weight is a performance topic, not a failure of finding 12.

### 13 — Business information

**Claim.** The suite is missing or mixed on listings. Saturday appointments are absent from the listings the deck checked.  
**Baseline.** Website footer and contact page agreed with each other. Third-party mismatches were external. Status: external responsibility.  
**This crawl.** Homepage and contact HTML still agree on Huebner Road, Suite 120, San Antonio, TX 78240, 210-617-3670, and Saturday appointment-only hours. Directory pages were not fetched again.  
**Final status.** External responsibility.  
**Remaining.** One NAP on Google, Bing, Apple, WebMD, MapQuest, Birdeye, and Zocdoc is marketing work. A Saturday-hours decision is a clinic confirmation before listings are rewritten.

### 14 — Online reputation

**Claim.** Yelp is 2.9 stars from 32 reviews.  
**Baseline.** The Yelp URL returned HTTP 403 to curl and did not render in the browser. The rating was not read. Status: unable to verify. The deck’s 2.9 and 32 were not copied forward.  
**This audit.** Yelp was not fetched again.  
**Final status.** Unable to verify.  
**Remaining.** Reputation management can read Yelp directly. This audit does not confirm or dispute 2.9 stars.

### 15 — Privacy policy

**Claim.** Privacy page links and dates conflict. The deck does not quote the conflicting strings.  
**Baseline.** Banner date 12 April 2026. Body text `Last Updated: 23 March 2026`. The effective-date sentence had no calendar date. Caption: `Sample HIPAA consent form (for reference only)`. The contact-page href `https://www.theurologyplace.com/privacy-policy` returned 308 and then 307 before the policy. The menu href `/patient-resources/privacy-policy-hipaa` returned 200. Status: confirmed deficiency. The frozen pass rule requires one visible last-updated date, a calendar date on the effective-date line, a caption that does not say “sample,” and a form href whose first response is 200 on the policy.  
**Remediation.** Phase 3 pointed form links at the canonical policy and removed the extra redirect hop. Phase 3A made both last-updated locations use the published Sanity `_updatedAt`, removed the hardcoded 23 March 2026 block, added `policyEffectiveDate` and `leadImageCaption`, and removed the misused `effectiveDate` field. The legal date was left empty on purpose. The image file was not replaced.  
**Production today.** Both visible dates say 29 November 2026. `23 March 2026` and `12 April 2026` are absent. The effective-date sentence still has no calendar date. The sample caption is still present. The existing Sanity image `79e3abf56acd4c982dbb4c1969bf60645ee874cc` is present and loaded. Contact-page privacy hrefs are `/patient-resources/privacy-policy-hipaa` only. Supplemental edges to privacy URLs: one target, zero redirect hops. `/privacy-policy` still returns 307, then 200, which is the legacy shortcut and is not the form link. Canonical and JSON-LD are present. The URL is in the sitemap. Desktop (1,312 px) and a 390×844 layout had no horizontal overflow, and the image fit the phone width.  
**Final status.** Confirmed deficiency under the frozen pass rule, because the effective date and the sample caption remain. The conflicting dates and the redirecting form link are corrected. This is not a legal review and it is not a HIPAA compliance determination. The displayed last-updated date is the CMS modification time, not an independently verified legal revision date.  
**Remaining.** Clinic staff enter the legal effective date and replace the consent image in Sanity Studio. No further software change is required for those two edits.

### Scorecard

| ID | 26 November | 29 November | What changed |
|---|---|---|---|
| 01 Indexability | Satisfactory | Satisfactory | Still 77 indexable. Exclusions unchanged. Google indexing unknown. |
| 02 Developer domain | Satisfactory | Satisfactory | Still 308, then 200. Deindexing not confirmed. |
| 03 Broken treatment URLs | Not reproduced | Not reproduced | Named URLs were already healthy. Two missed article links are now fixed. |
| 04 XML sitemap | Deficiency | Satisfactory | 77 redirected locs to 0. |
| 05 Homepage links | Deficiency | Satisfactory | 4 developer-host links to 0. |
| 06 Business listings | External | External | Directories not re-fetched. |
| 07 Blog content | External | External | Still 6 articles. Newest visible date 14 November 2019. |
| 08 Internal linking | Deficiency | Deficiency | 21 orphans to 9. Nine are appointment routes. |
| 09 Metadata | Opportunity | Opportunity | 22 long titles to 3. 14 long descriptions to 0. |
| 10 Page headings | Opportunity | Satisfactory | Shared H1s gone. Homepage H1 is now “Urology Care in San Antonio.” |
| 11 Structured data | Deficiency | Not fully resolved | Types added. `FAQPage` still absent on 12 FAQ pages. |
| 12 Technical resources | Satisfactory | Satisfactory | Still no redirected JS, CSS, or images in the sample. |
| 13 Business information | External | External | Website NAP still agrees with itself. |
| 14 Online reputation | Unable to verify | Unable to verify | Yelp not re-read. |
| 15 Privacy policy | Deficiency | Deficiency | Dates and links corrected. Effective date and sample caption remain. |

Final tally of the 15: 6 satisfactory, 3 still unmet (08, 11, 15), 1 optimization opportunity, 1 not reproduced, 3 external, 1 unable to verify. Baseline tally was 5 deficiencies, 1 not reproduced, 2 opportunities, 3 external, 3 satisfactory, 1 unable to verify.

## 5. Frozen before-and-after technical benchmark

The crawl started at 2026-11-29T16:29:50Z and finished in about 16 seconds. It wrote `/tmp/urology-audit/summary.json`, copied to the evidence path above.

Fetched request strings fell from 176 to 100 because the sitemap locations are now the same apex URLs as the route inventory, so they are no longer a second set of `www` requests. Unique HTML pages stayed 79. That is the same page set, not a shorter crawl. Six blog articles are in the seed set now that the sitemap is apex, so they did not need a second discovery wave.

| Measurement | 26 November | 29 November | Comparable change | Source |
|---|---:|---:|---|---|
| Fetched URL strings | 176 | 100 | Not a page-count change. Apex sitemap overlaps seeds. | Frozen crawl |
| Unique HTML pages | 79 | 79 | Unchanged | Frozen crawl |
| Technically indexable pages | 77 | 77 | Unchanged. All 77 baseline URLs still return 200. | Frozen crawl |
| Intentionally non-indexable HTML pages | 2 | 2 | Unchanged | Frozen crawl |
| Sitemap URL count | 77 | 77 | Unchanged count. Host changed from www to apex. | Frozen crawl |
| Redirected sitemap URLs | 77 | 0 | 100% of the redirected locs cleared | Frozen crawl |
| Incorrect robots.txt sitemap reference | 1 (`www`) | 0 | Cleared | Frozen crawl |
| Developer-domain homepage links | 4 | 0 | Cleared | Frozen crawl |
| Developer-domain redirect | 308 then 200 on 9 paths | 308 then 200 on 9 paths | Unchanged and still permanent | Frozen crawl |
| Broken internal links | 0 detected; method missed 2 | 0 detected | Frozen method still blind to linked probes. See supplemental. | Frozen crawl |
| Unlinked category pages | 4 | 0 | Cleared | Frozen crawl |
| Unlinked treatment pages | 7 | 0 | Cleared | Frozen crawl |
| Unlinked appointment routes | 10 | 9 | Tulsa appointment route gained a link. The other nine remain. | Frozen crawl |
| Total unlinked public pages | 21 | 9 | 12 of 21 now linked (57%) | Frozen crawl |
| Missing titles | 0 | 0 | Unchanged | Frozen crawl |
| Duplicate titles | 0 | 0 | Unchanged | Frozen crawl |
| Long titles (>65) | 22 | 3 | 19 of 22 cleared (86%) | Frozen crawl |
| Missing descriptions | 0 | 0 | Unchanged | Frozen crawl |
| Duplicate descriptions | 0 | 0 | Unchanged | Frozen crawl |
| Long descriptions (>160) | 14 | 0 | Cleared | Frozen crawl |
| Missing or multiple H1s | 0 | 0 | Unchanged | Frozen crawl |
| Pages sharing an H1 | 4 (2 pairs) | 0 | Cleared | Frozen crawl |
| Homepage H1 | Experience Matters | Urology Care in San Antonio | Changed | Frozen crawl |
| Canonical mismatches | 0 | 0 | Unchanged | Frozen crawl |
| Indexable pages with structured data | 0 | 77 | All indexable pages | Frozen crawl |
| JSON-LD blocks on indexable pages | 0 | 154 | 2 per indexable page | Supplemental script-tag count |
| Redirected static resources in the sample | 0 | 0 | Unchanged | Frozen crawl |
| JavaScript and CSS compression | Gzip, except 4 tiny scripts | Gzip, except the same 4 sizes | Unchanged pass | Frozen crawl |
| Privacy form-link redirect hops | 2 | 0 | Cleared | Baseline record; supplemental today |
| Privacy last-updated dates | 12 April 2026 and 23 March 2026 | Both 29 November 2026 | Conflict removed | Production HTML |

Men’s treatment URLs remain 28. Women’s treatment URLs remain 6. Contact URLs are not counted as treatment pages. No baseline indexable URL is missing.

The earlier production-verification table (77 indexable, 0 redirected sitemap URLs, 0 developer homepage links, 9 unlinked pages, 3 long titles, 0 long descriptions, 0 shared H1s, 0 missing or duplicate metadata, 77 pages with structured data, 154 JSON-LD blocks, 0 privacy redirect hops) matches this crawl. There is no discrepancy to force.

Percentage changes are stated only for rows that count the same thing. Indexable pages did not “improve” by staying at 77. They were retained.

## 6. Supplemental broken-link verification

The supplemental script is not the frozen crawler. It records the source page, the href, and the destination, then requests each destination with redirects disabled and followed one hop at a time.

| Result | Count |
|---|---:|
| HTML pages fetched from the frozen page list | 79 |
| Internal edges after dropping `nofollow`, non-HTTP, and self links | Recorded in the JSON |
| Broken internal edges (4xx, 5xx, or status 0) | 0 |
| Internal targets whose first response is a redirect | 0 |
| Anchors to `theurologyplace.vercel.app` | 0 |
| Privacy-link redirect hops | 0 |

Unlinked legacy paths that still return 404, and are not broken links: `/men/urolift`, `/enlarged-prostate/urolift`, `/treatments/low-testosterone`, `/treatments/urolift`, `/services/low-testosterone`, `/services/urolift`, `/mens-health/low-testosterone`, `/mens-health/urolift`, `/low-t`, `/testosterone`, `/testosterone-replacement`, `/urolift-system`, `/prostatic-urethral-lift`, and `/men/low-testosterone/contact-us`.

`/urolift` and `/low-testosterone` are also unlinked now. They return 308 to the canonical treatment pages rather than 404. Query parameters are preserved, as recorded in finding 03.

The November 26 benchmark was not edited to include these edges.

## 7. Performance and accessibility

### How the lab tests were run

Lighthouse 12.8.2. Eight public URLs. Mobile and desktop. Three sequential runs. The median of each metric is reported, not the average of the three runs. Mobile uses Lighthouse’s simulated throttling. Desktop uses the desktop preset. These are laboratory results on a simulated network and CPU. They are not Chrome User Experience Report field data, and Total Blocking Time is not Interaction to Next Paint.

| Run | When | Deployment inside the JSON |
|---|---|---|
| Phase 6 | 29 November 2026, 05:37–05:53 UTC (28 November, evening Central) | `dpl_9VrtW3JteqVmTZLYoAWuL7pkYf9H` |
| Phase 6A | 29 November 2026, 15:09:28–15:21:56 UTC | `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV` |

Phase 7 recomputed the medians from the 48 plus 48 raw JSON files. Scores match the previously stored medians. Image-transfer totals in the slim evidence file include the favicon (`image/x-icon`, about 2.3 KB, resource type Other). The figures below use Lighthouse’s Image resource type, which is what the earlier summary used. The favicon difference is why a broader sum is about 2 KB higher. It does not change the headline.

Averages below are the mean of the eight page-level medians. Unrounded mobile performance is 86.375 and 94.625, which round to 86.4 and 94.6. Unrounded desktop performance is 98.875 and 99.875, which round to 98.9 and 99.9. Unrounded accessibility is 95.5 and 98.75. The previously stated 98.8 is 98.75 rounded to one decimal.

### Eight-page scores

Performance / accessibility, Phase 6 median to Phase 6A median.

| Page | Mobile performance | Desktop performance | Accessibility (both form factors matched) |
|---|---|---|---|
| Homepage | 76 → 96 | 99 → 100 | 91 → 100 |
| About Us | 79 → 84 | 96 → 99 | 96 → 100 |
| Contact | 82 → 96 | 99 → 100 | 97 → 100 |
| Vasectomy | 92 → 93 | 100 → 100 | 97 → 100 |
| Enlarged prostate | 89 → 95 | 100 → 100 | 97 → 97 |
| Prostate cancer | 97 → 98 | 100 → 100 | 96 → 96 |
| UroLift article | 77 → 96 | 97 → 100 | 95 → 98 |
| BPH appointment | 99 → 99 | 100 → 100 | 95 → 99 |
| Average of the eight | 86.4 → 94.6 | 98.9 → 99.9 | 95.5 → 98.8 |

Best Practices stayed 100 on mobile for every page except Contact and Vasectomy, which stayed 96. Desktop Best Practices did not change (homepage 96, several pages 93 or 96). Lighthouse SEO stayed 92 on the homepage and the UroLift article and 100 on the other six, on both form factors, in both phases. That SEO category is not the SE Ranking score.

### Loading metrics

Mobile median LCP, FCP, TTFB, and TBT. Times are milliseconds.

| Page | LCP | FCP | TTFB | TBT |
|---|---|---|---|---|
| Homepage | 7,647 → 2,672 | 1,023 → 980 | 67 → 56 | 12.5 → 87 |
| About Us | 5,747 → 4,624 | 978 → 979 | 49 → 58 | 12.5 → 12 |
| Contact | 4,879 → 2,693 | 1,085 → 1,054 | 53 → 54 | 11 → 18 |
| Vasectomy | 3,357 → 3,286 | 1,074 → 1,066 | 54 → 52 | 11 → 19 |
| Enlarged prostate | 3,754 → 2,743 | 976 → 977 | 55 → 58 | 17 → 100 |
| Prostate cancer | 2,444 → 2,460 | 970 → 995 | 55 → 58 | 13 → 33 |
| UroLift article | 6,141 → 2,703 | 1,080 → 1,050 | 56 → 60 | 55 → 69 |
| BPH appointment | 2,107 → 2,197 | 1,048 → 1,045 | 51 → 57 | 9.5 → 16 |

Desktop LCP improved on every page. Desktop TBT stayed 0. CLS stayed 0 on every page and form factor in both phases.

The mean of the eight mobile TBT medians rose from 17.7 ms to 44.3 ms. That is not dismissed as noise. The increases are repeated across pages, and the enlarged-prostate page moved from 17 ms to 100 ms. The pages still score in the 90s where the image savings were large. The TBT increase is a monitoring item, not a reason to undo the image work.

Local mobile performance dips that had been seen on vasectomy, prostate cancer, and the BPH appointment page did not persist in these production scores (92→93, 97→98, 99→99). Small unfavorable differences remain: prostate-cancer mobile LCP 2,444→2,460 ms, and the BPH appointment mobile LCP 2,107→2,197 ms, plus the TBT increases above.

### Images

Homepage mobile, Image resource type, median of three runs:

| | Phase 6 | Phase 6A |
|---|---:|---:|
| All Image transfers | 3,755,691 bytes | 385,995 bytes |
| Seven announcement slides on `cdn.sanity.io` | 2,621,223 bytes | 154,030 bytes |

The building photographs moved from PNG (`TheUrologyPlaceBuilding.png` about 532 KB and `TheUrologyPlaceBuilding2.png` about 553 KB in the Phase 6 run) to AVIF (about 103 KB and 97 KB in the Phase 6A run). The announcement slides are served as AVIF through Sanity’s `auto=format`.

An earlier direct fetch of about 2.15 MB did not send the same Accept headers Lighthouse uses and did not use Lighthouse’s transfer-size accounting. It is not comparable to the 154,030-byte or 385,995-byte figures. The Lighthouse runs are the ones that show AVIF delivery.

UroLift article, mobile Image transfers: Phase 6 median in the stored summary is 712,257 bytes, dominated by a 695,923-byte PNG. Phase 6A Image-type median is 28,695 bytes. On the inspected Phase 6A run the same Sanity asset transferred 14,450 bytes as AVIF. A Google static map of about 10 KB is still part of the page total.

About Us mobile image transfer stayed about 981 KB. The largest Phase 6A images on that page include the lobby JPEG (346,400 bytes) and two physician portraits (180,250 and 124,265 bytes). That is the remaining image opportunity. It was not part of this phase’s work.

### Accessibility items verified in Phase 6A, not remeasured here

These come from the Phase 6A production checks, not from a new contrast calculation in Phase 7. Lighthouse accessibility scores above were recomputed. A Lighthouse score of 100 does not mean full WCAG conformance.

| Check | Phase 6 | Phase 6A |
|---|---|---|
| Footer text contrast | 4.34:1 | 6.92:1 for the readable footer text |
| Review quotation contrast | 2.76:1 | 6.46:1 |
| Carousel touch targets | 10×10 px | At least 24×24 px |
| Descriptive announcement links | 0 of 7 | 7 of 7 |

## 8. Implementation summary by phase

Commit order on `main`, oldest first. Messages are the repository’s.

| Commit | Message | What it covered |
|---|---|---|
| `d9e32dd` | Update sanity CMS functionality | Baseline code inspected on 26 November |
| `ce4c17b` | docs: establish reproducible SEO audit baseline | Frozen methodology and crawler only |
| `1a26af5` | fix(seo): align sitemap and robots with canonical domain | Finding 04 |
| `a78dfa6` | fix(seo): improve crawlable navigation and appointment accessibility | Finding 08, navigation |
| `a58d230` | fix(a11y): improve keyboard navigation and remove unused TULSA publications | Accessibility and a content removal that was in scope then |
| `5d7f818` | fix(seo): use canonical privacy policy links across contact forms | Finding 15 links |
| `3c8dd52` | feat(seo): implement reusable structured data across public pages | Finding 11, except FAQPage |
| `6713758` | fix(seo): optimize metadata, headings and legacy treatment links | Findings 03, 09, 10 |
| `c772fdd` | fix(build): regenerate Studio route inventory for legacy redirects | Deployment validation, not an SEO behavior change |
| `4a1427e` | optimize image delivery and improve website accessibility | Phase 6A images, contrast, touch targets, link names, Zusduri type fix |
| `d75f3de` | fix(privacy): sync last-updated dates and correct Sanity field structure | Phase 3A |
| `916b5c6` | Update phase6 verify | Audit helper files only. This is the commit production cloned. |

Phase 6 investigated Search Console and performance and did not itself ship the image work. It found a public Google verification DNS record and did not obtain authenticated Search Console access.

Phase 6A shipped the image and accessibility work and the Zusduri TypeScript correction. Its Lighthouse evidence is section 7.

Phase 3A shipped after Phase 6A. It is included here and in the executive summary. Details are in section 9.

## 9. Privacy policy and Sanity CMS

Production document `2f9aa6a9-eb11-4a9e-a2ab-b752b57e8f81`. Snapshots from the migration are in the agent store under `phase3a-privacy-migration/`. They were not modified in this phase.

| Field | Before migration | After migration |
|---|---|---|
| `_rev` | `htrMui7M7v6ADvapqxIR6N` | `Kd0MYU3Ix5LOBl9avv4wMb` |
| `_updatedAt` | `2026-04-12T17:31:02Z` | `2026-11-29T16:11:50Z` |
| `leadImageCaption` | Missing | Sample HIPAA consent form (for reference only) |
| `effectiveDate` | Caption stored as Portable Text | Removed from the published document |
| Body block `3a0376798778` | Last Updated: 23 March 2026 | Removed |
| `policyEffectiveDate` | Missing | Empty |
| `leadImage.asset` | Existing image | Unchanged |

Revision guards were used. The migration note says no draft remained. Phase 7 did not write to Sanity. The rendered page matches that migration: two matching last-updated dates, no March or April date, sample caption still showing, and the same image asset still loading.

Both dates displaying 29 November 2026 means the document was published then. It does not mean a lawyer reviewed the policy on that day.

## 10. Technical and deployment validation

These results are from the earlier phase logs and from the Vercel build log re-read in this phase. The test suite was not rerun in Phase 7.

**Zusduri TypeScript error.** The unsupported `ZusduriBcgPageContent` export was moved out of the Next.js redirect page into a shared component during Phase 6A. Standalone `tsc --noEmit` was reported passing after that move. Phase 7 did not rerun it.

**Phase 3A build.** `/tmp/phase3a-build.txt` shows `npm run build`, including the prebuild route-inventory check, compiling successfully and generating 88 static pages. The same log prints the `@sanity/image-url` default-export deprecation and continues. The recommended future change is the named `createImageUrlBuilder` export. The warning did not fail the build.

**Phase 3A privacy tests.** The Phase 3A session ran `npm run test:privacy-policy-dates` and reported nine passing tests, plus focused ESLint and `tsc`. The raw test log was not retained as its own file. This audit does not restate that as a test run performed today.

**Phase 5 deployment failure.** Vercel deployment `theurologyplace-3fm9louvg` cloned commit `6713758` and failed in the prebuild hook: `Route inventory is stale.` The SEO changes in that commit were not the failing step. Commit `c772fdd` regenerated the inventory, and the following production deployment succeeded. This was a release-check failure, and it is resolved.

**Archive cold-storage test.** `/tmp/phase6a-prod-verify-archive.txt`: 21 tests, 20 pass, 1 fail. The failing subtest is `open lead and follow up split keeps adjacent workflows`, expected 1, received 2. It was documented as pre-existing and outside the remediation scope. The repository test suite is not claimed to pass.

**Studio route inventory.** The Phase 3A prebuild check reported the inventory up to date. Phase 7 did not regenerate it.

## 11. Remaining limitations and recommendations

### Not measured

Actual Google indexing, Google-selected canonicals, sitemap processing, rankings, organic clicks and impressions, average position, click-through rate, search conversions, and real-user Core Web Vitals. Those need Search Console, an analytics source, or field data. Technical indexability does not establish indexing. Search engines can take additional time to recrawl a site that is already technically corrected. Nothing in this report says rankings, traffic, or appointments have increased.

Phase 6 found a public Google verification DNS record. Authenticated Search Console access was unavailable then and was not obtained now. The record does not prove the property is configured, and the lack of login access does not prove it is unconfigured.

No Google Analytics, Google Tag Manager, advertising pixel, or call-tracking script was found in the 79 HTML bodies (`analytics_pages` is empty). reCAPTCHA, if present on a form, is bot protection and is not analytics. Analytics was not installed. Any future tracking on this medical site has to account for patient privacy, what the page discloses, contractual terms, and whether a business associate agreement is required. This audit does not call any implementation HIPAA compliant.

### Follow-ups, in order of practical importance

**Clinic content, no code required**

1. Enter the confirmed legal privacy-policy effective date in Sanity. The development date of the website is not that date.
2. Replace the outdated HIPAA consent image in Sanity. The caption should be updated when the image is no longer a sample.
3. Confirm whether Austin should remain in the men’s services copy. It is still in that copy.
4. Confirm Saturday availability before anyone rewrites directory hours. The website says appointment only.
5. Confirm the surgery and proctoring figures before they are repeated in new marketing.
6. Confirm missing blog authors on the six existing posts.
7. Confirm the TULSA out-of-town link destination.

**Marketing and access**

Search Console access and ongoing index monitoring. Google Business Profile. Directory consistency. Reviews. A publishing schedule. Backlinks. Any future conversion measurement, only after a privacy review. These are not made unnecessary by the technical fixes.

**Technical, not emergencies**

- Decide what to do with the nine unlinked appointment routes. Linking them, leaving them, or consolidating them later are all product decisions. They were not noindexed.
- About Us portraits and the lobby image are the remaining large mobile downloads.
- Mobile TBT rose in the lab on several pages. Watch it if more script is added. Do not treat TBT as INP.
- The archive cold-storage test failure is unrelated and still failing as last recorded.
- The Sanity image-url deprecation is maintenance.
- The frozen crawler still cannot attribute a 404 to a source page. The supplemental script covers that gap and should be kept with the audit files. It is not part of the website.

## 12. Website rebuild assessment

The defects that this audit confirmed were corrected without replacing the site.

Retained:

- All 77 original indexable public pages, still returning 200.
- The existing visual design, including the “Experience Matters” tagline.
- Existing medical content, except the specifically approved link, heading, metadata, and privacy-date corrections.
- The Next.js application, Sanity for the content types that already used it, and Vercel hosting.
- Navigation, appointment forms, and the current content-management workflow.

Treatment pages are still largely code, not a set of Sanity `treatmentPage` documents. The baseline recorded zero published treatment-page documents and called that an optimization opportunity. Phase 7 did not recount those documents. That CMS shape is a future editorial choice. It is not what the confirmed SEO defects required.

SocialSaiya’s crawl was useful. The sitemap host, the homepage’s developer-domain links, thin internal linking, long titles and descriptions, the vague homepage H1, the absence of structured data, the stale blog, and inconsistent listings were legitimate things to raise. Some counts did not match a later crawl of the public HTML, and the two canonical treatment URLs named as broken were already returning 200. The two article links that really were broken were found afterward, not by the original frozen crawl. None of that makes the whole pitch incorrect, and none of it makes ongoing marketing unnecessary.

The verified technical deficiencies did not require a new website.

## 13. Final conclusion

The public site is technically indexable on the same 77 pages, points sitemap and internal links at the canonical host, no longer has the two confirmed broken article links, and exposes clinic, physician, breadcrumb, and article structured data. Mobile laboratory loading on the homepage and the UroLift article improved sharply after image optimization. The privacy policy’s displayed dates now agree, and forms link directly to it.

What remains is a short clinic content list, a marketing and measurement list that needs Search Console and the directories, and a few non-urgent technical choices. Those are follow-ups. They are not a reason to rebuild the site, and they are not evidence that search rankings have already moved.

## 14. Evidence references

| Item | Path |
|---|---|
| Frozen rules and baseline inventories | `docs/audit/2026-11-26-baseline-methodology.md` |
| Frozen crawler, unmodified | `docs/audit/baseline-crawl.py` |
| Crawler blind spots | `docs/audit/2026-11-28-crawler-blind-spots.md` |
| Final crawl summary | `docs/audit/evidence/2026-11-29-frozen-crawl-summary.json` |
| Supplemental link results | `docs/audit/evidence/2026-11-29-supplemental-links.json` |
| Supplemental link script | `docs/audit/supplemental-internal-links.py` |
| Recomputed Lighthouse medians | `docs/audit/evidence/2026-11-29-lighthouse-medians.json` |
| Deployment verification | `docs/audit/evidence/2026-11-29-deployment-verification.json` |
| SocialSaiya deck | `Documents/The Urology Place/The Urology Place x SocialSaiya Pitch Deck.pdf` |
| Phase 6 raw Lighthouse | `/tmp/phase6/lh/` (48 files, about 39 MB). Not copied into the repo. |
| Phase 6A raw Lighthouse | `/tmp/phase6a-prod-verify/lh/` (48 files, about 38 MB). Not copied into the repo. |
| Phase 3A build log | `/tmp/phase3a-build.txt` |
| Archive test log | `/tmp/phase6a-prod-verify-archive.txt` |
| Privacy migration snapshots | Agent store `phase3a-privacy-migration/` for the Phase 3A session |

`/tmp` may be cleared. The JSON files under `docs/audit/evidence/` are the copies intended to outlive it. The full Lighthouse traces were left in `/tmp` because each set is about 40 MB and the medians plus the deployment IDs reproduce the reported scores.
