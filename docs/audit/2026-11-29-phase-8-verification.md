# Phase 8 verification — outstanding SEO findings

**Date:** 29 November 2026  
**Site:** https://theurologyplace.com  
**Scope:** Recommendations and local code only, except where a production page or a public directory was read. Nothing in this phase was committed, pushed, or deployed.

The 26 November methodology, the frozen crawler, and the 29 November Phase 7 reports were not changed. Google Search Console was not opened.

65 characters is this audit’s title warning threshold. It is not an official Google title-length requirement. `FAQPage` markup added below is semantic structured data. Google discontinued FAQ rich results on 7 May 2026 and removed that documentation on 15 June 2026. This work does not restore FAQ rich results and does not claim a ranking change.

Local results below come from the working tree and from `next start` on 127.0.0.1:3018. They are not live.

## A. Finding status

| Finding | Phase 7 status | Phase 8 action | Current verified status | Remaining action |
|---|---|---|---|---|
| #06 Business listings | External | Public directory investigation | External. Several public listings disagree with the website on suite, hours, or phone. | Clinic or marketing, with account access. Confirm Saturday before any listing is edited. |
| #07 Blog content | External | Inventory and topic proposal | External. Six published articles. Newest publication date is still 14 November 2019. Five have no author. | Clinic content program. Do not treat topic ideas as a fix. |
| #08 Internal linking | Partially resolved | Appointment-route investigation only | Still 9 unlinked indexable appointment URLs. No code change. | Approve a solution before any redirect, link, or noindex. |
| #09 Metadata | Optimization opportunity | Three titles shortened locally | Local: 0 titles over 65, 0 missing, 0 indexable duplicates. Not live. | Deploy after review. |
| #11 Structured data | Partially resolved | FAQPage added where a real FAQ exists | Local: 12 pages carry FAQPage synced to the visible accordion. Not live. Not a rich-result claim. | Deploy after review. |
| #13 Business information | External | Listing comparison against the website NAP | External. Website NAP is unchanged. Directory conflicts are listed in section F. | Same account work as #06, after Saturday is confirmed. |
| #14 Yelp | Unable to verify on 26 and 29 November | User’s 29 November manual check recorded | Manually verified on 29 November 2026. Reputation management, not a website defect. The rating has not been corrected. | Review responses and new reviews. Historical “unable to verify” labels stay on the earlier dates. |
| #15 Privacy policy | Partially resolved | Production document and page read. No Sanity write. | Effective date and image are in place. The caption still says “sample,” so the frozen pass rule is not met. | Caption decision in section E. This is not a legal or HIPAA certification. |

## B. Appointment route recommendations

All nine pages return 200, are self-canonical, are in the 77-URL sitemap, and are absent from `robots.txt` noindex rules. Each one renders `ContactFormTemplate` in page mode: its own H1, `Contact Us For {pageName}`, then the same fields posted to `/api/contact`. The parent treatment page already embeds that form. The dedicated page does not add a field, a validation rule, or a different recipient.

What does differ is hidden attribution: `sourcePath`, and on three routes the `category` string. `pageName` selects the default appointment reason. Visitors can change it. No published Sanity `treatmentPage` documents exist, and a dataset search did not find these paths in CMS body text. Code references are the route files, the generated route inventory, and one breadcrumb test.

External campaign use cannot be verified from here. There is no access to Google Ads, Meta, email tools, print, or QR destinations, and past CRM rows were not read. Those accounts have to be checked before any URL is redirected.

A visible “schedule on a separate page” link would sit next to a form that is already on the treatment page. That link would be redundant, so Option A is not recommended. Removing a URL from the sitemap alone would leave it indexable. Option C, if a URL is actually used by a campaign, means keep the page, mark it `noindex`, and leave its own canonical. Option B, if no campaign uses it, is a permanent redirect to the treatment page’s appointment anchor, with the query string kept, and the URL removed from the sitemap so the sitemap does not start redirecting again.

A future crawl after Option B would count 68 indexable pages rather than 77. The November 26 and November 29 inventories stay historical. New submissions would store the parent `sourcePath`. Older submissions would keep the dedicated path already saved.

