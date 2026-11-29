# Phase 8C production verification

**Date:** 29 November 2026, Central Time  
**Site:** https://theurologyplace.com  
**Scope:** Deploy the approved Phase 8, Phase 8A, and Phase 8B corrections, then measure the live site. Google Search Console was not opened. No patient inquiry was submitted. No Sanity document was written. The November 26 methodology, the frozen crawler, and the earlier November 29 reports were not rewritten.

`FAQPage` markup is semantic structured data. This report does not claim FAQ rich results or a ranking change. Sixty-five characters remains this audit’s title warning threshold. It is not an official Google title-length requirement.

## 1. Deployment identity

| Item | Value |
|---|---|
| Production repository | `theurologyplace/theurologyplace-website` (`org` remote) |
| Production branch | `main` |
| Git commit | `44adcad349a1b82666e9a509f6026482d945753f` |
| Commit message | `fix(seo): resolve remaining technical findings and consolidate appointment routes` |
| Vercel project | `ecaldes-projects/theurologyplace` |
| Deployment ID | `dpl_BHJkpUw7J971UmvJgncv7EQt8cC2` |
| Deployment URL | https://theurologyplace-8w197a5d0-ecaldes-projects.vercel.app |
| Created | 29 November 2026, 14:25:21 Central |
| Status | Ready, production |
| Aliases | `https://theurologyplace.com`, `https://www.theurologyplace.com`, `https://theurologyplace.vercel.app` |

The live homepage HTML embeds `dpl_BHJkpUw7J971UmvJgncv7EQt8cC2`.

### Deployment-to-commit mapping

The Vercel build log for this deployment contains:

`Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: 44adcad)`

The same log then reports `Route inventory is up to date.`, `Compiled successfully`, `Generating static pages using 3 workers (79/79)`, and `Build Completed`. The previous production build generated 88 static pages. Nine appointment page implementations were removed, and 79 is the matching static-page count. The existing `@sanity/image-url` default-export deprecation warning printed and did not fail the build.

### Pre-deployment rollback reference

Recorded before the push, while `https://theurologyplace.com` still served it:

| Item | Value |
|---|---|
| Deployment ID | `dpl_HVhh7vn5aysvoJ9snTDH81ABBiZz` |
| Deployment URL | https://theurologyplace-knlopljom-ecaldes-projects.vercel.app |
| Git commit | `916b5c6d7aa79f464cd603d4e93b9bc07fccda3c` |
| Build-log mapping | `Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: 916b5c6)` |
| Created | 29 November 2026, 10:22:53 Central |
| Status at that time | Ready, aliased to the public domain |

No rollback was required. Appointment pages and the public homepage stayed available after the new alias.

The personal fork remote `origin` (`ecalde/the-urology-place-webpage`) was not pushed. Vercel production is connected only to `theurologyplace/theurologyplace-website`. Pushing the fork was not required for this deployment.

## 2. Pre-deployment review

The working tree on `main` at `916b5c6` contained the approved Phase 8, Phase 8A, and Phase 8B edits and no unrelated application changes. The commit includes:

- Shortened metadata for GAINSWave and Zusduri & BCG. The former enlarged-prostate appointment title left with that page.
- `FAQPage` structured data on the 16 applicable pages, with question text taken from the accordions already on those pages.
- Privacy-policy effective-date rendering from the dedicated Sanity field, in both date locations.
- Deletion of the nine redundant appointment `page.tsx` files.
- Nine `permanent: true` redirects in `next.config.ts`.
- The TULSA “Learn More Here” control as a real link to `/patient-resources/out-of-town-patients`.
- Updated structured-data, treatment-template, privacy-date, and appointment-consolidation tests.
- The regenerated Studio route inventory: nine page templates removed and nine permanent redirects added.

Historical Phase 7 audit documents and their evidence were included because they are non-sensitive audit documentation and the Phase 8 reports refer to them. No credentials, environment files, patient records, or temporary build output were committed.

Implementation files were last modified before `docs/audit/2026-11-29-phase-8b-technical-verification.md` (14:14 Central). The Phase 8B validation therefore still applied to the tree that was committed. Those checks were not rerun locally. They remain: 93 focused assertions passed, zero focused failures, focused ESLint passed, standalone TypeScript passed after the production build refreshed `.next/types`, `npm run build` passed with the route-inventory prebuild, and the Studio inventory was current.

