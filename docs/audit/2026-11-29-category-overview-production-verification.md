# Category overview production verification

**Date:** 29 November 2026, Central Time  
**Site:** https://theurologyplace.com  
**Scope:** Confirm the category overview redesign and navigation change on the deployment that is live now, then remeasure technical SEO and a targeted Lighthouse sample. No patient inquiry was submitted. No Sanity document was written. Google Search Console, DNS, and business listings were not opened. Medical copy and the privacy policy were not edited. The frozen crawler, the supplemental link script, the Phase 8C parser, and the earlier November 29 evidence files were not rewritten.

An earlier pass measured deployment `dpl_5oBQgwVY7esYTxJ83RPaumXy6bh6` at commit `496a99a`. Those evidence files remain. Production has moved since that pass. The measurements below are from the deployment that is aliased to the public domain now.

## 1. Deployment identity

The category overview implementation was already on `main` when this pass started. The working tree was clean. Both remotes, `origin` (`ecalde/the-urology-place-webpage`) and `org` (`theurologyplace/theurologyplace-website`), were at `e3df3db`. No new commit was created. Another push of documentation would start another production deployment.

| Item | Value |
|---|---|
| Production repository | `theurologyplace/theurologyplace-website` (`org` remote) |
| Production branch | `main` |
| Git commit | `e3df3db8788d2ca9e248eb7fe138e0a92b682bd0` |
| Commit message | `Update brachytherapy video and category overview audit addition` |
| Vercel project | `ecaldes-projects/theurologyplace` |
| Deployment ID | `dpl_4De8awbPmQmrbYGSy7Eh13GjCMdm` |
| Deployment URL | https://theurologyplace-1refq1628-ecaldes-projects.vercel.app |
| Created | 29 November 2026, 21:52:14 Central |
| Status | Ready, production |
| Aliases | `https://theurologyplace.com`, `https://www.theurologyplace.com`, `https://theurologyplace.vercel.app` |

The live homepage HTML embeds `dpl_4De8awbPmQmrbYGSy7Eh13GjCMdm`. GitHub recorded the Vercel status as success, “Deployment has completed,” at 21:53 Central.

### Deployment-to-commit mapping

The Vercel build log contains:

`Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: e3df3db)`

The same log reports `Route inventory is up to date.`, `Compiled successfully in 28.7s`, `Generating static pages using 3 workers (79/79)`, and a Ready production deployment. The existing `@sanity/image-url` default-export deprecation warning printed and did not fail the build.

`e3df3db` contains three commits since the pre-redesign production build:

| Commit | Message | What it contains |
|---|---|---|
| `496a99a` | `Fix broken page links` | Category overview pages, navigation change, tests, and the local implementation report |
| `987d8b1` | `Add the brachytherapy comparison video for patients weighing treatment options.` | Brachytherapy page video only |
| `e3df3db` | `Update brachytherapy video and category overview audit addition` | Audit documentation from the earlier verification pass |

The suggested message `feat(ui): redesign category overview pages and improve navigation` was not used. Those commits were already on `main` and already deployed.

### Rollback reference

The production deployment this redesign replaced, recorded while it was the public alias and confirmed again from the deployment history:

| Item | Value |
|---|---|
| Deployment ID | `dpl_DD4jGECnP8DoogKnbxhuFtBjLJRk` |
| Deployment URL | https://theurologyplace-6b0le6b9q-ecaldes-projects.vercel.app |
| Git commit | `7291562970a30a2a56c8671b24327d3d0bf149e0` |
| Commit message | `Add phase8 audit` |
| Build-log mapping | `Cloning github.com/theurologyplace/theurologyplace-website (Branch: main, Commit: 7291562)` |
| Created | 29 November 2026, 15:05:01 Central |

The deployment immediately before the current alias was the brachytherapy video release, `dpl_8QMJedsGgeA1xDbrb843PcdHe1H1`, commit `987d8b1`. No rollback was required.

## 2. Pre-deployment review

