#!/bin/sh
# Augmente le numéro de version partout (cache hors ligne + version affichée),
# lance le garde-fou check.mjs, puis recopie le jeu pour les autres familles (dossier pc/).
# Usage : ./bump-version.sh   puis commit et push (voir CLAUDE.md).
set -e
cd "$(dirname "$0")"

if command -v node >/dev/null 2>&1; then
  node check.mjs --pre
else
  echo "ERREUR : node introuvable (requis pour check.mjs)" >&2
  exit 1
fi

N=$(sed -n "s/^const C='kicuit-v\([0-9]*\)';/\1/p" sw.js)
if [ -z "$N" ]; then
  echo "ERREUR : impossible de lire le numéro de version dans sw.js" >&2
  exit 1
fi
N=$((N + 1))
D=$(TZ=Europe/Paris date +%d/%m/%Y)

sed "s/^const C='kicuit-v[0-9]*';/const C='kicuit-v$N';/" sw.js > sw.js.tmp
mv sw.js.tmp sw.js
printf 'window.KICUIT_VERSION = "Version %s · %s";\n' "$N" "$D" > version.js

./famille.sh
node check.mjs
echo "v$N"
