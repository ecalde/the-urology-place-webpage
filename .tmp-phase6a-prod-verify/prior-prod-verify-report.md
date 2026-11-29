### Phase 6A — Final Production Results

**Verification date:** 29 November 2026 (CT)  
**Live deployment ID (from production HTML/asset URLs):** `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV`  
**Local git HEAD (pushed):** `4a1427ee2f8feb726193eff3d1007934c2ecec53` — *optimize image delivery and improve website accessibility*  
**Independent Vercel API commit match for that deployment:** **not obtained** (shell network blocked; see limitations)

Production is serving that deployment ID on https://theurologyplace.com. That confirms the live deployment identity; it does **not** independently prove the Vercel metadata commit SHA equals `4a1427e` without the Vercel API.

---

### Lighthouse laboratory status (blocking)

| Required runs | Completed valid JSON | Failed / malformed | Missing |
|---|---:|---:|---:|
| 48 (8 pages × mobile/desktop × 3) | **0** | 0 counted as success | **48** |

`/tmp/phase6a-prod-verify/lh/` is empty. Trial runs failed with Chrome launcher error: `waiting for dynamic debugging port`. Cursor sandbox still returns `403` on CONNECT for production and never elevates `required_permissions: ["all"]` in this session.

**Therefore:** no Phase 6–comparable Lighthouse 12.8.2 three-run medians for Performance / Accessibility / Best Practices / SEO, LCP, FCP, TTFB, TBT, CLS, or LH `network-requests` image totals. Prior local Phase 6A scores are **not** substituted. These are laboratory measurements only—not real-user Core Web Vitals.

---

### Scorecard (completed vs blocked)

| Measurement | Phase 6 production baseline | Current production result | Change |
|---|---|---|---|
| Homepage mobile performance | 76 | **Not measured** (sandbox/Chrome) | — |
| Homepage desktop performance | 99 | **Not measured** | — |
| Homepage accessibility (Lighthouse) | 91 | **Not measured** | — |
| Homepage mobile LCP | 7.65 s | **Not measured** | — |
| Homepage mobile image transfer (LH) | 3,757,995 bytes | **Not measured** | — |
| Homepage announcement image transfer | ~2.62 MB | **~2.15 MB** (direct fetch of 7 slide images; not LH transferSize) | Approx. −0.47 MB (method differs from LH) |
| UroLift article mobile performance | 77 | **Not measured** | — |
| UroLift article mobile LCP | 6.14 s | **Not measured** | — |
| UroLift article mobile image transfer (LH) | 714,579 bytes | **Not measured**; Sanity hero probe **~12.7–13.9 KB AVIF** | Large reduction on hero asset (probe, not LH total) |
| Footer text contrast | 4.34:1 | **≥6.92:1** meaningful text (`text-slate-600/700` on `bg-slate-100`); decorative `\|` 2.4:1 (`aria-hidden`) | Fixed for readable text |
| Review quotation contrast | 2.76:1 | **6.46:1** | Fixed |
| Carousel touch targets | 10×10 px | **24×24** tabs (selected 32×24); prev/next **40×40** | Fixed |
| Descriptive announcement links | 0/7 | **7/7** (`aria-label` “Learn more: …”) | Fixed |
| Standalone TypeScript | Failed | **Passed** (`npx tsc --noEmit`) | Fixed |
| Production build | Passed | **Not re-verified here** (sandbox cannot resolve Sanity DNS) | — |
| Indexable public pages | 77 | **77** | Unchanged |

---

### 1. Performance (eight-page comparison)

**Blocked.** No valid mobile/desktop medians. Cannot assess whether local vasectomy / prostate cancer / BPH appointment dips persist on production.

---

### 2. Image optimization (production probes)

| Asset | Phase 6 baseline | Current production | Notes |
|---|---:|---:|---|
| Building hero | 531,365 PNG | **103,117 AVIF** | Served as `.avif`; loads correctly |
| Second building | 552,703 PNG | **97,006 AVIF** | Loads correctly |
| Enlarged prostate sunset | 287,652 JPG | **134,110 AVIF** | Visible on BPH hero; no layout regression observed |
| UroLift article image | 695,923 (LH LCP item) | **~12.7–13.9 KB** with `auto=format` AVIF | Image loads; article layout OK |
| Announcement images | ~2.62 MB | Sum of fetched slide bodies **~2,145,171 bytes** | Inactive slides use `loading="lazy"` / often `fetchPriority="low"`; each slide image completes when selected |