At the start of this pass the working tree was clean and matched `e3df3db` on both remotes. The category overview source is the same as `496a99a`: `app/components/category-overview.tsx`, `app/lib/category-cards.ts`, the four category pages, and `app/components/navbar.tsx`. The only application file changed after that commit is `app/men/prostate-cancer/radiation-treatments/brachytherapy/page.tsx`.

The 95 focused tests were run again against this tree because that page changed after the earlier validation:

| Suite | Passed |
|---|---:|
| Category overview | 2 |
| Navigation internal links | 1 |
| Treatment navigation | 5 |
| Appointment consolidation | 4 |
| Structured data | 11 |
| Privacy policy dates | 10 |
| Treatment page template | 13 |
| Contact route | 24 |
| Contact CRM | 25 |
| Total | 95 |

Zero failures. Contact tests used their existing local mocks. No production patient inquiry was submitted.

Local ESLint and a local `npm run build` were not repeated. The category overview files are unchanged since the validation recorded in `docs/audit/2026-11-29-category-overview-implementation.md`. The production build for `e3df3db` ran the route-inventory check and Next.js TypeScript compilation and completed. The archive cold-storage test was not run. It remains outside this change.

## 3. Navigation

Desktop at 1280 pixels, system Chrome. Each category name is an anchor, and the arrow next to it is a separate button. Contact ends at x=1256. The page does not scroll horizontally.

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

The labels “All men's services,” “All women's services,” “Research overview,” and “Resources overview” are absent. A click on the Women link opened `/women`. The open Men panel lists the eleven services and no overview entry. Hovering Prostate Cancer shows TULSA for Prostate. Hovering Radiation Treatments shows Brachytherapy and Rectal Spacer.

Keyboard, with real key input in system Chrome:

- Tab order from the top of the homepage: logo, Home, About Us, then Men, Men menu, Women, Women menu, Clinical Research, and its menu button, then Patient Resources and its menu button.
- Enter on the Women link opened `/women`.
- Enter on the Women menu button opened the panel and left the address at `/`. `aria-expanded` was `true` and the panel display was `block`.
- Enter again closed it. `aria-expanded` was `false` and the panel display was `none`.
- Space opened it. Escape closed it.
- ArrowDown on the Clinical Research link opened the panel and moved focus to Prostate Cancer Studies (`/clinical-research/prostate-cancer-studies`). The address stayed `/`.

Mobile at 390 pixels. The drawer opens from “Toggle navigation menu.” The visible Men arrow is 44 by 44 pixels. A click on that arrow expanded the Men list and left the address at `/`. Enter on the same button expanded it. Space then collapsed it. Choosing the Women link opened `/women`. No overview label is present.

While the pointer remains over a desktop category, the existing hover rule can keep the panel visible after a click has set `aria-expanded` back to `false`. Keyboard activation stays in sync with the panel. Lighthouse accessibility did not flag this.

Screenshots: `docs/audit/evidence/2026-11-30-category-overview-live-screenshots/desktop-nav.png`, `desktop-nav-dropdown.png`, `mobile-nav-open.png`, `mobile-nav-men-expanded.png`.

## 4. Four category pages

Each page has one `h1`, one `main`, and no horizontal overflow at 1280, 768, and 390 pixels. All 30 cards loaded. All 30 card images decoded with a non-zero width. Twenty-nine internal card clicks landed on the card destination. Order Supplements opened `https://www.thorne.com/u/PR144207` in a new tab. A direct request to that URL returned HTTP 200.

| Page | Heading | Cards | Broken images |
|---|---|---:|---:|
| `/men` | Men's Urologic Care | 11 | 0 |
| `/women` | Women's Urologic Care | 5 | 0 |
| `/clinical-research` | Clinical Research | 5 | 0 |
| `/patient-resources` | Patient Resources | 9 | 0 |

The current-category underline is visible. The card grid is three columns at 1280 pixels and one column at 390 pixels. Tablet at 768 pixels did not overflow.

Screenshots are in `docs/audit/evidence/2026-11-30-category-overview-live-screenshots/`.