| Dedicated URL | Treatment URL | Form differences | Recommendation | Reasoning | Visual impact | SEO impact | Dependencies that cannot be verified | Approval |
|---|---|---|---|---|---|---|---|---|
| `/men/enlarged-prostate/contact-us` | `/men/enlarged-prostate#men-enlarged-prostate-contact` | Same page name and reason (Enlarged Prostate). Dedicated category is `Men > Enlarged Prostate`; embedded category is `Men`. Different `sourcePath`. | Option B | The form is already on the treatment page. | None on the treatment page. The dedicated URL would land on that form. | Removes one unlinked indexable URL. | Ads, email, print, CRM history. | Yes |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | `/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact` | Same page name, service, category, and reason (PAE). Different `sourcePath`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/male-sexual-dysfunction/contact-us` | `/men/male-sexual-dysfunction#contact-male-sexual-dysfunction` | Same page name and reason (Erectile Dysfunction Treatment). Dedicated category is `Men > Male Sexual Dysfunction`; embedded category is `Men`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | `/men/male-sexual-dysfunction/gainswave#contact-gainswave` | Same page name, service, category, and reason (GAINSWave). Different `sourcePath`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | `/men/male-sexual-dysfunction/peyronies#contact-peyronies` | Same page name, service (`Peyronies Disease`), category, and reason. Different `sourcePath`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | `/men/male-sexual-dysfunction/varicocele#men-varicocele-contact` | Same page name, service, category, and reason (Varicocele). Different `sourcePath`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/prostate-cancer/contact-us` | `/men/prostate-cancer#men-prostate-cancer-contact` | Same page name and reason (Prostate Cancer). Dedicated category is `Men > Prostate Cancer`; embedded category is `Men`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | `/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact` | Dedicated page name is `Prostate Biopsies`. The current treatment form uses `PSA / Transperineal Prostate Biopsy`. Both default to Prostate Cancer. There is no treatment page at `/prostate-biopsies`. `/prostate-biopsy` and `/transperineal-prostate-biopsy` already redirect to the canonical treatment URL. | Option B, to the canonical treatment anchor | The dedicated URL’s parent path is not the page patients see. | The dedicated URL would open the current biopsy page at the form. The default label in the form would change to the treatment page’s label. | Same indexability effect. Attribution label changes. | Same as above, plus anyone who bookmarked `/prostate-biopsies/contact-us`. | Yes |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | `/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact` | Same page name, service, category, and reason (Prostate Cancer). Different `sourcePath`. | Option B | Same form. | Same as above. | Same as above. | Same as above. | Yes |

`/men/prostate-cancer/tulsa-for-prostate/contact-us` is already linked from the TULSA page and is not one of the nine.

## C. Metadata results

Lengths use the frozen rule: Python `len()` after whitespace collapse, on the HTML-decoded document title. The suffix ` | The Urology Place` is 20 characters. Open Graph and Twitter titles use the same rendered string. The visible H1 was not changed. Descriptions were not changed.

| Page | Previous rendered title | Len | Revised rendered title | Len |
|---|---|---:|---|---:|
| `/men/male-sexual-dysfunction/gainswave` | GAINSWave for Erectile Dysfunction in San Antonio \| The Urology Place | 69 | GAINSWave: Erectile Dysfunction, San Antonio \| The Urology Place | 64 |
| `/men/bladder-cancer/zusduri-bcg-en-block` | Zusduri & BCG for Bladder Cancer in San Antonio \| The Urology Place | 67 | Zusduri & BCG for Bladder Cancer, San Antonio \| The Urology Place | 65 |
| `/men/enlarged-prostate/contact-us` | Schedule Enlarged Prostate Care in San Antonio \| The Urology Place | 66 | Enlarged Prostate Appointment in San Antonio \| The Urology Place | 64 |

The redirect-only route `/men/bladder-cancer/zusduri-bcg` uses the same revised title. It redirects, so it is not a second indexable title. The pre-existing pair of transperineal biopsy titles is the same situation: one URL redirects. Local HTML-decoded titles on the three live targets are 64, 65, and 64. A raw view of the Zusduri `<title>` shows `&amp;`; the frozen parser decodes that to `&` before counting.