The archive cold-storage test was not run. It remains a known unrelated failure. This report does not say the entire repository test suite passes. The Sanity image-url deprecation warning remains an unrelated warning.

## 3. Implementation that went live

Nine dedicated appointment implementations were removed. Their URLs now redirect permanently to the appointment section already on the treatment page. The TULSA appointment page was kept. Treatment pages, medical copy, and the contact submission contract were not redesigned.

A new inquiry from one of the nine historical URLs records the treatment page’s `source_path`. Eight of the nine keep the same `page_name` and default appointment reason. The biopsy route records `page_name` `PSA / Transperineal Prostate Biopsy` and `source_path` `/men/prostate-cancer/psa-transperineal-prostate-biopsy`. The default reason remains Prostate Cancer. Hidden `category` and `serviceName` still follow the treatment form. Phase 8A established that those two fields are posted and then dropped from the staff email and the signed CRM payload.

External advertising, email, print, QR codes, and existing CRM filters were not inspected.

## 4. Nine appointment redirects

Each source was requested on `https://theurologyplace.com` with `ref=phase8c&utm_source=phase8c&utm_medium=audit&utm_campaign=consolidation`, without following redirects automatically. Every first response was HTTP 308. The Location header placed the query string before the fragment. The next hop, without the fragment, was HTTP 200. There was no second redirect and no loop. `ref`, `utm_source`, `utm_medium`, and `utm_campaign` were preserved. Each destination anchor occurred once, the section uses `scroll-mt-28`, and the form labels were present.

Browser checks used the production domain. Desktop width was 1312px. Mobile emulation was 390×844. Forms were not submitted. On every landing the appointment heading was below the sticky header, the form controls were enabled, and the selected reason matched the treatment page.

| Source | First | Location fragment | Final | Desktop | Mobile | Default reason |
|---|---:|---|---:|---|---|---|
| `/men/enlarged-prostate/contact-us` | 308 | `#contact-enlarged-prostate` | 200 | Header bottom 65px, heading top 193px | Header 61px, heading 177px | Enlarged Prostate |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | 308 | `#men-pae-contact` | 200 | 65 / 193 | 61 / 177 | Prostatic Artery Embolization (PAE) |
| `/men/male-sexual-dysfunction/contact-us` | 308 | `#contact-male-sexual-dysfunction` | 200 | 65 / 193 | 61 / 177 | Erectile Dysfunction Treatment |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | 308 | `#contact-gainswave` | 200 | 65 / 193 | 61 / 177 | GAINSWave |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | 308 | `#contact-peyronies` | 200 | 65 / 193 | 61 / 177 | Peyronie's Disease |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | 308 | `#men-varicocele-contact` | 200 | 65 / 193 | 61 / 177 | Varicocele |
| `/men/prostate-cancer/contact-us` | 308 | `#men-prostate-cancer-contact` | 200 | 65 / 193 | 61 / 177 | Prostate Cancer |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | 308 | `#men-prostate-biopsy-contact` | 200 | 65 / 193, canonical biopsy page | 61 / 177 | Prostate Cancer |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | 308 | `#men-robotic-prostatectomy-contact` | 200 | 65 / 193 | 61 / 177 | Prostate Cancer |

The heading was not under the header at either width. Horizontal overflow was not present at 390px. Each destination exposed 12 enabled non-hidden form controls. The biopsy heading reads “Contact Us For PSA / Transperineal Prostate Biopsy.”

`/men/prostate-cancer/tulsa-for-prostate/contact-us` still returns HTTP 200, is self-canonical, and is in the sitemap. In the browser it rendered “Contact Us For TULSA for Prostate” with appointment reason Prostate Cancer. The TULSA treatment page links “Make Appointment” to that URL. “Learn More Here” is an anchor to `/patient-resources/out-of-town-patients`, with no `aria-hidden`. It accepted keyboard focus and activated with Enter to the out-of-town page.

## 5. Frozen production benchmark

