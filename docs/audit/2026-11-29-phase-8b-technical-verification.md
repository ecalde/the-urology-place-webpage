# Phase 8B technical verification

Date: 29 November 2026

Scope: local implementation and verification only. Nothing in this report is live. The frozen production crawler was not modified and was not run against localhost. Google Search Console was not opened. Production Sanity documents were not modified. No patient inquiry, staff email, or CRM record was submitted.

Local measurements used a production-mode build served by `npx next start -H 127.0.0.1 -p 3020`. Supporting evidence:

- `docs/audit/evidence/2026-11-29-phase-8b-local.json`
- `docs/audit/evidence/2026-11-29-phase-8b-schema-validator.json`
- `docs/audit/phase-8b-local-verify.py`

The local verifier is separate from `docs/audit/baseline-crawl.py`.

## A. Implementation summary

Nine redundant appointment page implementations were removed. Their historical URLs remain functional through permanent redirects to the existing appointment sections on the corresponding treatment pages. The TULSA appointment page was retained.

The nonfunctional TULSA “Learn More Here” control is now a crawlable link to `/patient-resources/out-of-town-patients`. Wording and pill styling were preserved. `aria-hidden` was removed from that control.

Previously approved shortened titles, FAQPage markup, and privacy-policy date synchronization were preserved. The enlarged-prostate appointment title is no longer attached to an independently indexable page because that page implementation was consolidated.

Local measurements against the frozen thresholds:

| Measurement | Historical baseline | Phase 7 | Phase 8B local result |
|---|---:|---:|---:|
| Indexable public pages | 77 | 77 | 68 |
| Unlinked indexable public pages | 21 | 9 | 0 |
| Unlinked category pages | 4 | 0 | 0 |
| Unlinked treatment pages | 7 | 0 | 0 |
| Unlinked appointment pages | 10 | 9 | 0 |
| Long titles | 22 | 3 | 0 |
| Long descriptions | 14 | 0 | 0 |
| Shared H1 headings | 4 | 0 | 0 |
| Indexable pages with structured data | 0 | 77 | 68 |
| Pages containing FAQPage markup | 0 | 0 | 16 |
| Redirected sitemap URLs | 77 | 0 | 0 |
| Developer-domain homepage links | 4 | 0 | 0 |

The reduction from 77 to 68 is the intentional consolidation of the nine approved appointment URLs. No treatment page or medical content was removed.

## B. Deleted files and codebase cleanup

All nine redundant appointment page implementations were deleted. No source file in this set had to be retained.

Deleted page files:

- `app/men/enlarged-prostate/contact-us/page.tsx`
- `app/men/enlarged-prostate/prostatic-artery-embolization/contact-us/page.tsx`
- `app/men/male-sexual-dysfunction/contact-us/page.tsx`
- `app/men/male-sexual-dysfunction/gainswave/contact-us/page.tsx`
- `app/men/male-sexual-dysfunction/peyronies/contact-us/page.tsx`
- `app/men/male-sexual-dysfunction/varicocele/contact-us/page.tsx`
- `app/men/prostate-cancer/contact-us/page.tsx`
- `app/men/prostate-cancer/prostate-biopsies/contact-us/page.tsx`
- `app/men/prostate-cancer/robotic-prostatectomy/contact-us/page.tsx`

The empty `app/men/prostate-cancer/prostate-biopsies` directory was removed with its only page file. No exclusively associated component or form configuration was deleted. Static imports, dynamic imports, route registries, sitemap generation, Sanity link selection, metadata, structured data, and tests were inspected for those page exports. No other application module imported them.

Retained on purpose:

- `/men/prostate-cancer/tulsa-for-prostate/contact-us`
- Appointment pages for iTind, laser treatment, Rezūm, UroLift, nuclear medicine, and patient-resources contact
- Shared `ContactFormTemplate`, contact field components, validation, `/api/contact`, and CRM integration
- Treatment-page content and embedded appointment sections

Catch-all routes do not recreate the deleted URLs. `next.config.ts` redirects are applied before those routes, and the production build route table does not list the nine deleted pages.

Phase 8B files changed for the consolidation and TULSA link:

