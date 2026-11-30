# Category overview redesign and navigation — local implementation report

Date: 29 November 2026

This report covers the local usability and design enhancement only. It does not replace the Phase 8C production verification or any earlier audit. Nothing in this change was committed, pushed, or deployed.

Local measurements below were taken against `npx next start -H 127.0.0.1 -p 3030` after `npm run build`. They are not a new production crawl.

## A. Navigation

### Previous behavior

`SITE_NAV_ITEMS` in `app/lib/site-nav.ts` already pointed Men, Women, Clinical Research, and Patient Resources at `/men`, `/women`, `/clinical-research`, and `/patient-resources`. The desktop and mobile menus rendered each category name as one button that only opened the submenu. A second link inside each submenu (“All men's services”, “All women's services”, “Research overview”, “Resources overview”) pointed at the same four URLs. Those labels were navigation text, not separate pages.

### Updated behavior

The category name is a server-rendered anchor. The adjacent control is a separate `button type="button"`. Neither element is nested inside the other.

| Label | Destination |
|---|---|
| Men | `/men` |
| Women | `/women` |
| Clinical Research | `/clinical-research` |
| Patient Resources | `/patient-resources` |

The four overview labels were removed from the dropdowns. Hover still opens a desktop submenu. Nested treatment flyouts remain. The current category keeps its underline. Closed desktop panels stay `hidden` except while hovered or expanded. The closed mobile drawer stays `aria-hidden` and `inert`.

Desktop arrow buttons are named “Men menu”, “Women menu”, “Clinical Research menu”, and “Patient Resources menu”. Each has `aria-haspopup`, `aria-expanded`, and `aria-controls`. After the first browser pass, those buttons measured about 16 by 40 pixels and failed the 24-pixel target-size check. They are now 24 by 40 pixels. The desktop nav gap was reduced by 4 pixels so the row still fits. At a 1280-pixel viewport the Contact control ends at x=1256 and the page does not scroll horizontally.

Mobile category links use a 44-pixel-tall flexible target. The arrow is a separate 44 by 44 pixel button. Choosing a category link closes the drawer.

### Interaction results

- Desktop: the category name is a link. Activating Women navigated to `/women`. The Men arrow opened the service list, including nested arrows for Prostate Cancer, Enlarged Prostate, Bladder Cancer, and Male Sexual Dysfunction. “All men's services” was absent. Escape and ArrowDown handling on the link and button is unchanged.
- Mobile at 390 pixels: the drawer opens from the hamburger. Men is a link and the arrow expands the same service list with separate nested controls. No overview label is present.
- Tablet at 768 pixels: the site’s existing `lg` breakpoint still uses the mobile drawer. The card grid is two columns. The page does not overflow.
- Keyboard: category links and arrow buttons are separate tab stops in the server-rendered header. Link keys are not used to toggle the menu except the existing ArrowDown and Escape behavior. The browser automation’s synthetic Tab and Enter events do not invoke the browser’s default focus movement or link activation, so those two keys were confirmed from the control types, tab order, and accessible names rather than from a synthesized key default action.
- Crawlable HTML: each of the four category hrefs is present twice in the server-rendered navbar, once for desktop and once for mobile. The unit test asserts the anchor is immediately followed by the button and that no `href="#"` remains.

## B. Overview pages

All four pages use `CategoryOverview` and the existing hero utilities, appointment button, container width, and brand type. Destinations and titles come from `SITE_NAV_ITEMS`. Descriptions are shortened from the published pages. Cards are one semantic link each, with a 3:2 image, title, short description, and “Learn more”. The grid is one column, two columns from the `sm` breakpoint, and three columns from `lg`. Images use `next/image` with `sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"` and the existing quality setting. Cards below the hero are lazy-loaded. The browser requested card widths such as `w=384` on desktop and `w=750` on a 2x mobile run, not the original 2880-pixel hero files.

Accessible names include the visible title, description, and “Learn more”. An earlier `aria-labelledby` limited the name to the title and failed the label-content-name check. That attribute was removed.

### Men — `/men`