The unchanged `docs/audit/baseline-crawl.py` was run against `https://theurologyplace.com`. Its seed list, thresholds, and scoring were not edited. Raw output was copied to a new file. The 29 November Phase 7 summary was not overwritten.

| Frozen measurement | Result |
|---|---:|
| Sitemap locations | 68 |
| Sitemap locations on the apex host | 68 |
| Sitemap `www` locations | 0 |
| Sitemap rows whose first response is 200 | 68 |
| Redirected sitemap URLs | 0 |
| Indexable public pages | 68 |
| Orphans (unlinked indexable pages) | 0 |
| Long titles | 0 |
| Long descriptions | 0 |
| Missing titles or descriptions | 0 |
| Duplicate titles or descriptions | 0 |
| Pages with more than one H1 | 0 |
| Pages with no H1 | 0 |
| Shared H1 text | 0 |
| Pages whose JSON-LD includes `FAQPage` | 16 |
| Developer-domain mentions in fetched HTML | 0 |

`robots.txt` references `Sitemap: https://theurologyplace.com/sitemap.xml`. `/studio` and `/circumcision-photos` remain disallowed and `noindex`. The nine historical appointment URLs are absent from this crawl’s page index. They are no longer sitemap seeds and they are not in the crawler’s historical extra-path list, so the frozen crawler does not request them. That is a representation limit of the unchanged seed list, not evidence that the URLs disappeared accidentally. Section 6 measures those nine directly.

The frozen summary’s `homepage` object is null. The same null appears in the Phase 7 summary. The crawler looks up the homepage without a trailing slash, while the stored page URL has one. The page record `https://theurologyplace.com/` is indexable, title “Urologist in San Antonio | The Urology Place” (44 characters), one H1, canonical to the apex, and `vercel_hrefs` is empty. Indexable scoring uses that page record.

The frozen crawl also records 404 responses for historical guessed paths such as `/treatments/urolift` and `/low-t`. Those paths are in the crawler’s unchanged extra list. They are not part of the original 77 indexable URLs and they are not the nine approved consolidations.

Nine developer-domain paths on `https://theurologyplace.vercel.app` (`/`, `/men/vasectomy`, `/men/kidney-stones`, `/men/low-testosterone`, `/men/enlarged-prostate/urolift`, `/sitemap.xml`, `/robots.txt`, `/patient-resources/blog`, `/about-us`) each returned 308 to the matching apex URL and then 200. A new public `site:` search was not run. Search Console was not opened.

## 6. Original 77-URL reconciliation

Every URL in the Phase 7 indexable inventory was requested again.

| Class | Count |
|---|---:|
| Still indexable HTTP 200 | 68 |
| Approved permanent redirect | 9 |
| Unexpectedly missing, broken, or non-indexable | 0 |

No treatment page was removed. The nine redirects are the only original URLs that no longer return 200.