- `next.config.ts` — nine `permanent: true` redirects, after the existing `/low-testosterone` redirect. Existing unrelated redirects were left in place.
- `app/components/tulsa-for-prostate-page-content.tsx` — “Learn More Here” span replaced with a `Link`.
- `scripts/structured-data.test.ts` — breadcrumb fixture moved from the deleted biopsy appointment URL to the retained TULSA appointment URL. The enlarged-prostate appointment title assertion now confirms that page file is gone.
- `scripts/appointment-consolidation.test.ts` — new.
- `package.json` — `test:appointment-consolidation` script.
- `studio/routeInventory.generated.ts` — regenerated. Nine page templates removed. Nine permanent redirects added. No other path or redirect changes. Route template count went from 78 to 69.

This was not an exhaustive unused-code audit of the rest of the repository.

Approved Phase 8 and Phase 8A edits remain uncommitted in the same working tree. They include FAQ modules, shortened titles, privacy date synchronization, and the related page and schema files. A future commit that deploys this phase needs those files as well as the Phase 8B files above. Historical audit reports, the frozen crawler, and historical benchmark inventories were not rewritten.

## C. Redirect verification

All nine redirects were measured on the production-mode local server after the page files were deleted. Each first response was HTTP 308. Each destination path then returned HTTP 200. The Location header placed the UTM query before the fragment. There was no second redirect and no loop.

Browser verification used the Cursor browser. Desktop viewport was 1312×525. Mobile emulation was 390×844. Forms were not submitted. The first-name field received focus, and the visible controls were enabled.

| Original URL | Destination | First response | Location header | Final path response | Query before fragment | Desktop | Mobile | Default reason |
|---|---|---:|---|---:|---|---|---|---|
| `/men/enlarged-prostate/contact-us` | `/men/enlarged-prostate#contact-enlarged-prostate` | 308 | `/men/enlarged-prostate?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#contact-enlarged-prostate` | 200 | Yes | Heading visible below header. Reason Enlarged Prostate. `sourcePath` `/men/enlarged-prostate`. | 390px. Header bottom 61px. Heading top 177px. Not obscured. Reason Enlarged Prostate. | Enlarged Prostate |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | `/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact` | 308 | `/men/enlarged-prostate/prostatic-artery-embolization?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#men-pae-contact` | 200 | Yes | Heading visible below header. Reason PAE. | Header bottom 61px. Heading top 177px. Not obscured. Reason PAE. | Prostatic Artery Embolization (PAE) |
| `/men/male-sexual-dysfunction/contact-us` | `/men/male-sexual-dysfunction#contact-male-sexual-dysfunction` | 308 | `/men/male-sexual-dysfunction?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#contact-male-sexual-dysfunction` | 200 | Yes | Heading visible below header. Reason Erectile Dysfunction Treatment. | Header bottom 61px. Heading top 177px. Not obscured. | Erectile Dysfunction Treatment |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | `/men/male-sexual-dysfunction/gainswave#contact-gainswave` | 308 | `/men/male-sexual-dysfunction/gainswave?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#contact-gainswave` | 200 | Yes | Heading visible below header. Reason GAINSWave. Shortened document title present. | Header bottom 61px. Heading top 177px. Not obscured. | GAINSWave |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | `/men/male-sexual-dysfunction/peyronies#contact-peyronies` | 308 | `/men/male-sexual-dysfunction/peyronies?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#contact-peyronies` | 200 | Yes | Heading visible below header. Reason Peyronie's Disease. | Header bottom 61px. Heading top 177px. Not obscured. | Peyronie's Disease |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | `/men/male-sexual-dysfunction/varicocele#men-varicocele-contact` | 308 | `/men/male-sexual-dysfunction/varicocele?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#men-varicocele-contact` | 200 | Yes | Heading visible below header. Reason Varicocele. | Header bottom 61px. Heading top 177px. Not obscured. | Varicocele |
| `/men/prostate-cancer/contact-us` | `/men/prostate-cancer#men-prostate-cancer-contact` | 308 | `/men/prostate-cancer?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#men-prostate-cancer-contact` | 200 | Yes | Heading visible below header. Reason Prostate Cancer. | Header bottom 61px. Heading top 177px. Not obscured. | Prostate Cancer |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | `/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact` | 308 | `/men/prostate-cancer/psa-transperineal-prostate-biopsy?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#men-prostate-biopsy-contact` | 200 | Yes | Landed on the canonical biopsy treatment section. Reason Prostate Cancer. | Header bottom 61px. Heading top 177px. Not obscured. 12 enabled non-hidden controls. | Prostate Cancer |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | `/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact` | 308 | `/men/prostate-cancer/robotic-prostatectomy?utm_source=phase8b&utm_medium=local&utm_campaign=consolidation#men-robotic-prostatectomy-contact` | 200 | Yes | Header bottom 65px. Heading top 193px. Not obscured. Reason Prostate Cancer. `sourcePath` is the treatment path. | Header bottom 61px. Heading top 177px. Not obscured. | Prostate Cancer |

