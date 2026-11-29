# Phase 8A — technical corrections

**Date:** 29 November 2026  
**Scope:** Local working tree only. Nothing in this phase was committed, pushed, or deployed. The 26 November methodology, the frozen crawler, and the 29 November Phase 7 reports were not changed. Google Search Console was not opened. No patient inquiry was submitted. No Sanity document was written.

The historical indexable count remains 77. A local production server on 127.0.0.1:3019 still returned 77 sitemap URLs, all indexable, because the appointment redirects below were not applied.

65 characters is this audit’s title warning threshold. It is not an official Google title-length requirement. `FAQPage` markup is semantic structured data. This work does not claim FAQ rich results or a ranking change.

## 1. Appointment redirects — for approval, not applied

The nine dedicated routes still return 200, are self-canonical, and are in the 77-URL sitemap. None of them is the `href` of a link in the site templates. `/men/prostate-cancer/tulsa-for-prostate/contact-us` stays as its own page because the TULSA page links to it.

Each dedicated page and its treatment page render the same `ContactFormTemplate` fields and post them to `/api/contact`. The visible field labels are the same. The dedicated page uses an `h1`; the treatment page uses an `h2`. Visitors can change the appointment reason. The default reason comes from `pageName`.

### What is stored

The staff email and the CRM payload store `page_name`, `source_path`, `appointment_reason`, and the three submission-page UTM fields (`utm_source`, `utm_medium`, `utm_campaign`). `category` and `serviceName` are posted by the browser and then dropped. They are not fields on the normalized contact, the email body, or the signed CRM object. Contact logs record an event name and an error class. They do not record names, messages, paths, or query strings.

This codebase cannot see Google Ads, Meta, email tools, print, QR codes, or existing CRM filters. A workflow that matches the exact dedicated `source_path` would stop matching new leads after a redirect. Older saved rows would keep the path they already have. That dependency is unverified, not absent.

### Differences that would change a stored value

| Dedicated URL | Stored change after redirect |
|---|---|
| Eight routes other than the biopsy route | `source_path` changes from the `/contact-us` path to the treatment path. `page_name` and the default appointment reason stay the same. |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | `source_path` changes to `/men/prostate-cancer/psa-transperineal-prostate-biopsy`. `page_name` changes from `Prostate Biopsies` to `PSA / Transperineal Prostate Biopsy`. The heading changes with that label. Both names default the reason to Prostate Cancer. |

On three hub pages the hidden `category` is narrower on the dedicated page (`Men > Enlarged Prostate`, `Men > Male Sexual Dysfunction`, `Men > Prostate Cancer`) than on the embedded form (`Men`). That value is not stored by the current email or CRM contract. The plan does not change those category strings.

`serviceName` matches on every pair except the biopsy pair, where it follows `pageName`. It is not stored.

### Anchors

Phase 8 named the enlarged-prostate destination `#men-enlarged-prostate-contact`. That id is not on the page. The section id is `contact-enlarged-prostate`. The other eight ids in the Phase 8 table are correct. Each id occurs once. Each section has `scroll-mt-28` (112px).

Checked in the browser at 1312px and 390px. On every destination the section’s top edge sat at 112px. The sticky header was 65px on the wide layout and 61px on the 390px layout. The form heading sat below the header. The selected reason matched the treatment page.

| Dedicated URL | Destination |
|---|---|
| `/men/enlarged-prostate/contact-us` | `/men/enlarged-prostate#contact-enlarged-prostate` |
| `/men/enlarged-prostate/prostatic-artery-embolization/contact-us` | `/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact` |
| `/men/male-sexual-dysfunction/contact-us` | `/men/male-sexual-dysfunction#contact-male-sexual-dysfunction` |
| `/men/male-sexual-dysfunction/gainswave/contact-us` | `/men/male-sexual-dysfunction/gainswave#contact-gainswave` |
| `/men/male-sexual-dysfunction/peyronies/contact-us` | `/men/male-sexual-dysfunction/peyronies#contact-peyronies` |
| `/men/male-sexual-dysfunction/varicocele/contact-us` | `/men/male-sexual-dysfunction/varicocele#men-varicocele-contact` |
| `/men/prostate-cancer/contact-us` | `/men/prostate-cancer#men-prostate-cancer-contact` |
| `/men/prostate-cancer/prostate-biopsies/contact-us` | `/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact` |
| `/men/prostate-cancer/robotic-prostatectomy/contact-us` | `/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact` |