Hero heading: “Men's Urologic Care”. Eleven cards, all using the destination hero.

| Card | Destination | Image |
|---|---|---|
| Men's Wellness | `/men/mens-wellness` | `/images/men/MenWellness.jpg` |
| Vasectomy | `/men/vasectomy` | `/images/vasectomy/photo-1449177009399-be6867ef0505-2880w.jpg` |
| Prostate Cancer | `/men/prostate-cancer` | `/images/prostate cancer/OR+PICTURE-2880w.JPG` |
| Enlarged Prostate | `/men/enlarged-prostate` | `/images/enlarged prostate/sunset.avif` |
| Bladder Cancer | `/men/bladder-cancer` | `/images/bladder cancer/Blog_Post-Bladder_Cancer.webp` |
| Adult Circumcision | `/men/adult-circumcision` | `/images/adult circumcision/couple_smiling-2880w.jpg` |
| Hematuria | `/men/hematuria` | `/images/men/pexels-photo-2280547-2880w.jpeg` |
| Low Testosterone | `/men/low-testosterone` | `/images/hormone replacement therapy/photo-1491582990992-68ec88e070a3-2880w.jpg` |
| Male Sexual Dysfunction | `/men/male-sexual-dysfunction` | `/images/male sexual dysfunction/photo-1525206809752-65312b959c88-2880w.jpg` |
| Urinary Incontinence | `/men/urinary-incontinence` | `/images/urinary incontinence/photo-1501527022782-000a8cd28122-2880w.jpg` |
| Kidney Stones | `/men/kidney-stones` | `/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg` |

Nested treatments stay in the menu. The public circumcision card uses the existing public couple photo, not the restricted gallery. Local browser check: 11 images, 0 broken, one h1, no horizontal overflow.

Screenshots: `docs/audit/evidence/2026-11-29-category-overview-screenshots/men-desktop.png`, `men-desktop-cards.png`, `men-mobile.png`.

### Women — `/women`

Hero heading: “Women's Urologic Care”. Five cards, all using the destination hero. Bulkamid’s hero is the clinic building photo, so that card uses the same file and is still counted as hero reuse.

| Card | Destination | Image |
|---|---|---|
| Hematuria | `/women/hematuria` | `/images/men/pexels-photo-2280547-2880w.jpeg` |
| Emsella for Incontinence | `/women/emsella-for-incontinence` | `/images/emsella for incontinence/photo-1488778578932-0f84d315fcae-2880w.jpg` |
| Bulkamid for Stress Incontinence | `/women/bulkamid-for-stress-incontinence` | `/images/branding/TheUrologyPlaceBuilding.avif` |
| Hormone Replacement Therapy | `/women/hormone-replacement-therapy` | `/images/hormone replacement therapy/photo-1491582990992-68ec88e070a3-2880w.jpg` |
| Kidney Stones | `/women/kidney-stones` | `/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg` |

Local browser check: 5 images, 0 broken. Tablet layout is two columns.

Screenshots: `women-desktop.png`, `women-mobile.png`, `women-tablet.png`.

### Clinical Research — `/clinical-research`

Hero heading: “Clinical Research”. Five cards, all using the destination hero. The previous extra `<main>` inside the page was removed because the root layout already supplies one.

| Card | Destination | Image |
|---|---|---|
| Prostate Cancer Studies | `/clinical-research/prostate-cancer-studies` | `/images/prostate cancer studies/photo-1522308300961-fdb949cac8aa-58602788-2880w.png` |
| Bladder Cancer Studies | `/clinical-research/bladder-cancer-studies` | `/images/bladder cancer/Blog_Post-Bladder_Cancer.webp` |
| Urinary Incontinence Studies | `/clinical-research/urinary-incontinence-studies` | `/images/overactive bladder studies/pexels-photo-1705093-2880w.jpeg` |
| Benign Prostatic Hyperplasia (BPH) Studies | `/clinical-research/bph-studies` | `/images/bph studies/pexels-photo-4194857-2880w.jpeg` |
| Hypertension Studies | `/clinical-research/hypertension-studies` | `/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg` |

