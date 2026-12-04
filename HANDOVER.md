# Lexicon v19

This is the static GitHub Pages app. No build step is required. Serve this folder over HTTP locally, e.g. `python3 -m http.server 8765`. The PWA requires an initial online install before offline use.

- Today, Word Bank, Games and Insights share a stable header and language switcher. Legacy Library links resolve to Word Bank.
- Existing cards stay in IndexedDB. Its v3 migration conservatively consolidates matching senses or identical legacy glosses, preserving the more advanced review schedule, review references and other records’ annotations. Source records are retained as soft-deleted snapshots. Dictionary cache storage is separate.
- Dictionary lookup primarily uses the bundled, indexed Princeton/OMW corpus, with reviewed common entries and optional Wiktionary fallback. See [coverage, attribution and rebuild details](dictionary/SOURCES.md).
- Today surfaces the bilingual daily word, real review pool and six daily games. Connections selections are marked and survive reload.
- Category-scoped practice uses saved vocabulary. Cloze needs no IPA, audio or network. Extra practice logs its answers without resetting scheduled reviews. Pronunciation depends on device voices.
- Regression checks covered Chromium desktop/touch emulation, saved-record upgrade, concurrent capture, offline reload and core lookup, provider failure/cache, both Connections modes, and four practice modes (speech mocked). Physical iPhone/desktop Safari and device audio were not tested.

Static checks: `node --check app.js && node --check sw.js && node dictionary.test.cjs`.

## v20 interface refinement

Today owns dictionary search; the slash and Command-K shortcuts jump there.
Entry cards save with a plus, and switches expose only meaningfully different
senses instead of listing every corpus sense. Common words prioritise the
everyday learner sense. Practice and Games retain their local language
controls. Navigation is fixed and symmetric; paper and cloth styling uses CSS.
Offline corpus, existing card schema and progress records are unchanged.

v20 verification: Chromium at 320, 390, 900 and 1440 px, including keyboard
shortcuts, centred navigation, local language filters and Today-to-dictionary
lookup; mobile capture, failed-save retry and meaning selection; active v20
service worker, cached redesign assets and a new corpus lookup after reloading
offline. Physical iPhone and desktop Safari were not tested.