### Proposed implementation, after approval

Add nine `permanent: true` redirects in `next.config.ts`, using the destinations above. Next.js 16.1.6 keeps a destination fragment and, when the destination has no query string of its own, merges the incoming query string. The fragment of the old URL is not sent to the server. No patient field, attribution token, or extra query key would be added. The existing page files stay, so the forms are not deleted. Regenerating the route inventory puts the nine sources on the redirect list, and the sitemap already excludes those redirect sources. They would leave the sitemap and stop returning 200.

A later crawl would be expected to count 68 indexable URLs. That expectation uses the Phase 8 finding that these nine are the remaining unlinked indexable pages. The frozen crawler was not run again. The November 26 and November 29 inventories stay historical. These nine URLs are the consolidated set:

1. `/men/enlarged-prostate/contact-us`
2. `/men/enlarged-prostate/prostatic-artery-embolization/contact-us`
3. `/men/male-sexual-dysfunction/contact-us`
4. `/men/male-sexual-dysfunction/gainswave/contact-us`
5. `/men/male-sexual-dysfunction/peyronies/contact-us`
6. `/men/male-sexual-dysfunction/varicocele/contact-us`
7. `/men/prostate-cancer/contact-us`
8. `/men/prostate-cancer/prostate-biopsies/contact-us`
9. `/men/prostate-cancer/robotic-prostatectomy/contact-us`

Treatment attribution for a new submission would be the treatment page’s existing `page_name` and `source_path`. That is the smallest stored attribution that still names the treatment. No parallel label is proposed for the biopsy page. A permanent redirect is cached by browsers, which matches `/urolift` and `/low-testosterone`.

## 2. Metadata

Local HTML on 127.0.0.1:3019, using the frozen rule: HTML-decoded document title, whitespace collapsed, Python `len()`. Indexable pages: 77. Sitemap locations: 77. No `www` locations.

| Check | Result |
|---|---:|
| Titles over 65 characters | 0 |
| Missing titles | 0 |
| Duplicate titles | 0 |
| Descriptions over 160 characters | 0 |
| Missing descriptions | 0 |
| Duplicate descriptions | 0 |
| Titles without the ` \| The Urology Place` suffix | 0 |
| Open Graph or Twitter title different from the document title | 0 |
| Open Graph or Twitter description different from the meta description | 0 |

The three approved titles, as rendered:

| Page | Title | Length |
|---|---|---:|
| `/men/male-sexual-dysfunction/gainswave` | GAINSWave: Erectile Dysfunction, San Antonio \| The Urology Place | 64 |
| `/men/bladder-cancer/zusduri-bcg-en-block` | Zusduri & BCG for Bladder Cancer, San Antonio \| The Urology Place | 65 |
| `/men/enlarged-prostate/contact-us` | Enlarged Prostate Appointment in San Antonio \| The Urology Place | 64 |

`MedicalWebPage.name` on a treatment page remains the unbranded title. Clinic, physician, breadcrumb, and article nodes are still present. Contact pages are not given a medical-page type.

## 3. FAQ structured data

Sixteen local pages now carry one `FAQPage` type on the same `MedicalWebPage` node. Each page has one H1 and two JSON-LD scripts: the site graph, and the page graph. Questions and accepted answers match the visible text. No second `FAQPage` entity was added. No medical sentence was written for this markup.

The original twelve remain. Four more visible question-and-answer blocks were included from the same nodes the page already renders:

| Page | Questions | Why it qualifies |
|---|---:|---|
| `/men/enlarged-prostate/urolift` | 3 | The three questions beside the diagrams. |
| `/men/male-sexual-dysfunction/peyronies` | 3 | The three question boxes at the end of the page. |
| `/men/prostate-cancer/nuclear-medicine` | 5 | The Pluvicto side-effect accordion. |
| `/men/bladder-cancer` | 3 | The diagnosis accordion. |

The low-testosterone page and the hormone-replacement page still share one accordion source, including “Do you do pellets for women?”

Left without `FAQPage`:

- UroLift sections “What is it like having Urolift?” and “What are my results with Urolift?” are article sections with several paragraphs.
- Rezūm, laser, and the other accordion pages already mark their accordion. Extra question-style headings on those articles stay article headings.
- Kidney stones, male sexual dysfunction, PAE, varicocele, Vanquish, iTind, prostate biopsy, and Zusduri use question-style article headings, not a separate question-and-answer block.
- The vasectomy “Patient Experience FAQ” is a video, not a text question list.

This is not a claim that Google will show FAQ rich results.

## 4. Privacy policy dates

Published document `2f9aa6a9-eb11-4a9e-a2ab-b752b57e8f81`, revision `EMPMAdEnVzR61ULOIO5DW9`, `_updatedAt` `2026-11-29T19:06:04Z`. No draft was returned. No Sanity write was made.

`policyEffectiveDate` is still `2026-03-10`. The renderer now uses that field for the banner and for the body line that began `Effective Date:`. The following sentence is unchanged and is its own paragraph:

`This Privacy Policy has been in place for our website and services and is periodically updated to reflect changes in our practices and applicable regulations.`

On the local page, both effective-date lines say 10 March 2026. The banner and the body last-updated line both say 29 November 2026. `23 March 2026` and `12 April 2026` are absent. The date remains a Studio date field. A Portable Text mutation is not required and is not proposed.

The published caption is `HIPAA consent form for text-message preferences (for reference only)`. It does not say “sample.” The published alt text is `HIPAA Consent Form`. The image asset is `image-44355d12e490cd73fb168a2d30eb83727550bb44-1171x1343-png`. It loaded. The visible form is a blank consent screen with communication preferences and an empty signature area. No patient name or other patient identifier was visible in that screen. This is not a legal or HIPAA determination.

## 5. TULSA link — for approval, not applied

In `app/components/tulsa-for-prostate-page-content.tsx`, “Learn More Here” is a non-link `span` with `aria-hidden`. Vasectomy, robotic prostatectomy, iTind, and adult circumcision link the same kind of control to `/patient-resources/out-of-town-patients`. The prostate-biopsy “Learn More Here” is a YouTube link and is a different control.

The proposed change keeps the current pill classes and replaces the span with:

```tsx
<Link
  href="/patient-resources/out-of-town-patients"
  className="mt-8 inline-block rounded-full bg-slate-500 px-6 py-3 text-base font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
>
  Learn More Here
</Link>
```

`Link` is already imported. `cursor-default`, `select-none`, and `aria-hidden` would come off because the control would be a real link.

## 6. Checks

- `npm run test:structured-data` — 11 passed
- `npm run test:treatment-template` — 13 passed
- `npm run test:privacy-policy-dates` — 10 passed
- Focused ESLint on the files edited in this phase — passed
- `npx tsc --noEmit` — passed
- `npm run build` — prebuild reported the route inventory up to date. Next.js compiled and generated 88 static pages. The existing `@sanity/image-url` warning printed and did not fail the build.

Lighthouse was not repeated. No patient form was submitted.

## 7. Files touched in this phase

New:

- `app/lib/faq/urolift.tsx`
- `app/lib/faq/peyronies.tsx`
- `app/lib/faq/nuclear-medicine.tsx`
- `app/lib/faq/bladder-cancer-diagnosis.tsx`

Updated:

- `app/components/urolift-page-content.tsx`
- `app/components/peyronies-disease-page-content.tsx`
- `app/components/nuclear-medicine-side-effects-accordion.tsx`
- `app/components/bladder-cancer-diagnosis-accordion.tsx`
- `app/men/enlarged-prostate/urolift/page.tsx`
- `app/men/male-sexual-dysfunction/peyronies/page.tsx`
- `app/men/prostate-cancer/nuclear-medicine/page.tsx`
- `app/men/bladder-cancer/page.tsx`
- `app/lib/privacy-policy-dates.ts`
- `app/components/privacy-policy-sanity-content.tsx`
- `scripts/privacy-policy-dates.test.ts`
- `scripts/structured-data.test.ts`

## 8. Still waiting for approval

- The nine redirects in section 1.
- The TULSA link in section 5.
- Deployment. These corrections are local.
- Google Search Console, until you ask.
- Business listings, new articles, and author assignment. Those were not changed.