Hypertension studies already use the kidney-stone photo as their page hero. Local browser check: 5 images, 0 broken.

Screenshots: `clinical-research-desktop.png`, `clinical-research-mobile.png`.

### Patient Resources — `/patient-resources`

Hero heading: “Patient Resources”. Nine cards. Seven reuse the destination hero. Blog and Order Supplements have no suitable destination hero and use `/images/branding/TheUrologyPlaceBuilding.avif`. Order Supplements remains an external link to the existing Thorne dispensary URL and includes “opens in a new tab” in the accessible name.

| Card | Destination | Hero reuse |
|---|---|---|
| Contact Us | `/patient-resources/contact-us` | Yes, clinic building |
| Physician Referral | `/patient-resources/physician-referral` | Yes |
| Patient Portal | `/patient-resources/patient-portal` | Yes |
| Insurance | `/patient-resources/insurance` | Yes |
| Out of Town Patients | `/patient-resources/out-of-town-patients` | Yes, `plane.jpg` |
| Blog | `/patient-resources/blog` | Fallback, clinic building |
| Order Supplements | `https://www.thorne.com/u/PR144207` | Fallback, clinic building |
| Appointment Policy | `/patient-resources/appointment-policy` | Yes |
| Privacy Policy HIPAA | `/patient-resources/privacy-policy-hipaa` | Yes |

Local browser check: 9 images, 0 broken. The previous extra `<main>` was removed.

Screenshots: `patient-resources-desktop.png`, `patient-resources-mobile.png`.

### Shared screenshots

- Desktop navigation: `desktop-nav.png`
- Desktop category dropdown: `desktop-nav-dropdown.png`
- Mobile drawer: `mobile-nav-open.png`
- Mobile Men submenu: `mobile-nav-men-expanded.png`

## C. Route cleanup

The four dropdown overview labels pointed at the existing category pages. No separate overview URL, source file, sitemap entry, or redirect was found. No page file was deleted. No redirect was added. The four category pages remain the canonical overview pages. Route inventory check during `npm run build` reported “Route inventory is up to date.” `npm run routes:generate` was not required.

No newly discovered redundant URL needs approval.

## D. TULSA out-of-town link

`app/components/tulsa-for-prostate-page-content.tsx` already renders “Learn More Here” as a Next.js `Link` to `/patient-resources/out-of-town-patients`. The component was not changed.

The nonfunctional behavior was not reproduced on the current source, on the local production build, or on the earlier production click in this session.

Local rendered control:

- href: `/patient-resources/out-of-town-patients`
- Not `aria-hidden`, not inside an inert parent, `pointer-events: auto`
- Hit testing returns the anchor itself
- Mobile size about 174 by 48 pixels
- Desktop and mobile clicks both landed on `/patient-resources/out-of-town-patients`
- Destination title: “Out-of-Town Urology Patients in San Antonio | The Urology Place”
- `curl` status: 200, no redirect
- `/men/prostate-cancer/tulsa-for-prostate/contact-us` remains 200 and indexable

The link is the next tab stop after “Make Appointment”. The browser driver’s synthetic Tab and Enter events do not trigger the user agent’s default focus movement or link activation, so a synthesized Enter press did not navigate. The control is a native anchor with no key handler that would block Enter.

Screenshots: `tulsa-out-of-town-desktop.png`, `tulsa-out-of-town-mobile.png`, `out-of-town-after-desktop-click.png`, `out-of-town-after-mobile-click.png`.

## E. SEO regression verification

Phase 8C figures are the published production benchmark. “After enhancement” figures are from the local production server using the same Phase 8C analyzer with the origin pointed at `http://127.0.0.1:3030`. The analyzer file and the historical production JSON were not modified. Output: `docs/audit/evidence/2026-11-29-category-overview-local.json`.

The schema.org validator was not given localhost URLs. JSON-LD counts below were parsed from the local HTML. External validator confirmation of this build was not repeated.