| Original path | Status | Class |
|---|---:|---|
| `/` | 200 | indexable-200 |
| `/about-us` | 200 | indexable-200 |
| `/clinical-research` | 200 | indexable-200 |
| `/clinical-research/bladder-cancer-studies` | 200 | indexable-200 |
| `/clinical-research/bph-studies` | 200 | indexable-200 |
| `/clinical-research/hypertension-studies` | 200 | indexable-200 |
| `/clinical-research/prostate-cancer-studies` | 200 | indexable-200 |
| `/clinical-research/urinary-incontinence-studies` | 200 | indexable-200 |
| `/financing` | 200 | indexable-200 |
| `/in-office-anesthesia` | 200 | indexable-200 |
| `/join-our-team` | 200 | indexable-200 |
| `/men` | 200 | indexable-200 |
| `/men/adult-circumcision` | 200 | indexable-200 |
| `/men/bladder-cancer` | 200 | indexable-200 |
| `/men/bladder-cancer/zusduri-bcg-en-block` | 200 | indexable-200 |
| `/men/enlarged-prostate` | 200 | indexable-200 |
| `/men/enlarged-prostate/contact-us` | 308 | approved-permanent-redirect |
| `/men/enlarged-prostate/itind` | 200 | indexable-200 |
| `/men/enlarged-prostate/itind/contact-us` | 200 | indexable-200 |
| `/men/enlarged-prostate/laser-treatment` | 200 | indexable-200 |
| `/men/enlarged-prostate/laser-treatment/contact-us` | 200 | indexable-200 |
| `/men/enlarged-prostate/prostatic-artery-embolization` | 200 | indexable-200 |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | 308 | approved-permanent-redirect |
| `/men/enlarged-prostate/rezum` | 200 | indexable-200 |
| `/men/enlarged-prostate/rezum/contact-us` | 200 | indexable-200 |
| `/men/enlarged-prostate/urolift` | 200 | indexable-200 |
| `/men/enlarged-prostate/urolift/contact-us` | 200 | indexable-200 |
| `/men/hematuria` | 200 | indexable-200 |
| `/men/kidney-stones` | 200 | indexable-200 |
| `/men/low-testosterone` | 200 | indexable-200 |
| `/men/male-sexual-dysfunction` | 200 | indexable-200 |
| `/men/male-sexual-dysfunction/contact-us` | 308 | approved-permanent-redirect |
| `/men/male-sexual-dysfunction/gainswave` | 200 | indexable-200 |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | 308 | approved-permanent-redirect |
| `/men/male-sexual-dysfunction/peyronies` | 200 | indexable-200 |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | 308 | approved-permanent-redirect |
| `/men/male-sexual-dysfunction/varicocele` | 200 | indexable-200 |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | 308 | approved-permanent-redirect |
| `/men/mens-wellness` | 200 | indexable-200 |
| `/men/prostate-cancer` | 200 | indexable-200 |
| `/men/prostate-cancer/contact-us` | 308 | approved-permanent-redirect |
| `/men/prostate-cancer/nuclear-medicine` | 200 | indexable-200 |
| `/men/prostate-cancer/nuclear-medicine/contact-us` | 200 | indexable-200 |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | 308 | approved-permanent-redirect |
| `/men/prostate-cancer/psa-transperineal-prostate-biopsy` | 200 | indexable-200 |
| `/men/prostate-cancer/radiation-treatments` | 200 | indexable-200 |
| `/men/prostate-cancer/radiation-treatments/brachytherapy` | 200 | indexable-200 |
| `/men/prostate-cancer/radiation-treatments/rectal-spacer` | 200 | indexable-200 |
| `/men/prostate-cancer/robotic-prostatectomy` | 200 | indexable-200 |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | 308 | approved-permanent-redirect |
| `/men/prostate-cancer/tulsa-for-prostate` | 200 | indexable-200 |
| `/men/prostate-cancer/tulsa-for-prostate/contact-us` | 200 | indexable-200 |
| `/men/prostate-cancer/vanquish` | 200 | indexable-200 |
| `/men/urinary-incontinence` | 200 | indexable-200 |
| `/men/vasectomy` | 200 | indexable-200 |
| `/patient-resources` | 200 | indexable-200 |
| `/patient-resources/appointment-policy` | 200 | indexable-200 |
| `/patient-resources/blog` | 200 | indexable-200 |
| `/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon` | 200 | indexable-200 |
| `/patient-resources/blog/meet-your-provider-chris-garcia-fnp` | 200 | indexable-200 |
| `/patient-resources/blog/meet-your-provider-sho-grant-pa` | 200 | indexable-200 |
| `/patient-resources/blog/movember-is-not-only-about-cancer` | 200 | indexable-200 |
| `/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors` | 200 | indexable-200 |
| `/patient-resources/blog/urolift-myths-and-misconceptions` | 200 | indexable-200 |
| `/patient-resources/contact-us` | 200 | indexable-200 |
| `/patient-resources/insurance` | 200 | indexable-200 |
| `/patient-resources/out-of-town-patients` | 200 | indexable-200 |
| `/patient-resources/patient-portal` | 200 | indexable-200 |
| `/patient-resources/physician-referral` | 200 | indexable-200 |
| `/patient-resources/privacy-policy-hipaa` | 200 | indexable-200 |
| `/women` | 200 | indexable-200 |
| `/women/bulkamid-for-stress-incontinence` | 200 | indexable-200 |
| `/women/emsella-for-incontinence` | 200 | indexable-200 |
| `/women/hematuria` | 200 | indexable-200 |
| `/women/hormone-replacement-therapy` | 200 | indexable-200 |
| `/women/hormone-replacement-therapy/post-insertion-instructions` | 200 | indexable-200 |
| `/women/kidney-stones` | 200 | indexable-200 |

