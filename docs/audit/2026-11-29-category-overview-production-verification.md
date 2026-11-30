# Category overview production verification

**Date:** 29 November 2026, Central Time  
**Site:** https://theurologyplace.com  
**Scope:** Confirm the category overview redesign and navigation change on production, then remeasure technical SEO and a targeted Lighthouse sample. No patient inquiry was submitted. No Sanity document was written. Google Search Console, DNS, and business listings were not opened. Medical copy and the privacy policy were not edited. The frozen crawler, the supplemental link script, and the earlier November 29 reports were not rewritten.

## 1. Deployment identity

The redesign was already committed and pushed to `theurologyplace/theurologyplace-website` `main` before this verification pass. Production had already built that commit. A second commit was not created, because another push to `main` would start another production deployment of the same application.

| Item | Value |
|---|---|
| Production repository | `theurologyplace/theurologyplace-website` (`org` remote) |
| Production branch | `main` |
| Git commit | `496a99a0ace9afc4d56f89bc40711d9a87fe4f69` |
| Commit message | `Fix broken page links` |
| Vercel project | `ecaldes-projects/theurologyplace` |
| Deployment ID | `dpl_5oBQgwVY7esYTxJ83RPaumXy6bh6` |
| Deployment URL | https://theurologyplace-fi7zhnpm9-ecaldes-projects.vercel.app |
| Created | 29 November 2026, 19:30:34 Central |
| Status | Ready, production |
| Aliases | `https://theurologyplace.com`, `https://www.theurologyplace.com`, `https://theurologyplace.vercel.app` |

The live homepage HTML embeds `dpl_5oBQgwVY7esYTxJ83RPaumXy6bh6`.

### Deployment-to-commit mapping

The Vercel build log contains:

`Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: 496a99a)`

The same log reports `Route inventory is up to date.`, `Compiled successfully in 30.2s`, `Generating static pages using 3 workers (79/79)`, and `Build Completed in /vercel/output [46s]`. The existing `@sanity/image-url` default-export deprecation warning printed and did not fail the build.

The suggested message `feat(ui): redesign category overview pages and improve navigation` was not used. The commit that went live already had the message above, and it had already been pushed to both `origin` and `org`.

### Rollback reference

Recorded from the production deployment that this build replaced:

| Item | Value |
|---|---|
| Deployment ID | `dpl_DD4jGECnP8DoogKnbxhuFtBjLJRk` |
| Deployment URL | https://theurologyplace-6b0le6b9q-ecaldes-projects.vercel.app |
| Git commit | `7291562970a30a2a56c8671b24327d3d0bf149e0` |
| Commit message | `Add phase8 audit` |
| Build-log mapping | `Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: 7291562)` |
| Created | 29 November 2026, 15:05:01 Central |
| Status at that time | Ready, previously aliased to the public domain |

No rollback was required.

## 2. Pre-deployment review

At the start of this pass, `main` matched `origin/main` and `org/main` at `496a99a`. That commit contains the category overview component, card data, the four overview pages, the navbar change, the focused tests, and the local implementation report with its local evidence.

The only uncommitted files were the later pre-deployment appendix in `docs/audit/2026-11-29-category-overview-implementation.md`, `docs/audit/evidence/2026-11-29-category-overview-predeploy-seo.json`, and the `predeploy-*.png` screenshots. Those are non-sensitive audit notes. No credentials, environment files, patient records, or application source were waiting to be committed.

Implementation files in the working tree match `496a99a`. They were not modified after the local validation recorded in the implementation report, so that validation was not repeated. It remains: 95 focused tests passed, zero failures in that scope, focused ESLint passed, `npx tsc --noEmit` passed, the route-inventory check passed, and `npm run build` passed. The production build log above is the deployment confirmation of the same route-inventory check and Next.js build. The archive cold-storage test was not run. It remains outside this change.

## 3. Navigation

Desktop at 1280 pixels. Each category name is an anchor, and the arrow next to it is a separate button. Contact ends at x=1256. The page does not scroll horizontally.