On every destination the anchor id occurred once. Sections use `scroll-mt-28`, which cleared the sticky header at both viewports. Labels remained Website, First Name, Last Name, Phone Number, Email, Appointment Reason, Best Way to Reach Me, Best Time to Reach Me, Message, and the SMS Yes/No choice. Browser landings also preserved `utm_source=phase8b`, `utm_medium=browser`, and `utm_campaign=consolidation`.

Remaining limitations: external advertising, email, print, and QR destinations were not fetched. A visitor who bookmarked a historical URL still reaches the form. The historical URL is no longer an indexable page.

## D. Lead attribution

The submission contract was not changed. Embedded forms still post to `/api/contact`. Contact-route tests (24) and CRM tests (25) passed with mocked delivery. No live inquiry was sent.

For eight of the nine routes, `page_name` and the default appointment reason stay the same. `source_path` for a new inquiry becomes the treatment path instead of the former `/contact-us` path.

The biopsy route changes `page_name` from `Prostate Biopsies` to `PSA / Transperineal Prostate Biopsy`. The default reason remains Prostate Cancer. `source_path` becomes `/men/prostate-cancer/psa-transperineal-prostate-biopsy`.

Hidden `category` and `serviceName` values follow the treatment-page form. Phase 8A established that those two fields are posted and then dropped from the staff email and the signed CRM payload. They were not redesigned. Observed embedded values:

| Destination | `source_path` now recorded | `category` on the form | `serviceName` on the form |
|---|---|---|---|
| Enlarged prostate | `/men/enlarged-prostate` | Men | Enlarged Prostate (BPH) |
| PAE | `/men/enlarged-prostate/prostatic-artery-embolization` | Men > Enlarged Prostate | Enlarged Prostate (BPH) |
| Male sexual dysfunction | `/men/male-sexual-dysfunction` | Men | Male Sexual Dysfunction |
| GAINSWave | `/men/male-sexual-dysfunction/gainswave` | Men > Male Sexual Dysfunction | GAINSWave |
| Peyronie's | `/men/male-sexual-dysfunction/peyronies` | Men > Male Sexual Dysfunction | Peyronies Disease |
| Varicocele | `/men/male-sexual-dysfunction/varicocele` | Men > Male Sexual Dysfunction | Varicocele |
| Prostate cancer | `/men/prostate-cancer` | Men | Prostate Cancer |
| Biopsy | `/men/prostate-cancer/psa-transperineal-prostate-biopsy` | Men > Prostate Cancer | PSA / Transperineal Prostate Biopsy |
| Robotic prostatectomy | `/men/prostate-cancer/robotic-prostatectomy` | Men > Prostate Cancer | Robotic Prostatectomy |

UTM parameters survive the 308 and remain on the destination query, which is what the form reads. No new sensitive field was added to URLs or logs. Existing CRM rows were not modified.

External CRM filters, advertising campaigns, printed links, email campaigns, and QR codes were not inspected. Reports that filter on the old `source_path`, or on the biopsy `page_name` `Prostate Biopsies`, may need a separate update.

## E. Original 77-URL reconciliation

Of the original 77 indexable URLs:

- 68 still return HTTP 200 and remain indexable.
- 9 return HTTP 308 and are the approved consolidations.
- 0 are unexpectedly missing, redirected, or non-indexable.

Sitemap count is 68. Every sitemap URL returned HTTP 200 on the first response. There were no duplicate sitemap URLs, no fragment URLs, and no redirected sitemap URLs. Every sitemap URL uses `https://theurologyplace.com`. `robots.txt` references `https://theurologyplace.com/sitemap.xml`. `/studio` and `/circumcision-photos` remain disallowed. Canonical tags on the measured indexable pages match the apex URLs. None of the nine consolidated appointment URLs appear in the sitemap.

