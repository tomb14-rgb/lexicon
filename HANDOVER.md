# Lexicon v19

This is the static GitHub Pages app. No build step is required. Serve this folder over HTTP locally, e.g. `python3 -m http.server 8765`. The PWA requires an initial online install before offline use.

- Today, Word Bank, Games and Insights share a stable header and language switcher. Legacy Library links resolve to Word Bank.
- Existing cards stay in IndexedDB. Its v3 migration conservatively consolidates matching senses or identical legacy glosses, preserving the more advanced review schedule, review references and other records’ annotations. Source records are retained as soft-deleted snapshots. Dictionary cache storage is separate.
- Dictionary lookup primarily uses the bundled, indexed Princeton/OMW corpus, with reviewed common entries and optional Wiktionary fallback. See [coverage, attribution and rebuild details](dictionary/SOURCES.md).
- Today surfaces the bilingual daily word, real review pool and six daily games. Connections selections are marked and survive reload.
- Category-scoped practice uses saved vocabulary. Cloze needs no IPA, audio or network. Extra practice logs its answers without resetting scheduled reviews. Pronunciation depends on device voices.
- Regression checks covered Chromium desktop/touch emulation, saved-record upgrade, concurrent capture, offline reload and core lookup, provider failure/cache, both Connections modes, and four practice modes (speech mocked). Physical iPhone/desktop Safari and device audio were not tested.

Static checks: `node --check app.js && node --check sw.js && node dictionary.test.cjs`.