| Control | Destination or name | Size |
|---|---|---|
| Men | `/men` | 27 by 40 |
| Men menu | button, `aria-expanded` | 24 by 40 |
| Women | `/women` | 48 by 40 |
| Women menu | button | 24 by 40 |
| Clinical Research | `/clinical-research` | 109 by 40 |
| Clinical Research menu | button | 24 by 40 |
| Patient Resources | `/patient-resources` | 114 by 40 |
| Patient Resources menu | button | 24 by 40 |

The labels “All men's services,” “All women's services,” “Research overview,” and “Resources overview” are absent. The open Men panel lists the eleven services and no overview entry. Prostate Cancer still exposes its nested treatments, including TULSA for Prostate, and Radiation Treatments keeps its own nested control.

Keyboard, with real key input in system Chrome:

- Tab order from the top of the homepage: logo, Home, About Us, then Men, Men menu, Women, Women menu, Clinical Research, and its menu button.
- Enter on the Women link opened `/women`.
- Enter on the Women menu button opened the panel and left the address at `/`. `aria-expanded` was `true` and the panel display was `block`.
- Enter again closed it. `aria-expanded` was `false` and the panel display was `none`.
- Space opened it. Escape closed it.
- ArrowDown on the Clinical Research link opened the panel and moved focus to Prostate Cancer Studies (`/clinical-research/prostate-cancer-studies`). The address stayed `/`.

Mobile at 390 pixels. The drawer opens from “Toggle navigation menu.” The visible Men arrow is 44 by 44 pixels. Enter on that arrow expanded the Men list and left the address at `/`. Space then collapsed it. Choosing the Women link opened `/women`. Nested Prostate Cancer and Radiation Treatments controls are separate buttons. No overview label is present.

While the pointer remains over a desktop category, the existing hover rule can keep the panel visible after a click has set `aria-expanded` back to `false`. Keyboard activation stays in sync with the panel. Lighthouse accessibility did not flag this.

Screenshots: `docs/audit/evidence/2026-11-29-category-overview-production-screenshots/desktop-nav.png`, `desktop-nav-dropdown.png`, `mobile-nav-open.png`, `mobile-nav-men-expanded.png`.

## 4. Four category pages

Each page has one `h1`, one `main`, and no horizontal overflow at 1280, 768, and 390 pixels. All 30 cards loaded. All 30 card images decoded with a non-zero width. Twenty-nine internal card clicks landed on the card destination. Order Supplements opened `https://www.thorne.com/u/PR144207` in a new tab. A direct request to that URL returned HTTP 200.

| Page | Heading | Cards | Broken images |
|---|---|---:|---:|
| `/men` | Men's Urologic Care | 11 | 0 |
| `/women` | Women's Urologic Care | 5 | 0 |
| `/clinical-research` | Clinical Research | 5 | 0 |
| `/patient-resources` | Patient Resources | 9 | 0 |

Desktop card images were requested at `w=384`. The current-category underline is visible. The card grid is three columns at 1280 pixels and one column at 390 pixels. Tablet at 768 pixels did not overflow.

Screenshots are in `docs/audit/evidence/2026-11-29-category-overview-production-screenshots/`.

## 5. TULSA link

On `https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate`, “Learn More Here” is an anchor to `/patient-resources/out-of-town-patients`. It is not `aria-hidden`. On a 390-pixel viewport the control is about 174 by 48 pixels.

- A desktop click opened `/patient-resources/out-of-town-patients`.
- A mobile tap opened the same URL.
- Enter, with the link focused, opened the same URL.
- A direct request returned HTTP 200 with no redirect.

“Make Appointment” still points at `/men/prostate-cancer/tulsa-for-prostate/contact-us`, which returns HTTP 200 and remains indexable.

Screenshots: `tulsa-out-of-town-desktop.png`, `tulsa-out-of-town-mobile.png`, `out-of-town-after-desktop-click.png`, `out-of-town-after-mobile-click.png`.