`MedicalWebPage.name` continues to use the unbranded title string, which is how every other page already works. The branded string is the document title and the social title.

## D. Structured data results

Google’s changelog, read 29 November 2026: on 8 May 2026 Google deprecated FAQ rich results because they would no longer appear starting 7 May 2026. On 15 June 2026 Google removed that documentation. Schema.org still defines `FAQPage` as a web page presenting one or more frequently asked questions (`https://schema.org/FAQPage`). The markup is one entity with `@type` `["MedicalWebPage", "FAQPage"]` and `mainEntity` questions. Clinic, physician, breadcrumb, website, and article nodes are unchanged. There is still one `application/ld+json` page graph, not a second page entity.

Questions and answers are the accordion items. The JSON-LD text is derived from those same nodes, including Sanity portable text on CMS treatment pages. No published treatment pages exist today, so that path is ready and unused. Answers that are collapsed in the accordion are still in the page HTML and open when the question is clicked.

Schema.org’s validator returned 0 errors and 0 warnings for the GAINSWave graph. That is a vocabulary check, not a Google rich-result test.

| Page | Questions | Status |
|---|---:|---|
| `/men/adult-circumcision` | 10 | Local FAQPage, synced to the accordion |
| `/men/enlarged-prostate` | 3 | Local FAQPage |
| `/men/enlarged-prostate/laser-treatment` | 7 | Local FAQPage. The heading is on the page; the accordion is the Q&A. |
| `/men/enlarged-prostate/rezum` | 9 | Local FAQPage |
| `/men/low-testosterone` | 8 | Local FAQPage. This page reuses the hormone-pellet accordion, including “Do you do pellets for women?” |
| `/men/male-sexual-dysfunction/gainswave` | 10 | Local FAQPage. Checked in the browser. H1 remains “GAINSWave.” |
| `/men/prostate-cancer/robotic-prostatectomy` | 8 | Local FAQPage |
| `/men/prostate-cancer/tulsa-for-prostate` | 8 | Local FAQPage |
| `/men/vasectomy` | 9 | Local FAQPage |
| `/women/bulkamid-for-stress-incontinence` | 4 | Local FAQPage |
| `/women/emsella-for-incontinence` | 6 | Local FAQPage |
| `/women/hormone-replacement-therapy` | 8 | Local FAQPage. Same source as the low-testosterone accordion. |

FAQPage was not added for pages whose question-style headings are the article itself: kidney stones, Peyronie’s disease, male sexual dysfunction, PAE, varicocele, Vanquish, iTind, nuclear medicine, prostate biopsy, and Zusduri. UroLift has three question-and-answer pairs beside the diagrams. They were left as article copy so the page would not carry a second version of that text.

## E. Privacy policy results

Production document `2f9aa6a9-eb11-4a9e-a2ab-b752b57e8f81`, published revision `21NFXWn635ZmBptCeh3rS8`. No draft. No Sanity write was made. This is a technical check, not a legal review and not a HIPAA compliance determination.

| Check | Result |
|---|---|
| `policyEffectiveDate` | `2026-03-10` |
| Banner effective date | 10 March 2026 |
| Both last-updated locations | 29 November 2026 |
| Source of both last-updated lines | Published `_updatedAt` `2026-11-29T18:26:29Z`, America/Chicago |
| 23 March 2026 and 12 April 2026 | Absent |
| Legacy `effectiveDate` field | Not present |
| Previous image | `79e3abf56acd4c982dbb4c1969bf60645ee874cc` — gone |
| Current image | `image-44355d12e490cd73fb168a2d30eb83727550bb44-1171x1343-png`. It loaded. |
| Caption | `Sample HIPAA consent form (for reference only)` |
| Caption field | `leadImageCaption`, still separate from the date |
| Alt text | `HIPPA Consent Form` |
| Canonical | `https://theurologyplace.com/patient-resources/privacy-policy-hipaa` |
| Sitemap | Present. 77 locations. No `www` locations. |
| Contact-form privacy href | `/patient-resources/privacy-policy-hipaa` only |
| `/privacy-policy` | 307, then the canonical page |