## 5. TULSA link

On `https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate`, “Learn More Here” is an anchor to `/patient-resources/out-of-town-patients`. It is not `aria-hidden`. On a 390-pixel viewport the control is about 174 by 48 pixels.

- A desktop click in system Chrome opened `/patient-resources/out-of-town-patients`.
- A mobile tap opened the same URL.
- Enter, with the link focused, opened the same URL. Tab reached it after 26 stops from the top of the TULSA page. The same Enter activation was repeated in the IDE browser after the link had focus, and the address became `/patient-resources/out-of-town-patients`.
- A direct request returned HTTP 200 with no redirect.

“Make Appointment” still points at `/men/prostate-cancer/tulsa-for-prostate/contact-us`, which returns HTTP 200 and remains indexable.

Screenshots: `tulsa-out-of-town-desktop.png`, `tulsa-out-of-town-mobile.png`, `out-of-town-after-desktop-click.png`, `out-of-town-after-mobile-click.png`.

## 6. Production SEO

The unchanged `docs/audit/baseline-crawl.py` was run against `https://theurologyplace.com`. Its seed list, thresholds, and scoring were not edited. Raw output was copied to a new file. The Phase 7, Phase 8C, and earlier category-overview evidence files were not overwritten.

`docs/audit/supplemental-internal-links.py` was copied and its output path was pointed at a new file. The script in the repository was not edited. The Phase 7 supplemental file is unchanged.

The Phase 8C production parser was copied and its output path was pointed at a new file. `docs/audit/evidence/2026-11-29-phase-8c-production.json` was not overwritten.

| Measurement | Result |
|---|---:|
| Indexable public pages | 68 |
| Sitemap locations | 68, all apex, all first response 200 |
| Redirected sitemap URLs | 0 |
| Original historical URLs accounted for | 77 (68 indexable + 9 permanent redirects) |
| Permanent appointment redirects | 9, each first status 308, then 200 |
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

`/urolift` and `/low-testosterone` still return 308, then 200, with the query string preserved. `/privacy-policy` still returns 307 to `/patient-resources/privacy-policy-hipaa`, then 200. Contact-form privacy links still point at `/patient-resources/privacy-policy-hipaa`.

Nine developer-domain paths on `https://theurologyplace.vercel.app` still return 308 to the matching apex URL. `robots.txt` still references `Sitemap: https://theurologyplace.com/sitemap.xml`. `/studio` and `/circumcision-photos` remain disallowed. Canonical tags on the measured indexable pages match the apex URLs. No sitemap URL redirected.

The schema.org validator returned an HTML document rather than JSON for the FAQ submissions, so that external parse count is 0. JSON-LD extracted from the pages themselves parsed, with no unparsed blocks. This report does not claim FAQ rich results.

Evidence:

- `docs/audit/evidence/2026-11-30-category-overview-live-crawl.json`
- `docs/audit/evidence/2026-11-30-category-overview-live-links.json`
- `docs/audit/evidence/2026-11-30-category-overview-live-seo.json`

## 7. Performance and accessibility

Google Lighthouse 12.8.2, simulated throttling, categories performance, accessibility, best practices, and SEO. Mobile runs used the default mobile form factor. Desktop runs used `--preset=desktop`. Three mobile runs were taken for each page. The homepage also has three desktop runs. Each category page has one desktop run. Raw runs are summarized in `docs/audit/evidence/2026-11-30-category-overview-live-lighthouse.json`.

There is no production Lighthouse run of these four category pages from before the card layout. The figures below are measurements of the current deployment. They are not a before-and-after for the redesign.