| Measurement | Phase 8C production | Local after enhancement |
|---|---:|---:|
| Indexable public pages | 68 | 68 |
| Original historical URLs accounted for | 77 | 77 (68 indexable + 9 permanent redirects) |
| Permanent appointment redirects | 9 | 9, each first status 308 |
| Unlinked public pages | 0 | 0 |
| Broken internal links within measured scope | 0 | 0 |
| Redirected sitemap URLs | 0 | 0 |
| Missing or duplicate metadata | 0 | 0 |
| Long titles | 0 | 0 |
| Long descriptions | 0 | 0 |
| Shared main headings | 0 | 0 |
| Structured data coverage | 68 of 68 | 68 of 68 |
| JSON-LD blocks | 136 | 136 |
| FAQPage coverage | 16 pages | 16 pages |
| FAQ question-and-answer entries | 104 | 104 |

A separate local check fetched the 68 sitemap pages and requested every unique internal `href` path. It found 75 unique internal paths, 0 responses of 400 or higher, and 0 linked paths whose first response is a redirect. That check is narrower than the earlier 8,153-edge production supplemental crawl. It is recorded in `docs/audit/evidence/2026-11-29-category-overview-local-links.json`.

Legacy `/urolift` and `/low-testosterone` still return 308 and then 200 with the query preserved. `/privacy-policy` still returns 307 and then 200. Those results are in the local Phase 8C JSON.

Category canonicals, titles, descriptions, Open Graph, Twitter, breadcrumbs, and existing structured-data types were left on the existing metadata helpers. No new structured-data type was added for the cards.

## F. Performance

There is no local Lighthouse run of the four category pages from before this redesign, so these figures are after-only measurements of the new build. They are not a claim that the pages are faster or slower than the previous design or than production.

Google Lighthouse 12.8.2, local `next start` on port 3030:

| Run | Performance | Accessibility | LCP | CLS | Total transfer |
|---|---:|---:|---:|---:|---:|
| `/men` mobile, before the final target-size fix | 96 | 100 | 2.7 s | 0 | 621 KiB |
| `/men` desktop, before the final target-size fix | 100 | 96 | 0.7 s | 0 | 1,038 KiB |
| `/men` desktop, after the fix | 100 | 100 | 0.6 s | 0 | 1,037 KiB |
| `/` mobile, current shared navigation | 91 | 100 | 3.5 s | 0 | 738 KiB |

The first desktop accessibility score of 96 came from two issues introduced by this work: card accessible names that omitted visible text, and desktop arrow buttons under 24 pixels. Both were corrected. The repeat desktop run scored 100 and 100, with no failing accessibility audits.

On the mobile `/men` run, Lighthouse recorded 8 image responses totaling about 182 KiB. Cards use lazy loading, so that run did not download every card. The selected optimizer widths were card-sized (`w=750` at the mobile device scale, `w=384` in the desktop browser), not the full hero files. CLS was 0 on every run. No new JavaScript dependency was added. The navbar remains the existing client component.

Homepage mobile performance of 91 and LCP of 3.5 seconds is a current-build check of the shared header. It is not a before-and-after comparison.

## G. Technical validation

### Files created

- `app/components/category-overview.tsx`
- `app/lib/category-cards.ts`
- `scripts/category-overview.test.tsx`
- `docs/audit/2026-11-29-category-overview-implementation.md`
- `docs/audit/evidence/2026-11-29-category-overview-local.json`
- `docs/audit/evidence/2026-11-29-category-overview-local-links.json`
- `docs/audit/evidence/2026-11-29-category-overview-screenshots/`

### Files modified

- `app/components/navbar.tsx`
- `app/men/page.tsx`
- `app/women/page.tsx`
- `app/clinical-research/page.tsx`
- `app/patient-resources/page.tsx`
- `scripts/nav-internal-links.test.tsx`
- `scripts/treatment-nav.test.ts`
- `scripts/appointment-consolidation.test.ts`

### Files deleted

None.

### Tests

95 tests passed, 0 failed:

| Suite | Passed |
|---|---:|
| Appointment consolidation | 4 |
| Category overview | 2 |
| Navigation internal links | 1 |
| Treatment navigation | 5 |
| Structured data | 11 |
| Privacy policy dates | 10 |
| Treatment page template | 13 |
| Contact route | 24 |
| Contact CRM | 25 |

No production patient inquiry was submitted. Contact tests used their existing local mocks.

- ESLint on the changed component and category test files: passed.
- `npx tsc --noEmit`: passed.
- Route inventory: `prebuild` check passed. No generation step was required.
- `npm run build`: passed, including the route-inventory safeguard.

### Known unrelated issues

- `@sanity/image-url` still prints its default-export deprecation warning during tests and build.
- The archive cold-storage test was not run. It remains outside this change.

### Deployment readiness

The local production build, browser pass, SEO reconciliation, and tests are complete. The work is ready for visual review. It is not committed or deployed.

## H. Outstanding decisions

- No separate redundant overview URL needs approval.
- No destination needs a newly approved photograph. Blog and Order Supplements use the existing clinic building image because those destinations do not have a suitable hero.
- Performance before-and-after against the previous category-page design was not measured locally. The homepage mobile Lighthouse result is a current-build observation, not a controlled regression delta.
- Synthetic Tab and Enter in this browser driver do not invoke the browser’s default actions. Real pointer activation of the TULSA link was verified on desktop and mobile.
- External schema.org validation was not repeated against localhost.
- No issue found here blocks a later deployment once the visual review is approved.

## I. Pre-deployment verification

Date: 29 November 2026. Same local production server, `http://127.0.0.1:3030`, after the final build. Google Lighthouse 12.8.2, simulated throttling, performance and accessibility only. Mobile runs used `--form-factor=mobile --screenEmulation.mobile=true`. Desktop runs used `--preset=desktop`. These settings match the earlier Men and homepage runs in section F.

This pass did not commit, push, or deploy. It is waiting for visual review and deployment approval.

### Performance

Category pages below are one run each. The homepage figure is the median of three runs. All three homepage runs scored 91, with LCP of 3,455 ms, 3,457 ms, and 3,458 ms, and total blocking time of 10 ms, 12 ms, and 13 ms.

These numbers describe this computer running `next start`. They are not a comparison with the 29 November production medians. Production was Vercel, a different machine, and a median of three runs per page. A local score of 91 does not mean the live homepage moved from its production median of 96.

| Page | Form | Performance | Accessibility | LCP | TBT | CLS | Transfer |
|---|---|---:|---:|---:|---:|---:|---:|
| `/` median of 3 | Mobile | 91 | 100 | 3.5 s | 12 ms | 0 | 738 KiB |
| `/men` this session | Mobile | 90 | 100 | 3.6 s | 31 ms | 0 | 620 KiB |
| `/women` | Mobile | 95 | 100 | 2.9 s | 44 ms | 0 | 1,051 KiB |
| `/clinical-research` | Mobile | 92 | 100 | 3.3 s | 10 ms | 0 | 997 KiB |
| `/patient-resources` | Mobile | 93 | 100 | 3.2 s | 14 ms | 0 | 535 KiB |
| `/women` | Desktop | 100 | 100 | 0.7 s | 0 | 0 | 992 KiB |
| `/clinical-research` | Desktop | 100 | 100 | 0.7 s | 0 | 0 | 954 KiB |
| `/patient-resources` | Desktop | 100 | 100 | 0.7 s | 0 | 0 | 940 KiB |

The earlier `/men` desktop run, taken on this same server after the final build, remains 100 performance, 100 accessibility, 0.6 s LCP, and 1,037 KiB. It was not repeated in this pass.

### Shared navigation

First-party script transfer on the current mobile runs stayed in a narrow band: homepage 168 KiB, Patient Resources 167 KiB, Women 167 KiB, Clinical Research 170 KiB, and Men 176 KiB. The homepage median matches the earlier local homepage run of 91, 3.5 s LCP, and about 14 ms blocking time. The header is present on all of these pages, and the script weight did not grow beyond that band.

