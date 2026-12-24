#!/bin/sh
# Builds main.js from src/ (one file, no bundler needed)
cd "$(dirname "$0")"
{ cat src/core.js; echo; cat src/companion.js; echo; cat src/features.js; echo; echo "module.exports = AlthasMapPlugin;"; echo "module.exports._test = { parseData, serialize, writeBlock, ensureDefaults, MapView, fmtDate, Companion, FinishModal, DateModal, KindModal, Features, PosterModal, SellModal };"; } > main.js
node -e "new (require('vm').Script)(require('fs').readFileSync('main.js','utf8'))" && echo built