Legacy routes still behave as before:

- `/urolift` → 308 to `/men/enlarged-prostate/urolift`, query preserved, then 200.
- `/low-testosterone` → 308 to `/men/low-testosterone`, query preserved, then 200.
- `/privacy-policy` → 307 to `/patient-resources/privacy-policy-hipaa`, query preserved, then 200.

## 7. Supplemental internal links

`docs/audit/supplemental-internal-links.py` was run against the new frozen crawl output. Its new results were saved under a new filename. The Phase 7 supplemental file was restored afterward.

| Measurement | Result |
|---|---:|
| HTML pages inspected | 70 |
| HTML pages returning 200 | 70 |
| Internal edges tested | 8,153 |
| Unique internal destinations | 68 |
| Broken internal edges | 0 |
| Internal targets whose first response redirects | 0 |
| Developer-domain edges | 0 |
| Indexable pages with JSON-LD | 68 |
| JSON-LD blocks on indexable pages | 136 |
| Pages whose HTML contains `FAQPage` | 16 |

The 70 fetched pages are the 68 indexable pages plus `/studio` and `/circumcision-photos`. No measured internal link points at one of the nine consolidated appointment URLs. The UroLift article still links to `/men/enlarged-prostate/urolift`. The testosterone article still links to `/men/low-testosterone`. Contact-form privacy links on the measured contact page point at `/patient-resources/privacy-policy-hipaa`.

This pass reads server-rendered `<a href>` values. It does not execute JavaScript-only links, and it does not inspect external campaigns.

## 8. Production SEO measurements

Measured on the 68 sitemap URLs that returned indexable HTML. Title and description length uses the frozen rule: HTML-decoded text, whitespace collapsed, Python `len()`.

| Measurement | Original baseline | Phase 7 | This production |
|---|---:|---:|---:|
| Indexable public pages | 77 | 77 | 68 |
| Sitemap URLs | 77 | 77 | 68 |
| Redirected sitemap URLs | 77 | 0 | 0 |
| Developer-domain homepage links | 4 | 0 | 0 |
| Unlinked public pages | 21 | 9 | 0 |
| Unlinked category pages | 4 | 0 | 0 |
| Unlinked treatment pages | 7 | 0 | 0 |
| Unlinked appointment pages | 10 | 9 | 0 |
| Long titles | 22 | 3 | 0 |
| Long descriptions | 14 | 0 | 0 |
| Missing or duplicate metadata | 0 | 0 | 0 |
| Shared H1 headings | 4 | 0 | 0 |
| Indexable pages with structured data | 0 | 77 | 68 |
| JSON-LD blocks on indexable pages | 0 | 154 | 136 |
| Pages containing FAQPage | 0 | 0 | 16 |
| FAQ question-and-answer entries | 0 | 0 | 104 |
| Redundant appointment implementations | 9 | 9 | 0 |

Every measured indexable page has exactly one H1. Open Graph and Twitter titles match the document title. Open Graph and Twitter descriptions match the meta description. Every measured title ends with `| The Urology Place`. Canonical tags on the 68 indexable pages match the apex URL. No sitemap URL redirected. `/studio` and `/circumcision-photos` still return 200 and remain excluded by `robots.txt` and `noindex`. The homepage is still the only indexable page without `BreadcrumbList`, which matches the Phase 7 crawl. `MedicalClinic`, `WebSite`, `MedicalWebPage`, `BlogPosting`, and physician types are still present. `BlogPosting` appears on 6 pages.

The frozen crawler counts a schema type once per page. Its `Question` count of 16 means 16 pages contain that type. The 104 figure is the number of question-and-answer entries, counted by the separate production parser. The crawler’s scoring rules were not changed to produce that entry count.

## 9. Structured data and FAQ validation

Internal validation parsed every JSON-LD block on the 68 indexable pages. Each applicable page has one `FAQPage` entity on the `MedicalWebPage` type array, with `Question` and `acceptedAnswer` of type `Answer`. Visible text, after HTML unescape and whitespace collapse, contains each question and each answer line. No second `FAQPage` entity was found on those pages.