Women and Clinical Research also downloaded the existing footer Google Maps iframe, about 447 KiB, because those shorter pages brought the footer into the Lighthouse trace. That iframe is `ClinicMapEmbed` in the footer, with `loading="lazy"`. It is not part of the navigation change. Patient Resources and the homepage did not download it in these runs. Desktop still scored 100 with the map included.

The Men mobile score in this session was 90, against 96 on the earlier single run. Image transfer stayed about 278 KiB and script transfer stayed about 176 KiB. LCP moved from 2.7 s to 3.6 s. That is single-run lab variation, not a larger navigation download. CLS stayed 0, and accessibility stayed 100, on every run in this pass.

### Pages and images

All four pages use the same building hero, appointment button, section heading, card chrome, and “Learn more” line. Desktop at 1,280 pixels is three columns of about 352 pixels. Mobile at 390 pixels is one column of about 342 pixels. Each page has one `h1` and does not scroll horizontally. Current-category underlines are visible. Screenshots: `docs/audit/evidence/2026-11-29-category-overview-screenshots/predeploy-*.png`.

The hero is the existing clinic AVIF, 103,117 bytes on disk, used as a CSS background on all four pages. Cards are `next/image`, lazy, with `sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"`. Cold Lighthouse loads requested `w=750` on mobile and `w=384` on desktop. A full scroll in Chrome displayed the cards at about 350 pixels on desktop and 340 pixels on a 390-pixel phone, from those resized files. No card requested its original wide source file. The largest cold mobile card in this pass was the Emsella photo at about 73 KiB for `w=750`.

### Keyboard

Playwright drove system Chrome with real key input, which moves focus and activates links and buttons. The IDE browser’s synthetic Tab and Enter still do not.

Desktop, from the top of the homepage: Men, Women, Clinical Research, and Patient Resources are each a link immediately followed by its menu button. Enter on the Women link opened `/women`. Enter on the Women menu button opened the panel and left the address at `/`. Escape closed it. ArrowDown on the Women link opened the panel and moved focus to a link inside it.

Mobile at 390 pixels: Enter on “Toggle navigation menu” opened the drawer. Each of the four category links was the tab stop immediately before its menu button. Enter on the Women link opened `/women`. Enter on the Men menu button expanded the Men submenu and left the address at `/`.

On `/men/prostate-cancer/tulsa-for-prostate`, Tab reached “Learn More Here” (`/patient-resources/out-of-town-patients`) after 22 stops. The stop immediately before it was the video iframe. Enter opened `/patient-resources/out-of-town-patients`.

### SEO

The Phase 8C analyzer was run again against this server, without modifying the analyzer. Output: `docs/audit/evidence/2026-11-29-category-overview-predeploy-seo.json`. Compared with `2026-11-29-category-overview-local.json`:

| Measurement | Result |
|---|---:|
| Indexable public pages | 68, same path list |
| Unlinked public pages | 0 |
| Long, missing, or duplicate titles | 0 |
| Long, missing, or duplicate descriptions | 0 |
| Shared main headings | 0 |
| Pages with structured data | 68 |
| JSON-LD blocks | 136 |
| FAQ pages / questions | 16 / 104 |
| Appointment redirects | 9, each 308 then 200 |
| `/urolift` and `/low-testosterone` | 308, then 200, query preserved |
| `/privacy-policy` | 307, then 200 |

`https://theurologyplace.vercel.app` still returns 308 to `theurologyplace.com` for the nine paths checked earlier, including `/`, `/sitemap.xml`, and `/robots.txt`. The external schema.org validator was not given localhost URLs. JSON-LD counts were parsed from the local HTML.

### Remaining limitations

- Local Lighthouse and the 29 November production medians are different environments. They should not be read as a before-and-after.
- Women, Clinical Research, Patient Resources, and the current Men mobile figure are single runs. Only the homepage mobile score is a three-run median.
- There is still no local Lighthouse run of the category pages from before the card layout, so the card design itself has no paired speed delta.
- Women and Clinical Research transfer totals include the existing footer map.
- Button activation was confirmed with Enter. Space was not pressed as a separate test.
- External schema.org validation was not repeated.