Unlinked indexable pages: 0. That count uses server-rendered `a[href]` on the 68 indexable pages. Fragment-only, `mailto`, `tel`, `javascript`, external hosts other than developer-domain detection, and JavaScript-only links were excluded. Within that scope there were 0 broken internal links, 0 internal links whose target redirects, and 0 developer-domain homepage links. Blog articles for UroLift and testosterone link directly to `/men/enlarged-prostate/urolift` and `/men/low-testosterone`. The TULSA page links to `/men/prostate-cancer/tulsa-for-prostate/contact-us` and to `/patient-resources/out-of-town-patients`.

This is not an exhaustive crawl of external links or of links created only by client-side JavaScript.

| Original path | Local status | Classification |
|---|---:|---|
| `/` | 200 | Indexable |
| `/about-us` | 200 | Indexable |
| `/clinical-research` | 200 | Indexable |
| `/clinical-research/bladder-cancer-studies` | 200 | Indexable |
| `/clinical-research/bph-studies` | 200 | Indexable |
| `/clinical-research/hypertension-studies` | 200 | Indexable |
| `/clinical-research/prostate-cancer-studies` | 200 | Indexable |
| `/clinical-research/urinary-incontinence-studies` | 200 | Indexable |
| `/financing` | 200 | Indexable |
| `/in-office-anesthesia` | 200 | Indexable |
| `/join-our-team` | 200 | Indexable |
| `/men` | 200 | Indexable |
| `/men/adult-circumcision` | 200 | Indexable |
| `/men/bladder-cancer` | 200 | Indexable |
| `/men/bladder-cancer/zusduri-bcg-en-block` | 200 | Indexable |
| `/men/enlarged-prostate` | 200 | Indexable |
| `/men/enlarged-prostate/contact-us` | 308 | Approved consolidation |
| `/men/enlarged-prostate/itind` | 200 | Indexable |
| `/men/enlarged-prostate/itind/contact-us` | 200 | Indexable |
| `/men/enlarged-prostate/laser-treatment` | 200 | Indexable |
| `/men/enlarged-prostate/laser-treatment/contact-us` | 200 | Indexable |
| `/men/enlarged-prostate/prostatic-artery-embolization` | 200 | Indexable |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | 308 | Approved consolidation |
| `/men/enlarged-prostate/rezum` | 200 | Indexable |
| `/men/enlarged-prostate/rezum/contact-us` | 200 | Indexable |
| `/men/enlarged-prostate/urolift` | 200 | Indexable |
| `/men/enlarged-prostate/urolift/contact-us` | 200 | Indexable |
| `/men/hematuria` | 200 | Indexable |
| `/men/kidney-stones` | 200 | Indexable |
| `/men/low-testosterone` | 200 | Indexable |
| `/men/male-sexual-dysfunction` | 200 | Indexable |
| `/men/male-sexual-dysfunction/contact-us` | 308 | Approved consolidation |
| `/men/male-sexual-dysfunction/gainswave` | 200 | Indexable |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | 308 | Approved consolidation |
| `/men/male-sexual-dysfunction/peyronies` | 200 | Indexable |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | 308 | Approved consolidation |
| `/men/male-sexual-dysfunction/varicocele` | 200 | Indexable |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | 308 | Approved consolidation |
| `/men/mens-wellness` | 200 | Indexable |
| `/men/prostate-cancer` | 200 | Indexable |
| `/men/prostate-cancer/contact-us` | 308 | Approved consolidation |
| `/men/prostate-cancer/nuclear-medicine` | 200 | Indexable |
| `/men/prostate-cancer/nuclear-medicine/contact-us` | 200 | Indexable |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | 308 | Approved consolidation |
| `/men/prostate-cancer/psa-transperineal-prostate-biopsy` | 200 | Indexable |
| `/men/prostate-cancer/radiation-treatments` | 200 | Indexable |
| `/men/prostate-cancer/radiation-treatments/brachytherapy` | 200 | Indexable |
| `/men/prostate-cancer/radiation-treatments/rectal-spacer` | 200 | Indexable |
| `/men/prostate-cancer/robotic-prostatectomy` | 200 | Indexable |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | 308 | Approved consolidation |
| `/men/prostate-cancer/tulsa-for-prostate` | 200 | Indexable |
| `/men/prostate-cancer/tulsa-for-prostate/contact-us` | 200 | Indexable |
| `/men/prostate-cancer/vanquish` | 200 | Indexable |
| `/men/urinary-incontinence` | 200 | Indexable |
| `/men/vasectomy` | 200 | Indexable |
| `/patient-resources` | 200 | Indexable |
| `/patient-resources/appointment-policy` | 200 | Indexable |
| `/patient-resources/blog` | 200 | Indexable |
| `/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon` | 200 | Indexable |
| `/patient-resources/blog/meet-your-provider-chris-garcia-fnp` | 200 | Indexable |
| `/patient-resources/blog/meet-your-provider-sho-grant-pa` | 200 | Indexable |
| `/patient-resources/blog/movember-is-not-only-about-cancer` | 200 | Indexable |
| `/patient-resources/blog/testosterone-replacement-shown-to-benefit-young-male-cancer-survivors` | 200 | Indexable |
| `/patient-resources/blog/urolift-myths-and-misconceptions` | 200 | Indexable |
| `/patient-resources/contact-us` | 200 | Indexable |
| `/patient-resources/insurance` | 200 | Indexable |
| `/patient-resources/out-of-town-patients` | 200 | Indexable |
| `/patient-resources/patient-portal` | 200 | Indexable |
| `/patient-resources/physician-referral` | 200 | Indexable |
| `/patient-resources/privacy-policy-hipaa` | 200 | Indexable |
| `/women` | 200 | Indexable |
| `/women/bulkamid-for-stress-incontinence` | 200 | Indexable |
| `/women/emsella-for-incontinence` | 200 | Indexable |
| `/women/hematuria` | 200 | Indexable |
| `/women/hormone-replacement-therapy` | 200 | Indexable |
| `/women/hormone-replacement-therapy/post-insertion-instructions` | 200 | Indexable |
| `/women/kidney-stones` | 200 | Indexable |