## 6. Production SEO

The unchanged `docs/audit/baseline-crawl.py` was run against `https://theurologyplace.com`. Its seed list, thresholds, and scoring were not edited. Raw output was copied to a new file. The Phase 7 and Phase 8C evidence files were not overwritten.

`docs/audit/supplemental-internal-links.py` was run against that new crawl output. The script file was not edited. Results were written to a new file. The Phase 7 supplemental file is unchanged.

The Phase 8C production parser was run with the same measurement rules. Its output path was redirected so `docs/audit/evidence/2026-11-29-phase-8c-production.json` was not overwritten.

| Measurement | Result |
|---|---:|
| Indexable public pages | 68 |
| Sitemap locations | 68, all apex, all first response 200 |
| Redirected sitemap URLs | 0 |
| Original historical URLs accounted for | 77 (68 indexable + 9 permanent redirects) |
| Permanent appointment redirects | 9, each first status 308 |
| Unlinked public pages | 0 |
| Broken internal links | 0 |
| Internal edges tested | 8,168 |
| Unique internal destinations | 68 |
| Internal targets whose first response redirects | 0 |
| Long titles | 0 |
| Long descriptions | 0 |
| Missing or duplicate titles or descriptions | 0 |
| Shared main headings | 0 |
| Pages with more than one H1, or with none | 0 |
| Structured data on indexable pages | 68 of 68 |
| JSON-LD blocks on indexable pages | 136 |
| FAQPage pages | 16 |
| FAQ question-and-answer entries | 104 |
| Developer-domain anchors | 0 |

The internal-edge count is 8,168. Phase 8C recorded 8,153. The unique destination count is still 68, and none of those destinations redirect or fail. The additional edges are crawlable card links on the four overview pages.

`/urolift` and `/low-testosterone` still return 308, then 200, with the query string preserved. `/privacy-policy` still returns 307 to `/patient-resources/privacy-policy-hipaa`, then 200. Contact-form privacy links still point at `/patient-resources/privacy-policy-hipaa`. The UroLift article still links to `/men/enlarged-prostate/urolift`. The testosterone article still links to `/men/low-testosterone`.

Nine developer-domain paths on `https://theurologyplace.vercel.app` still return 308 to the matching apex URL. `robots.txt` still references `Sitemap: https://theurologyplace.com/sitemap.xml`. `/studio` and `/circumcision-photos` remain disallowed and `noindex`. Canonical tags on the measured indexable pages match the apex URLs. No sitemap URL redirected.

The schema.org validator returned an HTML document rather than JSON for the 16 FAQ submissions, so that external parse count is 0. JSON-LD extracted from the pages themselves parsed, with no unparsed blocks. This report does not claim FAQ rich results.

Evidence:

- `docs/audit/evidence/2026-11-29-category-overview-production-crawl.json`
- `docs/audit/evidence/2026-11-29-category-overview-production-links.json`
- `docs/audit/evidence/2026-11-29-category-overview-production-seo.json`

## 7. Performance and accessibility

Google Lighthouse 12.8.2, simulated throttling, categories performance, accessibility, best practices, and SEO. Mobile runs used the default mobile form factor. Desktop runs used `--preset=desktop`. Three mobile runs were taken for each page. The homepage also has three desktop runs. Each category page has one desktop run. Raw runs are summarized in `docs/audit/evidence/2026-11-29-category-overview-production-lighthouse.json`.

There is no production Lighthouse run of these four category pages from before the card layout. The figures below are after-only measurements. They are not a before-and-after for the redesign.

