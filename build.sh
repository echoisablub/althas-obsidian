#!/bin/sh
# Builds main.js from src/ (one file). lib/vendor.js is Yjs, rebuilt only with: cd lib && npm i && npx esbuild entry.js --bundle --minify --format=iife --global-name=AlthasLib --outfile=vendor.js
cd "$(dirname "$0")"
{ cat lib/vendor.js; echo; cat src/core.js; echo; cat src/companion.js; echo; cat src/features.js; echo; cat src/more.js; echo; cat src/tts.js; echo; cat src/lists.js; echo; cat src/tidy.js; echo; cat src/sync.js; echo; echo "module.exports = AlthasMapPlugin;"; echo "module.exports._test = { parseData, serialize, writeBlock, ensureDefaults, MapView, fmtDate, Companion, FinishModal, DateModal, KindModal, Features, More, Table, Lists, Tidy, QuickModal, Sync, SyncModal, ShareModal, parseInvite, syncApplyDiff, addUnder, ttsTile, ttsObj, ttsBanner, ttsScribe, ttsLetter, ttsImage, TTS_BASE, LUA_LETTER, LUA_SCRIBE, CHAR_ICONS, PosterModal, SellModal };"; } > main.js
node -e "new (require('vm').Script)(require('fs').readFileSync('main.js','utf8'))" && echo built