Legacy redirects remain:

- `/urolift` → 308 to `/men/enlarged-prostate/urolift`, query preserved, then 200.
- `/low-testosterone` → 308 to `/men/low-testosterone`, query preserved, then 200.
- `/privacy-policy` → 307 to `/patient-resources/privacy-policy-hipaa`, query preserved, then 200.

## F. Metadata results

68 indexable titles and descriptions were measured with the frozen rules. A title longer than 65 characters is a warning. A description longer than 160 characters is a warning. Sixty-five characters is the frozen audit threshold, not an official Google title-length requirement.

| Check | Result |
|---|---:|
| Titles measured | 68 |
| Missing titles | 0 |
| Duplicate titles | 0 |
| Titles longer than 65 characters | 0 |
| Missing descriptions | 0 |
| Duplicate descriptions | 0 |
| Descriptions longer than 160 characters | 0 |
| Titles missing `\| The Urology Place` | 0 |
| Open Graph title mismatches | 0 |
| Twitter title mismatches | 0 |
| Open Graph description mismatches | 0 |
| Twitter description mismatches | 0 |

The two remaining shortened titles are still the GAINSWave and Zusduri & BCG titles. The former enlarged-prostate appointment title belonged to a page that is no longer independently indexable. Its metadata definition was not kept after the page file was deleted. Visible headings and medical content were not rewritten for length.

## G. Structured data results

68 of 68 indexable pages contain JSON-LD. The rendered total is 136 blocks: the site graph plus the page graph. Shared MedicalClinic, Physician, IndividualPhysician, MedicalWebPage, WebSite, BreadcrumbList, and BlogPosting generation was not removed with the appointment pages.

FAQPage coverage is 16 of 16 applicable pages. Each page has one FAQPage entity, carried on the MedicalWebPage type array. Rendered question-and-answer entries total 104. Questions and answers correspond to the visible accordion text after HTML unescape and normal whitespace. Accordion controls remain buttons. No medical answer was invented for this phase. Ordinary article headings, narrative sections, and videos that are not question-and-answer pairs stay outside FAQPage, for the reason already recorded in Phase 8A.

Google discontinued FAQ rich results in 2026. This markup does not restore rich-result eligibility and does not guarantee rankings.

Internal validation: every applicable block parsed, each page had one FAQPage entity, and visible correspondence was true.