| Page | Form | Runs | Performance | Accessibility | LCP | TBT | CLS | Image transfer | Total transfer |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | Mobile | 3, median | 97 | 100 | 2.6 s | 9 ms | 0 | 377 KiB | 712 KiB |
| `/` | Desktop | 3, median | 100 | 100 | 0.6 s | 0 | 0 | 255 KiB | 590 KiB |
| `/men` | Mobile | 3, median | 96 | 100 | 2.8 s | 34 ms | 0 | 339 KiB | 673 KiB |
| `/men` | Desktop | 1 | 100 | 100 | 0.7 s | 0 | 0 | 311 KiB | 1,121 KiB |
| `/women` | Mobile | 3, median | 97 | 100 | 2.7 s | 84 ms | 0 | 303 KiB | 1,068 KiB |
| `/women` | Desktop | 1 | 100 | 100 | 0.7 s | 0 | 0 | 250 KiB | 1,052 KiB |
| `/clinical-research` | Mobile | 3, median | 96 | 100 | 2.7 s | 19 ms | 0 | 190 KiB | 959 KiB |
| `/clinical-research` | Desktop | 1 | 100 | 100 | 0.7 s | 0 | 0 | 145 KiB | 929 KiB |
| `/patient-resources` | Mobile | 3, median | 93 | 100 | 3.2 s | 50 ms | 0 | 255 KiB | 575 KiB |
| `/patient-resources` | Desktop | 1 | 100 | 100 | 0.8 s | 0 | 0 | 241 KiB | 1,010 KiB |

### Homepage compared with the last production benchmark

The last production Lighthouse benchmark is Phase 6A, deployment `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV`, Lighthouse 12.8.2, simulated throttling, median of three runs. Phase 8C did not repeat Lighthouse, so that Phase 6A sample is the comparable production benchmark. It is an earlier deployment than the rollback commit above.

| Homepage | Phase 6A median | This deployment |
|---|---:|---:|
| Mobile performance | 96 | 97 |
| Mobile accessibility | 100 | 100 |
| Mobile LCP | 2.7 s | 2.6 s |
| Mobile TBT | 87 ms | 9 ms |
| Mobile CLS | 0 | 0 |
| Mobile image transfer | 379 KiB | 377 KiB |
| Desktop performance | 100 | 100 |
| Desktop accessibility | 100 | 100 |
| Desktop LCP | 0.6 s | 0.6 s |
| Desktop TBT | 0 | 0 |
| Desktop CLS | 0 | 0 |
| Desktop image transfer | 257 KiB | 255 KiB |

Homepage image transfer and LCP stayed in the same band. Accessibility stayed 100. There is no material homepage regression under this configuration.

### Category pages

Women and Clinical Research mobile runs, and every desktop category run, downloaded the existing footer Google Maps iframe, about 450 KiB. Men and Patient Resources mobile runs did not. That iframe is the existing lazy footer map. It is not a new image from the cards.

Patient Resources mobile is the lowest median, 93, with LCP 3.2 seconds and total blocking time 50 milliseconds. The three performance scores were 93, 92, and 97, and the three LCP values were 3.2 seconds, 3.4 seconds, and 2.6 seconds. Image transfer stayed about 255 KiB on all three runs. That spread is lab variation on a page whose transfer is smaller than the other category pages. No further optimization was made.

Cumulative layout shift was 0 on every run. Accessibility was 100 on every run.

## 8. Tests

The 95 focused tests, ESLint, TypeScript, route inventory, and local production build recorded in `docs/audit/2026-11-29-category-overview-implementation.md` were not repeated. The implementation files have not changed since that validation. The production build for `496a99a` completed, including the route-inventory prebuild.

## 9. Remaining limitations

- The live commit message is `Fix broken page links`. The verification report and the pre-deployment appendix are still local. They were not pushed, so this pass did not start a second production deployment.
- External schema.org validation did not return a parseable validator document. Page JSON-LD was parsed locally.
- The supplemental edge count is 8,168, compared with 8,153 in Phase 8C. Unique destinations, broken links, and redirected internal targets did not change.
- Category-page Lighthouse has no pre-redesign production baseline.
- Women, Clinical Research, and the desktop category totals include the existing footer map.
- A desktop click can leave `aria-expanded` false while hover CSS still shows the panel. Keyboard open and close stay aligned with the panel.
- The full historical 96-run Lighthouse benchmark was not repeated.