| Page | Questions | Entities | Visible match | JSON parsed |
|---|---:|---:|---|---|
| `/men/adult-circumcision` | 10 | 1 | Yes | Yes |
| `/men/enlarged-prostate` | 3 | 1 | Yes | Yes |
| `/men/enlarged-prostate/laser-treatment` | 7 | 1 | Yes | Yes |
| `/men/enlarged-prostate/rezum` | 9 | 1 | Yes | Yes |
| `/men/enlarged-prostate/urolift` | 3 | 1 | Yes | Yes |
| `/men/low-testosterone` | 8 | 1 | Yes | Yes |
| `/men/male-sexual-dysfunction/gainswave` | 10 | 1 | Yes | Yes |
| `/men/male-sexual-dysfunction/peyronies` | 3 | 1 | Yes | Yes |
| `/men/prostate-cancer/robotic-prostatectomy` | 8 | 1 | Yes | Yes |
| `/men/prostate-cancer/tulsa-for-prostate` | 8 | 1 | Yes | Yes |
| `/men/prostate-cancer/nuclear-medicine` | 5 | 1 | Yes | Yes |
| `/men/bladder-cancer` | 3 | 1 | Yes | Yes |
| `/men/vasectomy` | 9 | 1 | Yes | Yes |
| `/women/bulkamid-for-stress-incontinence` | 4 | 1 | Yes | Yes |
| `/women/emsella-for-incontinence` | 6 | 1 | Yes | Yes |
| `/women/hormone-replacement-therapy` | 8 | 1 | Yes | Yes |

External Schema.org validation against the production URLs did not complete. A POST of each of the 16 URLs to `https://validator.schema.org/validate` returned an HTML 302 document rather than the validator JSON. A direct header check of the same endpoint returned HTTP 302 to Google’s automated-query interstitial. No captcha was completed. Error and warning counts from Schema.org were therefore not obtained for these production URLs. The Phase 8B validator result remains a localhost extracted-JSON-LD check, not a production URL check.

## 10. Privacy policy

`https://theurologyplace.com/patient-resources/privacy-policy-hipaa` returned HTTP 200. It is self-canonical and in the sitemap. It has two JSON-LD blocks. The published Sanity document was not modified.

| Check | Production result |
|---|---|
| Banner effective date | 10 March 2026 |
| Body effective date | 10 March 2026 |
| Banner last updated | 29 November 2026 |
| Body last updated | 29 November 2026 |
| `23 March 2026` and `12 April 2026` | Absent |
| Caption | `HIPAA consent form for text-message preferences (for reference only)` |
| The word “sample” | Absent from visible text |
| Image alt | `HIPAA Consent Form` |
| Image | Loaded from Sanity asset `44355d12e490cd73fb168a2d30eb83727550bb44` |
| Spelling inside the image | The heading reads “HIPAA Consent” |
| Patient identifiers | None visible. Signature area is blank. No name, date of birth, or phone number is filled in. |
| Narrative | Information collected, use, SMS terms, sharing, security, and rights are still present |
| Contact-form privacy links | `/patient-resources/privacy-policy-hipaa` |
| `/privacy-policy` | HTTP 307, then 200 |
| Mobile layout | 390px, image rendered 342px wide, no horizontal overflow |

Both effective dates come from the dedicated date field. Both last-updated dates are the same published modification date. This meets the frozen technical criteria. It is not a legal confirmation of the effective date and it is not a HIPAA compliance determination.

## 11. Performance and accessibility preservation

Lighthouse was not repeated. Phase 6 and Phase 6A scores stay attached to deployment `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV` and are not measurements of `dpl_BHJkpUw7J971UmvJgncv7EQt8cC2`.

This deployment did not change the image-optimization configuration. `next.config.ts` still lists `image/avif` and `image/webp`. A homepage `/_next/image` request with an AVIF-capable Accept header returned `image/avif`. The homepage HTML still contains the announcement carousel, including the “Next announcement” control. A Sanity `auto=format` URL returned `image/webp` when AVIF and WebP were both accepted, and `image/jpeg` when only AVIF was accepted. That CDN negotiation was not changed by this commit. It is recorded as an observation, not as a new Lighthouse result.

