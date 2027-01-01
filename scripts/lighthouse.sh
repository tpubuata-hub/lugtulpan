#!/bin/sh
# Mobile Lighthouse audit of the production preview. Usage: scripts/lighthouse.sh <port> <outdir> [routes...]
PORT=$1; OUT=$2; shift 2
export CHROME_PATH="$(node -e "console.log(require('playwright').chromium.executablePath())")"
for r in "$@"; do
  name=$(echo "${r:-home}" | tr '/' '_'); [ -z "$name" ] && name=home
  npx -y lighthouse@12.8.2 "http://127.0.0.1:$PORT/$r" --form-factor=mobile --quiet --chrome-flags="--headless=new" --output=json --output-path="$OUT/lh-$name.json" >/dev/null 2>&1
  node -e '
const r=require(process.argv[1]);const a=r.audits;
console.log(process.argv[2], "perf", Math.round(r.categories.performance.score*100), "a11y", Math.round(r.categories.accessibility.score*100), "bp", Math.round(r.categories["best-practices"].score*100), "seo", Math.round(r.categories.seo.score*100));
for(const k of ["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index"]) console.log("  ",k,a[k].displayValue);
const lcp=a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet; console.log("   LCP el:",lcp);
for(const [k,v] of Object.entries(a)) if(v.score!==null&&v.score<0.9&&v.details&&["opportunity","table"].includes(v.details.type)) console.log("   !",k,v.displayValue||"");
' "$OUT/lh-$name.json" "$name"
done
