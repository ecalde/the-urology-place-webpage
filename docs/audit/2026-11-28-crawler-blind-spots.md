# Supplemental note: crawler blind spots for two legacy article links

Date: 28 November 2026.

This note is separate from the frozen baseline. `docs/audit/2026-11-26-baseline-methodology.md` and `docs/audit/baseline-crawl.py` were not changed. The November 26 independent benchmark stays as it was recorded. This note does not claim that benchmark measured these two links correctly.

## What was confirmed later

Two broken legacy internal links were subsequently confirmed in published article HTML, even though the original independent benchmark did not classify them as broken internal links.

| Article | Stored href at the time of that check | Response |
|---|---|---|
| UroLift Myths and Misconceptions | `https://www.theurologyplace.com/urolift` | 308 from `www` to the apex, then 404 |
| Testosterone Replacement Shown to Benefit Young Male Cancer Survivors | `https://www.theurologyplace.com/low-testosterone` | 308 from `www` to the apex, then 404 |

Both anchors were ordinary `<a href>` tags in the server HTML. Their `rel` values were `noopener noreferrer`. That `rel` does not remove a link from the crawl. The crawl ignores an anchor only when `rel` contains `nofollow`.

The canonical treatment URLs named in finding 03, `/men/low-testosterone` and `/men/enlarged-prostate/urolift`, returned 200. Those two results are a different measurement from the article links above.

## Why the benchmark did not classify them as broken internal links

The crawl did request both legacy paths. They are two of the 28 `EXTRA_PATHS` seeds. The saved probe list recorded `[404]` for each. The frozen methodology says those 16 legacy 404s were not discovered as internal links, and finding 03 says that probe list does not flip the finding. Sitemap “broken” counts only a `<loc>` whose chain ends in 4xx or 5xx. Neither legacy path is a sitemap loc. All 77 locs were `www`-to-apex 308s and then 200, so that broken count stayed 0.

A reviewer following that written rule could leave finding 03 as not reproduced while these article links still ended in 404. That is what the original benchmark did. It is not evidence that the article links were healthy.

## Blind spots

These are gaps in the frozen crawl and in the written scoring rule. They are documented here so a later rerun is not mistaken for a measurement that already caught this pair.

1. A 4xx URL that is also an `EXTRA_PATHS` probe is scored as a probe, not as a discovered internal link, even when published article HTML points at it.
2. Seed URLs are placed in `seen` before HTML is parsed. An anchor whose normalized target is already in `seen` is not queued again. The script does not save a source-page to target-page edge, so `http_errors` cannot show that a probe 404 is also an article link.
3. Incoming links are calculated from `<a href>` on final HTTP 200 HTML pages. The saved summary reports `inlinks` only for those 200 HTML pages. A 404 target’s incoming count is dropped. Orphans are indexable URLs only, so a broken target cannot show up as a linked URL in that report.
4. Finding 03 exempts the whole legacy probe list. The exemption does not say “unless a published page links there.”
5. The crawl reads server HTML only. It does not read Sanity. These two links were already in the HTML, so the HTML-only limit is not what hid them.

The six apex article URLs were the only wave-2 additions in the baseline. That is consistent with `/urolift` and `/low-testosterone` already being seeds, not with those article anchors being absent.