The image is a blank electronic consent screen. The heading on the form is spelled “HIPPA Consent.” It shows communication preferences, an empty signature area, and a submit button. No patient name, date of birth, signature, phone number, or other patient identifier was visible. “Sample” and “for reference only” still describe a blank form fairly. They also fail the frozen rule, which requires a caption that does not say “sample.” The finding is not fully satisfactory until that caption changes.

Recommended content edit, for approval, in `leadImageCaption` only:

`HIPAA consent form for text-message preferences`

Do not change `policyEffectiveDate`. The body still contains a separate sentence, `Effective Date:This Privacy Policy has been in place...`, with no calendar date and no space after the colon. The banner already shows 10 March 2026. If that body sentence should go, it is a portable-text edit in the policy body, not a code change. The form’s own “HIPPA” spelling is in the image file; changing the alt text would not correct the picture.

Unrelated policy sections were still present: information collected, how it is used, SMS terms, sharing, security, and rights. Desktop production HTML had no evidence of a broken image. A full mobile layout pass of this production page was not repeated in the browser in this phase; the image request itself succeeded and the prior phase had already checked 390×844 before this image swap. The new asset is a portrait PNG (`1171×1343`) served through the same responsive image component.

## F. Directory verification results

Comparison reference is the website, not an independent chart audit: The Urology Place, 9618 Huebner Road, Suite 120, San Antonio, TX 78240, (210) 617-3670, https://theurologyplace.com, Saturday appointment only, Sunday closed, Monday–Friday 8:00 am–5:00 pm.

Checked 29 November 2026 from public pages. Claim status is recorded only when the page said it. Hours that say “Closed” on Saturday conflict with “Appointment Only”; that conflict needs confirmation before anyone edits a listing. Physician profiles were not merged into the practice profile.

