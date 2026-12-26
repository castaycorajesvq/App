# trae.sh asset repo-list patrón → raw
cd /tmp/n4; pat="$1"; grep -hE "$pat" arb/*.txt >/dev/null
for r in arb/*.txt; do n=$(basename $r .txt); grep -E "$pat" $r | while read f; do o=src/$(echo "$f" | sed 's#/[12]k/#/#;s#/[12]K-JPG/#/#'); [ -s "$o" ] || { mkdir -p "$(dirname "$o")"; echo "$n/$f|$o"; }; done; done | xargs -P 8 -d '\n' -I{} sh -c 'x="{}"; r=${x%%/*}; q=${x#*/}; curl -sfL --retry 2 "https://raw.githubusercontent.com/zuujis-cc0/$r/HEAD/${q%%|*}" -o "${q##*|}" || echo FALLO $q'