External Schema.org validation: the validator cannot fetch `127.0.0.1`. Extracted JSON-LD from each of the 16 pages was submitted inside minimal HTML. All 16 returned 0 errors and 0 warnings. `fetch` was null, so this is not a public-URL validation. Evidence is `docs/audit/evidence/2026-11-29-phase-8b-schema-validator.json`.

| URL | Questions | FAQPage entities | Visible correspondence | Internal | Schema.org on extracted JSON-LD |
|---|---:|---:|---|---|---|
| `/men/adult-circumcision` | 10 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/enlarged-prostate` | 3 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/enlarged-prostate/laser-treatment` | 7 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/enlarged-prostate/rezum` | 9 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/low-testosterone` | 8 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/male-sexual-dysfunction/gainswave` | 10 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/prostate-cancer/robotic-prostatectomy` | 8 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/prostate-cancer/tulsa-for-prostate` | 8 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/vasectomy` | 9 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/women/bulkamid-for-stress-incontinence` | 4 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/women/emsella-for-incontinence` | 6 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/women/hormone-replacement-therapy` | 8 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/enlarged-prostate/urolift` | 3 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/male-sexual-dysfunction/peyronies` | 3 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/prostate-cancer/nuclear-medicine` | 5 | 1 | Yes | Pass | 0 errors, 0 warnings |
| `/men/bladder-cancer` | 3 | 1 | Yes | Pass | 0 errors, 0 warnings |

Finding #11, judged against the unchanged frozen applicability and pass criteria, is locally complete for the applicable types on the pages that were rendered. It is not a production result.

## H. Privacy policy results

Published document `2f9aa6a9-eb11-4a9e-a2ab-b752b57e8f81` was read for verification and was not modified.

| Item | Local result |
|---|---|
| Header effective date | 10 March 2026 |
| Body effective date | 10 March 2026 |
| Header last updated | 29 November 2026 |
| Body last updated | 29 November 2026 |
| Source of last updated | Published Sanity `_updatedAt` `2026-11-29T19:06:04Z`, displayed in America/Chicago |
| Conflicting 23 March 2026 and 12 April 2026 | Absent from visible text |
| Published caption | `HIPAA consent form for text-message preferences (for reference only)` |
| Former “Sample HIPAA consent form” wording | Absent |
| Image alt | `HIPAA Consent Form` |
| Image asset | `image-44355d12e490cd73fb168a2d30eb83727550bb44-1171x1343-png` |
| Image load | Loaded. Desktop rendered width 768px. Mobile rendered width 342px inside a 390px viewport. No horizontal overflow at either size. |
| HIPAA spelling inside the image | The image heading reads HIPAA. The earlier HIPPA observation belonged to the previous image. |
| Patient-identifying information | None visible. Signature area is blank. |
| Legacy `effectiveDate` | Null and unused |
| Canonical policy URL | `/patient-resources/privacy-policy-hipaa` returns 200 and is in the sitemap |
| `/privacy-policy` | HTTP 307 to the canonical policy |
| Contact-form privacy links | Point at `/patient-resources/privacy-policy-hipaa` |

The rendered caption has no trailing period. The words match the published caption. `policyEffectiveDate` remains `2026-03-10` and is still a separate Studio field from the last-updated timestamp.

Frozen technical pass criteria are met locally: one last-updated calendar date, an effective date present, the caption does not say “sample,” and the form privacy href returns 200. This is a technical check. It is not a legal confirmation of the policy text and it is not a HIPAA certification.

## I. Regression and build results

Tests executed for this phase:

| Suite | Result |
|---|---|
| `appointment-consolidation` | 4 passed |
| `structured-data` | 11 passed |
| `treatment-template` | 13 passed |
| `privacy-policy-dates` | 10 passed |
| `treatment-nav` | 5 passed |
| `nav-internal-links` | 1 passed |
| `contact-route` | 24 passed, mocked CRM |
| `contact-crm` | 25 passed, mocked CRM |
| Focused ESLint on the changed TypeScript files | Passed |
| `npx tsc --noEmit` after the production build refreshed `.next/types` | Passed |
| `npm run routes:generate` and the prebuild `routes:check` | Inventory current |
| `npm run build` | Succeeded |

93 assertions passed in the suites above. None of those suites failed. The archive cold-storage test was not re-run and remains a known unrelated failure. `@sanity/image-url` still prints its default-export deprecation warning during tests and the production build. That warning was not treated as a Phase 8B failure and was not patched.