| Platform | URL | What was public | Discrepancy vs the website | Recommended action | Access needed |
|---|---|---|---|---|---|
| Yelp | https://www.yelp.com/biz/the-urology-place-san-antonio | User verified 29 November: The Urology Place, 2.9 from 32 reviews, claimed, website, (210) 617-3670, 9618 Huebner Rd, Ste 120, San Antonio, TX 78240. Apple Maps also displayed Yelp 2.9 (32). | None found on name, address, suite, phone, or website. The rating is low. | Reputation management. The earlier “unable to verify” labels stay on 26 and 29 November measurement dates. | Yelp account to respond. The screenshot referenced in the request was not in the repository, so it was not archived. |
| Birdeye | https://reviews.birdeye.com/the-urology-place-176930042813116 | The Urology Place. 4.6 from 526 reviews. Page says the profile has not been claimed. Address without a suite. Monday closed, Tuesday–Friday and Saturday 8:00 a.m.–5:00 p.m., Sunday closed. Website value is a malformed Google redirect URL. Phone number was not shown as digits. | Suite missing. Monday closed. Saturday shown as open 8–5. Website URL is not the canonical site. A second Birdeye profile was not found; SocialSaiya’s “two profiles” claim was not re-proven. | Claim only if this is the practice’s profile. Then correct suite, hours, and website after Saturday is confirmed. | Birdeye account. |
| WebMD, Dr. Kella | https://doctor.webmd.com/doctor/naveen-kella-8b106e11-7f96-450b-a895-5d26b86dc13f-overview | Physician profile. The Urology Place, 9618 Huebner Rd Ste 120, San Antonio, TX 78240. Weekdays 8:00 am–5:00 pm. Saturday and Sunday closed. 4.5 from 42 ratings. Page shows “Is this you?” | Saturday closed vs appointment only. Clinic phone was not printed on the Huebner block. Hospital locations are separate and use hospital numbers. | Physician profile. Confirm Saturday before requesting an hours change. “Is this you?” is a claim prompt, not proof of claim status. | WebMD provider account. |
| WebMD practice | https://doctor.webmd.com/practice/the-urology-place-cbb21ed7-be2a-e211-a42c-001f29e3eb44 | “The Urology Place,” 1010 NW Loop 410 Ste 100a, San Antonio, TX 78213, (210) 308-2911. Listed physicians are not the current site’s urology roster. | Old Loop 410 address and a different phone. This matches the kind of mismatch SocialSaiya described. It may be a former location or a different practice that used the name. | Do not edit or merge until Dr. Kella confirms this listing is theirs. | WebMD, only if it is the practice’s listing. |
| Vitals practice | https://www.vitals.com/practice/the-urology-place-cbb21ed7-be2a-e211-a42c-001f29e3eb44 | Same Loop 410 address and (210) 308-2911. Same non-urology roster. | Same as the WebMD practice listing. | Same confirmation before any edit. | Vitals account if it is theirs. |
| Vitals, Dr. Kella | https://www.vitals.com/doctors/naveen-kella-n0tz69 | 9618 Huebner Rd Ste 120. Weekdays 8–5. Saturday and Sunday closed. 4.1 from 49 ratings. | Saturday closed vs appointment only. | Confirm Saturday. Keep this separate from the Loop 410 practice page. | Vitals provider account. |
| MapQuest practice | https://www.mapquest.com/us/texas/the-urology-place-371074663 | The Urology Place, 9618 Huebner Rd, Ste 120, San Antonio, TX 78240. Sunday closed. An 8 am–5 pm range was visible; the weekday labels were incomplete. A “(32)” figure was visible and was not a clearly labeled star rating. Phone and claim status were not displayed. | Suite matches. Phone, full hours, and claim status were not verifiable on the fetched page. | Open the listing and record phone, full hours, and claim status. Do not assume it is unclaimed. | MapQuest account only if a correction is confirmed. |
| MapQuest, Dr. Hlavinka | https://www.mapquest.com/us/texas/timothy-c-hlavinka-md-the-urology-place-529756718 | “Timothy C Hlavinka, MD - The Urology Place,” 9618 Huebner Rd, #120, San Antonio, TX 78240-1775. Phone, hours, rating, and claim status were not on the fetched text. | Physician-named listing at the same suite. Not merged with the practice listing. | Leave it as a physician listing unless the clinic wants it updated separately. | MapQuest, if they manage that profile. |
| Healthgrades group | https://www.healthgrades.com/group-directory/tx-texas/san-antonio/the-urology-place-u39j63g | 9618 Huebner Rd Ste 120. Monday–Friday 8:00 am–5:00 pm. “Open 5 days per week.” Providers include Dr. Kella, Dr. Hlavinka, and Hansol Haldeman, PA. | Saturday is not listed. Phone and claim status were not in the extracted text. | Confirm Saturday and whether the weekend should be stated as appointment only. | Healthgrades account. |
| Healthgrades, Dr. Kella | https://www.healthgrades.com/physician/dr-naveen-kella-ydbm6 | Physician profile at 9618 Huebner Rd Ste 120. 3.9 from 50 reviews. Monday hours 8:00 am–5:00 pm were visible; the rest of the week was truncated in the extract. | Physician profile, separate from the group. Full Saturday line was not read. | Read the hours block while signed out, then decide. | Healthgrades provider account. |
| Apple Maps | https://maps.apple.com/place?place-id=I3F7AE7EE77438FBC | The Urology Place. Phone +1 (210) 617-3670. Website theurologyplace.com. Address 9618 Huebner Rd, San Antonio, TX 78240, without suite. Sunday closed. Yelp 2.9 (32) shown on the card. Claim status not displayed. | Suite missing. Full weekday and Saturday hours were not in the extract. | Add Suite 120 after confirming the listing. Confirm Saturday. | Apple Business Connect. |
| Zocdoc | No public URL found | A web search for the practice and Dr. Kella on zocdoc.com returned no listing. | Not established. Absence from one search is not proof there is no profile. | Search Zocdoc directly and record the URL if one exists. | Zocdoc account only if a profile exists. |
| RealSelf | No public URL found | Search results for Dr. Kella were other San Antonio surgeons, not this practice. | Not established. | Search RealSelf directly before treating SocialSaiya’s mention as a current listing. | RealSelf account only if a profile exists. |
| Google Business Profile | Not opened | No authenticated Business Profile session. A public maps card with hours was not retrieved as its own page. | Not re-measured. | Open the profile the practice controls. Compare suite and Saturday. Do not treat a third-party index as Google. | Google account that owns the profile. |
| Bing Places | Not opened | No public Bing listing page was retrieved. | Not re-measured. | Search Bing Maps for the Huebner address and record the URL. | Bing Places account if a correction is needed. |