AVIF delivery works for static building/sunset assets. Homepage LH total image transfer still unmeasured.

---

### 3. Accessibility (production)

| Check | Result |
|---|---|
| Footer contrast ≥4.5:1 | **Pass** for meaningful footer text (min ~6.92:1) |
| Review quotation ≥4.5:1 | **Pass** (6.46:1) |
| Carousel targets ≥24×24 | **Pass** |
| 7 descriptive Learn more names | **Pass** |
| 7 announcement links in SSR HTML | **Pass** |
| Off-screen carousel links not keyboard-focusable | **Pass** (`inert` + `aria-hidden` on inactive; active focusable) |
| Carousel controls | Prev/next present and sized; autoplay pauses after user tab interaction (expected) |
| Desktop nav / keyboard | Nav and controls present; Tab works |
| Mobile nav | Toggle/close menu functional at 412×823 |
| Homepage Lighthouse a11y audit | **Not run** (same Chrome sandbox block) |

A Lighthouse a11y score of 100 would not equal full WCAG compliance; that audit was not obtained here.

---

### 4. Technical

| Check | Result |
|---|---|
| `npx tsc --noEmit` | **Pass** |
| Zusduri route type error | **Resolved** (component split; `tsc` clean) |
| `npm run build` + prebuild | **Not completed in this environment** — compile/TS run, then `ENOTFOUND 5zd6me01.api.sanity.io` under sandbox |
| Studio route inventory | **Synchronized** (`npm run routes:check` pass; prebuild check OK) |
| Redirects (`/urolift`, `/low-testosterone`, Zusduri legacy) | **Functional** on production (browser follow → canonical 200) |
| `test:archive-cold-storage` | **Pre-existing failure documented:** 20 pass / 1 fail (`open lead and follow up split…` 2 !== 1). Not modified |

---

### 5. SEO regression (browser fetch mirroring frozen criteria)

Shell `baseline-crawl.py` could not run (all HTTP 0 under sandbox). Equivalent checks via production `fetch`:

| Expectation | Result |
|---|---|
| 77 indexable public pages | **77** |
| Redirected sitemap URLs | **0** (apex sitemap locs return 200) |
| Developer-domain homepage links | **0** |
| Unlinked category / treatment pages | **0** (in this pass) |
| Same 9 unlinked appointment pages | **9** (exact list matches expected set) |
| Title-length warnings (decoded) | **3** (Zusduri 67, BPH appt 66, GAINSWave 69) |
| Long meta descriptions | **0** (homepage desc 159) |
| Missing/duplicate metadata | **0** |
| Duplicate H1 / not exactly one H1 | **0** / **1 H1 per indexable page** |
| Structured data on all 77 | **77/77** with LD+JSON |
| Canonical privacy links | **Intact** |
| Corrected article links (`/men/enlarged-prostate/urolift`, `/men/low-testosterone`) | **Present and 200** |
| Legacy treatment redirects | **Functional** |
| TULSA appointment | **200** at `/men/prostate-cancer/tulsa-for-prostate/contact-us` |
| Intentional indexing exclusions | Unchanged in this pass |

Patient inquiry forms were not submitted.

---

### Outstanding technical limitations

1. **Cursor agent sandbox** blocks Shell HTTPS to production/Vercel/Sanity and blocks headless Chrome debugging → **0/48 Lighthouse runs**, no Vercel commit SHA confirmation, no local `npm run build` against Sanity.
2. Without LH medians, production performance regressions vs Nov 28 baseline (including vasectomy / prostate / BPH appointment) **cannot** be confirmed or dismissed.
3. Pre-existing `test:archive-cold-storage` failure remains.

---

### Is approved Phase 6A scope complete?

**Implementation:** Deployed on production under `dpl_AMc3iR2krMXHLD26taBXi7d3DAFV` (accessibility + AVIF image delivery + Zusduri TS fix observed live).  
**Verification:** **Incomplete** until Lighthouse 12.8.2 three-run medians and an unsandboxed `npm run build` / Vercel commit match can run outside this sandbox.

Phase 7 was not started. No website files were modified, committed, pushed, or redeployed.

To finish the lab section, re-run `/tmp/phase6a-prod-verify/run-lighthouse.sh` in a normal (non-sandboxed) terminal with network access; then the eight-page median tables can be filled without repeating a11y/SEO/image work already done.