The first `tsc` run failed on stale `.next/types` imports of the deleted pages. The successful `npm run build` regenerated those types. A later `tsc --noEmit` passed. The full `npm run build` command was used, including the route-inventory safeguard.

Browser checks:

- All nine historical appointment URLs followed to the correct section on desktop and at 390×844.
- The TULSA “Learn More Here” control is an anchor, has no `aria-hidden`, is in the tab order, accepted keyboard focus, and activated with Enter to `/patient-resources/out-of-town-patients`.
- The privacy policy layout showed both dates, the caption, and the consent image at 390px and at 1312px without horizontal overflow.
- Appointment forms were not submitted.

Phase 6A image, carousel, contrast, and touch-target work was not re-benchmarked. Deleted appointment pages are not inputs to that shared optimization code. Previous Lighthouse scores are not measurements of this build.

## J. Updated finding status

Local results below are local. They are not live and they are not a substitute for the production crawl.

| Finding | Phase 7 status | Phase 8B local result | Expected production status | Remaining action |
|---|---|---|---|---|
| #08 Internal linking | Partially resolved | 0 unlinked indexable pages in the server-rendered scope of 68 pages. 0 broken internal links in that scope. | Pending production verification | After deployment, rerun the frozen production crawl and the supplemental internal-link check. |
| #09 Metadata | Optimization opportunity | 0 missing, duplicate, or long titles. 0 missing, duplicate, or long descriptions. Brand suffix and social metadata match. | Pending production verification | Confirm the same counts on the production HTML. 65 characters remains a warning threshold, not a Google requirement. |
| #11 Structured data | Partially resolved | JSON-LD on 68/68 indexable pages. FAQPage on 16/16 applicable pages, 104 question-and-answer entries. Schema.org validator returned 0 errors and 0 warnings on extracted JSON-LD. | Pending production verification | Validator could not fetch localhost. Re-check production URLs if a public validation is required. This does not restore FAQ rich results. |
| #15 Privacy policy | Partially resolved | Frozen technical criteria met locally. Effective date 10 March 2026 in both locations. Last updated 29 November 2026 in both locations. Caption does not say “sample.” | Pending production verification | Technical completion is not legal or HIPAA certification. Confirm the published page after deploy. |

Findings #06, #07, #13, and #14 were left unchanged. Search Console, DNS, analytics, and advertising pixels were not touched.

## K. Deployment readiness

The local implementation is ready for deployment approval. There is no remaining code blocker in the approved scope.

Unresolved items that are not code blockers:

- External advertising, email, print, QR, and CRM filters were not inspected. New inquiries will record the treatment `source_path`. The biopsy `page_name` for new inquiries will be `PSA / Transperineal Prostate Biopsy`.
- The production crawl has not been run. Local counts are not live counts.
- The Schema.org validator did not fetch the local pages. It validated extracted JSON-LD.
- The privacy caption is published without a trailing period. The image spells HIPAA correctly and shows no patient identifiers. No image change is required for a spelling or privacy defect.
- The archive cold-storage test and the Sanity image-url deprecation warning remain outside this phase.
- Search Console submission is still deferred.

Expected counts after a production crawl that matches this local result: 68 indexable public pages, 0 unlinked indexable pages, 9 permanent redirects for the consolidated appointment URLs, 16 pages with FAQPage markup.

Files intended for a future commit, once you approve it:

Phase 8B:

- `next.config.ts`
- `app/components/tulsa-for-prostate-page-content.tsx`
- `scripts/structured-data.test.ts`
- `scripts/appointment-consolidation.test.ts`
- `package.json`
- `studio/routeInventory.generated.ts`
- the nine deleted `contact-us/page.tsx` files listed in section B
- `docs/audit/phase-8b-local-verify.py`
- `docs/audit/evidence/2026-11-29-phase-8b-local.json`
- `docs/audit/evidence/2026-11-29-phase-8b-schema-validator.json`
- `docs/audit/2026-11-29-phase-8b-technical-verification.md`

Already-local Phase 8 and Phase 8A work that must travel with that commit if those approved improvements are to be deployed: FAQ accordion and `app/lib/faq` modules, `app/lib/structured-data/faq.ts` and graph exports, shortened title pages, privacy date helpers and tests, and the treatment-template test updates. Do not commit secrets. Do not commit until you approve the results.

No commit, push, or deploy was made.
