#!/usr/bin/env bash
# The whole pipeline, and the same script the continuous integration runs — §12.4. A
# pipeline that restates the local build drifts from it, and the drift is only discovered
# once one of the two is already wrong.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

./scripts/generate-content.sh

# §6.2 — every displayed sentence lives in the string table, not in a component. A sentence
# written into a template is one the other language never gets, and nothing would compare them.
node ./scripts/check-copy.mjs

# §6.7 — the site's own words, against the library's. check-copy holds WHERE a sentence
# lives; this holds WHICH WORDS it may use.
node ./scripts/check-vocabulary.mjs

# §11.7 — the comparison's editorial rules, and its freshness warning.
node ./scripts/check-comparison.mjs

# §3.7, §10.2 — the mechanical phase, on every published theme, and the negative control that
# makes its silence mean something: a filter that never speaks proves nothing.
echo "==> protocol: the mechanical phase, against the themes it will be offered"
dotnet run --project tools/protocol/Protocol.Tool.csproj -c Release -- tools/catalogue/mirrored

echo "==> site"
pnpm --filter @slugger/site build

# §6.5 — the French not-found page, under the name the host looks for.
#
# Astro reserves `404.html` for the root page of that name and builds every other route as a
# directory with an `index.html` in it, so `pages/fr/404.astro` lands at `fr/404/index.html`.
# The host does not look there: a request matching no asset is rewritten to the nearest
# `404.html` walking up the path, and `/fr/anything` therefore asks for `fr/404.html`
# exactly. Left as built, the French page would be published, reachable at `/fr/404/`, and
# never once served as an error.
#
# Changing Astro's build format would fix it and change every published address with it,
# which §6.5 refuses. So the file is moved here, and the directory goes: `/fr/404/` is not a
# page anybody should land on, and an address that does not exist is what it now gets.
if [[ -f dist/fr/404/index.html ]]; then
    mv dist/fr/404/index.html dist/fr/404.html
    rmdir dist/fr/404
fi

# A clean publish of the playground, and the trim boundary of §10.8 read off it.
./scripts/check-trim.sh

./scripts/copy-playground.sh

# §13.2 — the policy names the hash of anything left inline, so it is written after the
# artefact exists and recomputed every time.
node ./scripts/generate-headers.mjs

./scripts/verify-output.sh

echo
echo "dist/ is the deployment, exactly as built."