Priority: confirm Saturday; confirm whether the Loop 410 / (210) 308-2911 WebMD and Vitals practice is this clinic; then Birdeye (explicitly unclaimed, missing suite, wrong Monday, Saturday shown as fully open, bad website URL); then Apple suite; then the physician-hour conflicts. Do not create accounts or submit ownership requests from this project.

## G. Blog content results

Published Sanity posts, perspective `published`, 29 November 2026. All six were indexable on the 29 November crawl. Publishing still works as a CMS feature: posts have `publishedAt`, an `author` reference, and the site renders them. No new post was created. Publication dates were not changed.

| Title | URL | Published | Last Sanity update | Author |
|---|---|---|---|---|
| Testosterone Replacement Shown to Benefit Young Male Cancer Survivors | `/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors` | 14 November 2019 | 29 November 2026 | Missing |
| Movember is Not Only About Cancer | `/patient-resources/blog/movember-is-not-only-about-cancer` | 13 November 2019 | 26 March 2026 | Missing |
| UroLift Myths and Misconceptions | `/patient-resources/blog/urolift-myths-and-misconceptions` | 23 October 2019 | 29 November 2026 | Missing |
| Meet Your Provider Chris Garcia, FNP | `/patient-resources/blog/meet-your-provider-chris-garcia-fnp` | 23 October 2019 | 26 March 2026 | Missing |
| Meet Your Provider Sho Grant, PA | `/patient-resources/blog/meet-your-provider-sho-grant-pa` | 23 October 2019 | 26 March 2026 | Missing |
| How to Pick an Expert Prostate Cancer Surgeon | `/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon` | 23 October 2019 | 26 March 2026 | Dr. Naveen Kella |

The author field already exists on the post type. Two author records exist. The clinic should choose the correct clinician in Studio. This report does not assign authors. The November 2026 `_updatedAt` values on two posts are modification times, not new publication dates.

The articles are old enough that a clinician should reread them before they are used as current patient education, especially the provider profiles and the testosterone and UroLift pieces.

Suggested topics, not written and not published. Each one needs medical review before it is drafted.

| Proposed title | Service | Audience | Search intent | Internal links | Review |
|---|---|---|---|---|---|
| What to expect at a prostate biopsy appointment | Transperineal biopsy | Men considering a biopsy | Preparation and procedure questions | Biopsy page, prostate cancer page | Required |
| Questions to ask before robotic prostate surgery | Robotic prostatectomy | Men with a new prostate-cancer diagnosis | Decision and second-opinion intent | Robotic page, prostate cancer page | Required |
| How enlarged prostate treatments differ | BPH hub | Men comparing UroLift, Rezūm, laser, iTind, and PAE | Comparison intent | Those treatment pages | Required |
| When shockwave therapy is discussed for erectile dysfunction | GAINSWave | Men asking about non-pill options | Treatment overview | GAINSWave page, sexual health page | Required |
| Pelvic-floor treatment options for leakage | Emsella and Bulkamid | Women with stress or urgency leakage | Treatment comparison | Both women’s pages | Required |
| Preparing for a no-scalpel vasectomy | Vasectomy | Men scheduling a vasectomy | Pre-procedure intent | Vasectomy page | Required |

Proposing topics does not resolve finding #07.

## H. Technical validation

Local implementation only. Production was read for the privacy policy, sitemap, contact-form privacy link, and `/privacy-policy`. The frozen crawler was not run and was not modified.

Files changed for titles and FAQPage:

- `app/lib/structured-data/faq.ts` and `graph.ts` and `index.ts`
- `app/lib/faq/` accordion sources, and the 11 accordion components that now render those sources
- `app/components/treatment-page/treatment-page-view.tsx` so a future Sanity FAQ uses the same text
- The 12 FAQ page files, plus the three title targets and the Zusduri redirect title
- `scripts/structured-data.test.ts` and `scripts/treatment-page-template.test.tsx`

Tests:

- `npm run test:structured-data` — 11 passed
- `npm run test:treatment-template` — 13 passed
- `npm run test:privacy-policy-dates` — 9 passed
- Focused ESLint on the edited files — passed, no findings
- `npx tsc --noEmit` — passed
- `npm run build` — prebuild reported the route inventory up to date, then Next.js compiled and generated 88 static pages. The existing `@sanity/image-url` default-export warning printed and did not fail the build.

Local server checks on 127.0.0.1:3018:

- All 9 appointment routes returned 200 with no `noindex`.
- The 12 FAQ pages had one H1 and one FAQPage in the page graph. UroLift and kidney stones did not.
- Parsed titles were 64, 65, and 64. Open Graph and Twitter matched the GAINSWave document title.
- The first GAINSWave answer in JSON-LD matched the visible answer.
- `/urolift` and `/low-testosterone` returned 308 to the canonical treatment pages.
- `/privacy-policy` returned 307 to the canonical policy.
- `/studio` is `noindex, nofollow`. `/circumcision-photos` is `noindex, nofollow`.
- Browser: GAINSWave H1 unchanged, navigation present, FAQ accordion opened a second question, appointment reason defaulted to GAINSWave, privacy link pointed at the canonical policy. The form was not submitted.

The archive cold-storage failure recorded in Phase 7 was not rerun. It remains a pre-existing, unrelated failure as last documented. Lighthouse was not repeated. No material image or script change was made.

## I. Remaining responsibilities

**You can do in Sanity now, without a deploy**

- Replace `leadImageCaption` if you accept the recommended wording. Leave `policyEffectiveDate` as 2026-03-10.
- Optionally remove the body sentence that still begins `Effective Date:This Privacy Policy...`
- Assign authors on the five posts that have none, using a real author record.
- Reread the six posts before they are treated as current education.

**Needs your approval before any code change**

- The nine appointment URLs. Preferred path is Option B after you confirm no campaign uses them. If one is in use, that one stays as Option C.
- TULSA “Learn More Here.” It is a non-link span in `app/components/tulsa-for-prostate-page-content.tsx`. The vasectomy, robotic, iTind, and circumcision pages link to `/patient-resources/out-of-town-patients`. The smallest change, after you confirm that destination, is to make the TULSA control the same link.
- Austin mentions, if you want them removed. They are hardcoded, not Sanity fields, on the men’s hub, men’s wellness, male sexual dysfunction, the GAINSWave description, and the GAINSWave FAQ (3810 Medical Parkway, Suite 219).
- Surgery and proctoring figures, if you want them revised. They are hardcoded on the vasectomy page (“over 3,000” robotic surgeries, “more than 100” physicians proctored, “over 3,200” vasectomies) and on the robotic page (trained over 100 surgeons; transfusion, next-day discharge, and continence figures). The public About Us page also presented the 3,000 and proctoring claims. They were not assumed to be false.

**Needs a person with the listing accounts**

- Saturday: the website says appointment only. Several directories say closed or show Saturday as a full 8–5 day. Confirm the fact, then edit listings. Do not change the website until you confirm it.
- Birdeye, Apple suite, and the Loop 410 WebMD/Vitals practice, in that order, after the Saturday and ownership questions.
- Yelp responses. The 2.9 from 32 reviews is verified and is not fixed.
- New articles, after medical review. Topic ideas are not a completed fix.

**Deferred until you ask**

- Google Search Console: no property, DNS, sitemap submission, indexing request, analytics, or tag was touched. The Phase 7 limitation stands.

**Developer follow-up after approval**

- Deploy the title and FAQPage changes. They are local only.
- If Option B is approved, add the redirects, keep query strings, regenerate the route inventory, and keep those URLs out of the sitemap.
- If the TULSA destination is confirmed, replace the span with the existing out-of-town link.
