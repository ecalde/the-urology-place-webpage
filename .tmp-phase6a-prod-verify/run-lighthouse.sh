#!/bin/bash
set -u
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT=/tmp/phase6a-prod-verify/lh
LOG=/tmp/phase6a-prod-verify/lh-log.txt
mkdir -p "$OUT"
URLS=(
  "home|https://theurologyplace.com/"
  "about|https://theurologyplace.com/about-us"
  "contact|https://theurologyplace.com/patient-resources/contact-us"
  "vasectomy|https://theurologyplace.com/men/vasectomy"
  "bph|https://theurologyplace.com/men/enlarged-prostate"
  "prostate|https://theurologyplace.com/men/prostate-cancer"
  "blog|https://theurologyplace.com/patient-resources/blog/urolift-myths-and-misconceptions"
  "appt|https://theurologyplace.com/men/enlarged-prostate/contact-us"
)
echo "START $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$LOG"
cd /Users/edwincalderon/Documents/github/theurologyplace-webpage
for entry in "${URLS[@]}"; do
  name="${entry%%|*}"
  url="${entry#*|}"
  for form in mobile desktop; do
    for run in 1 2 3; do
      dest="$OUT/${name}-${form}-${run}.json"
      if [[ -s "$dest" ]]; then
        echo "SKIP $dest" >> "$LOG"
        continue
      fi
      echo "RUN $name $form $run $(date -u +%H:%M:%S)" >> "$LOG"
      preset=()
      if [[ "$form" == "desktop" ]]; then
        preset=(--preset=desktop)
      fi
      if npx --yes lighthouse@12.8.2 "$url" \
        --chrome-path="$CHROME" \
        --only-categories=performance,accessibility,best-practices,seo \
        --output=json \
        --output-path="$dest" \
        --quiet \
        --chrome-flags="--headless=new" \
        "${preset[@]}"
      then
        echo "OK $dest" >> "$LOG"
      else
        echo "FAIL $dest status $?" >> "$LOG"
        rm -f "$dest"
      fi
    done
  done
done
echo "DONE $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$LOG"