| Page | Form | Runs | Performance | Accessibility | LCP | TBT | CLS | Image transfer | Total transfer |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | Mobile | 3, median | 97 | 100 | 2.6 s | 12 ms | 0 | 377 KiB | 712 KiB |
| `/` | Desktop | 3, median | 100 | 100 | 0.6 s | 0 | 0 | 255 KiB | 590 KiB |
| `/men` | Mobile | 3, median | 97 | 100 | 2.7 s | 43 ms | 0 | 339 KiB | 673 KiB |
| `/men` | Desktop | 1 | 99 | 100 | 1.0 s | 0 | 0 | 311 KiB | 1,121 KiB |
| `/women` | Mobile | 3, median | 96 | 100 | 2.7 s | 15 ms | 0 | 303 KiB | 1,068 KiB |
| `/women` | Desktop | 1 | 100 | 100 | 0.7 s | 0 | 0 | 250 KiB | 1,052 KiB |
| `/clinical-research` | Mobile | 3, median | 96 | 100 | 2.6 s | 70 ms | 0 | 190 KiB | 959 KiB |
| `/clinical-research` | Desktop | 1 | 100 | 100 | 0.6 s | 0 | 0 | 145 KiB | 929 KiB |
| `/patient-resources` | Mobile | 3, median | 96 | 100 | 2.6 s | 78 ms | 0 | 255 KiB | 575 KiB |
| `/patient-resources` | Desktop | 1 | 99 | 100 | 0.9 s | 0 | 0 | 241 KiB | 1,010 KiB |

### Homepage compared with the last production benchmark

The last production Lighthouse benchmark is Phase 6A, deployment `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV`, Lighthouse 12.8.2, simulated throttling, median of three runs. Phase 8C did not repeat Lighthouse, so that Phase 6A sample is the comparable production benchmark. It is an earlier deployment than the rollback commit above.

| Homepage | Phase 6A median | This deployment |
|---|---:|---:|
| Mobile performance | 96 | 97 |
| Mobile accessibility | 100 | 100 |
| Mobile LCP | 2.7 s | 2.6 s |
| Mobile TBT | 87 ms | 12 ms |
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

Women and Clinical Research mobile runs, and every desktop category run, downloaded the existing footer Google Maps iframe. Men and Patient Resources mobile runs did not. That iframe is the existing lazy footer map. It is not a new image from the cards.

The single desktop runs for Men and Patient Resources scored 99. Their LCP values were 1.0 seconds and 0.9 seconds, with total blocking time of 0 and cumulative layout shift of 0. Accessibility was 100. Those are single-run lab figures on pages whose image transfer stayed in the same band as the earlier post-redesign sample. No further optimization was made.

Patient Resources mobile scores were 92, 96, and 97. The median is 96. Image transfer was 255 KiB on all three runs. The 92 came with a 3.3 second LCP; the other two LCP values were 2.6 seconds and 2.5 seconds. That spread is lab variation on a page whose transfer is smaller than the other category pages.

Clinical Research mobile blocking time was 87 ms, 70 ms, and 16 ms. Performance stayed 96 or 97, and image transfer stayed 190 KiB. Cumulative layout shift was 0 on every run. Accessibility was 100 on every run.

## 8. Tests

The 95 focused tests were run again on 29 November 2026 against `e3df3db` and passed, with zero failures in that scope. The production build for this deployment completed, including the route-inventory prebuild and Next.js TypeScript compilation.

## 9. Remaining limitations

- This verification report is local. It was not committed or pushed, so this pass did not start another production deployment.
- The live commit also contains the brachytherapy comparison video. That change is outside the category overview redesign and was already on `main` before this pass.
- External schema.org validation did not return a parseable validator document. Page JSON-LD was parsed locally.
- The supplemental edge count is 8,168, compared with 8,153 in Phase 8C. Unique destinations, broken links, and redirected internal targets did not change.
- Category-page Lighthouse has no pre-redesign production baseline.
- Women, Clinical Research, and the desktop category totals include the existing footer map.
- A desktop click can leave `aria-expanded` false while hover CSS still shows the panel. Keyboard open and close stay aligned with the panel.
- The full historical 96-run Lighthouse benchmark was not repeated.
- The IDE browser’s click focused the category links and “Learn More Here” and opened the desktop menu through hover. Navigation of those client-side links was confirmed with system Chrome clicks and with Enter.