Browser checks on this deployment confirmed the mobile navigation toggle, appointment forms at 390px, the TULSA link in the tab order, and the privacy page without horizontal overflow. Footer contrast, review-quotation contrast, and the earlier touch-target work were not re-measured with Lighthouse because this commit did not change those styles.

## 12. Classification of the 15 findings

Judged against the established criteria and this production evidence:

| ID | Finding | Classification |
|---|---|---|
| 01 | Indexability | Satisfactory for technical indexability |
| 02 | Developer domain | Satisfactory for permanent redirect behavior |
| 03 | Broken treatment URLs | Not reproduced; subsequently confirmed defects corrected |
| 04 | Sitemap | Satisfactory |
| 05 | Homepage developer links | Satisfactory |
| 06 | Business listings | External responsibility |
| 07 | Blog content | External responsibility |
| 08 | Internal linking | Satisfactory |
| 09 | Metadata | Satisfactory |
| 10 | Headings | Satisfactory |
| 11 | Structured data | Satisfactory |
| 12 | Technical resources | Satisfactory |
| 13 | Business information | External responsibility |
| 14 | Yelp | Manually verified; external reputation responsibility |
| 15 | Privacy policy | Satisfactory under technical criteria |

Tally: 10 satisfactory, 4 external responsibilities, 1 not reproduced, 0 unresolved technical findings, 0 remaining optimization warnings under the frozen criteria, and 0 findings classified as unable to verify.

Finding 02’s redirect behavior was remeasured. Whether Google still lists the developer host was not remeasured, because Search Console was not opened and a new `site:` search was not run. Findings 06, 07, 13, and 14 are not resolved. They remain outside this website deployment.

## 13. Remaining limitations

- Google Search Console was not opened. Actual indexing and search visibility are unknown.
- External campaigns, printed materials, QR codes, email links, and historical CRM filters were not inspected. New inquiries from the nine historical URLs store the treatment `source_path`. The biopsy `page_name` for new inquiries is `PSA / Transperineal Prostate Biopsy`.
- Schema.org did not return a validation result for the production URLs.
- The frozen crawler does not request the nine consolidated URLs. Their status is in the separate reconciliation.
- The full repository test suite was not run. The archive cold-storage failure remains unrelated and unresolved.
- Lighthouse was not collected for this deployment.
- The personal GitHub fork is one commit behind the production repository.

## 14. Remaining external responsibilities

- Business directory corrections, after Saturday hours are confirmed.
- Blog article publication and missing author assignments.
- Reputation management, including the Yelp rating.
- Unconfirmed clinic information on third-party listings.
- Google Search Console, DNS verification beyond the existing production alias, analytics, and tracking. None of those were changed.

## 15. Evidence

| Evidence | Path |
|---|---|
| This report | `docs/audit/2026-11-29-phase-8c-production-verification.md` |
| Deployment identity | `docs/audit/evidence/2026-11-29-phase-8c-deployment.json` |
| Frozen crawl raw output | `docs/audit/evidence/2026-11-29-phase-8c-frozen-crawl-summary.json` |
| Supplemental links | `docs/audit/evidence/2026-11-29-phase-8c-supplemental-links.json` |
| Redirect, metadata, FAQ, and privacy measurements | `docs/audit/evidence/2026-11-29-phase-8c-production.json` |
| Production measurement script | `docs/audit/phase-8c-production-verify.py` |
| Unchanged crawler | `docs/audit/baseline-crawl.py` |
| Phase 7 frozen summary, preserved | `docs/audit/evidence/2026-11-29-frozen-crawl-summary.json` |
| Phase 7 supplemental links, preserved | `docs/audit/evidence/2026-11-29-supplemental-links.json` |
| Phase 6 and 6A Lighthouse medians, preserved | `docs/audit/evidence/2026-11-29-lighthouse-medians.json` |

The executive summary and the comprehensive technical audit were not rewritten. They still describe the pre-consolidation site and should be updated only after the external responsibilities and Search Console investigation are addressed.

This Phase 8C report and its new evidence files are local. They were not committed, because a second push to `main` would start another production deployment.
