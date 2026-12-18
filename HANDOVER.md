# Lexicon v45 · 48-letter word searches

This is the static GitHub Pages app. The runtime file `reader.min.js` is checked in. Edit `app.js` and rebuild it with `node build.cjs` (esbuild 0.28.2; CLI alternative in that script). Bump the shell version in `sw.js` when shipping changes. Serve this folder over HTTP locally, e.g. `python3 -m http.server 8765`. The PWA requires an initial online install before offline use.

- Dictionary, Translate, Word Bank and Games are the main sections. Insights (including daily progress) and Settings live in the header. Legacy Library links resolve to Word Bank.
- Existing cards stay in IndexedDB. Its v3 migration conservatively consolidates matching senses or identical legacy glosses, preserving the more advanced review schedule, review references and other records’ annotations. Source records are retained as soft-deleted snapshots. Dictionary cache storage is separate.
- Dictionary lookup primarily uses the bundled, indexed Princeton/OMW corpus, with reviewed common entries and optional Wiktionary fallback. See [coverage, attribution and rebuild details](dictionary/SOURCES.md).
- Dictionary starts with search and the bilingual daily word. Weekly review and category practice are in Word Bank. Games contains the puzzles, workouts and Word Relay. Retired campaign records survive backup and sync; there are no campaign controls or routes. Connections selections are marked and survive reload.
- Category-scoped practice uses saved vocabulary. Cloze needs no IPA, audio or network. Extra practice logs its answers without resetting scheduled reviews. Pronunciation depends on device voices.
- Regression checks covered Chromium desktop/touch emulation, saved-record upgrade, concurrent capture, offline reload and core lookup, provider failure/cache, both Connections modes, and four practice modes (speech mocked). Physical iPhone/desktop Safari and device audio were not tested.

## v45 · 6 × 8 word searches

- New French and Spanish boards have six columns and eight rows. Regular solved paths are blue and the spanning word is yellow. All 48 letters belong to exactly one answer.
- Existing saved boards retain their dimensions when already played. New puzzles use the rectangular generator. All 800 generated-board checks pass; both languages were solved with tapping and verified for hint and colour behaviour in a mobile-sized Chromium browser.

## v44 · Winding word searches

- New French and Spanish 6 × 6 boards are exact covers of the grid with winding, adjacent-letter paths. One gold spangram describes the theme and touches opposite edges. Swipe along a path or tap its letters in order; a selection can backtrack. Found paths remain linked and English clues retain their existing learning role.
- The first-letter hint marks the precise starting tile with a high-contrast dashed ring and reveals the initial beside the clue, including after reload. Hinting clears a partial selection. Completed legacy rounds and in-progress v2 rounds with found words retain their original straight-line layout.
- Validation: 800 deterministic bilingual boards, complete cell coverage, spanning answers, legal paths, reverse selection and hint exhaustion. Full solves in mobile Chromium (taps) and WebKit (dragging), with hints restored after reload in WebKit. Physical iPhone testing remains outstanding.

## v43 · Mots mêlés / Sopa de letras

- New French and Spanish boards use disjoint straight word paths that cover every cell of a 6 × 6 grid. No fillers or overlaps. The game retains drag and start/end selection (including keyboard activation). A seeded layout and the selected theme determine each board.
- The first-letter hint marks the actual tile, reveals the letter on its clue line and announces the row and column. The hint and the separate Reveal all action are available directly beneath the grid.
- Completed legacy boards remain in the player's history. Unfinished legacy boards are rebuilt on entry; XP already granted is retained and credited before new points. No other game records or vocabulary are changed.

## v42 · Language colours and advanced daily words

French is blue, Spanish orange and English purple. Language labels remain visible; word types, page fills and the primary action colour are unchanged.

The Dictionary rotates through 16 advanced words with context-specific French and Spanish examples. Each translation opens the same reviewed sense; audio comes from device pronunciation, and no unverified phonetic transcriptions are displayed.

## v41 · Search history

- Focus the Dictionary search field to see up to five recent queries, narrowed by what you type. Open Search history beneath the field to see and rerun up to 100 distinct queries, newest first. Enter records the search immediately; live lookups are recorded after a short pause. Search history is local to this device and can be cleared with confirmation.
- The previous recent-search storage key is reused. Word Bank, review data and Translate are unaffected. Distinct accented spelling remains distinct in history.

## v40 · Dictionary search and language inks

- Direct learner senses, complete ordered phrases, the local corpus and saved references remain distinct from inflected matches and spelling suggestions. A result says “Base form”, “Possible base form” (a suffix proposal, still checked for a real entry) or “Spelling” where applicable. Suggestions require an explicit tap. A missing entry can be opened in Translate without copying or starting a download.
- [French and Spanish form annotations, licences and rebuild instructions](dictionary/SOURCES.md#inflections). The separate 137 kB index is in the offline shell. Exact reviewed entries do not wait for a shard or a provider. The online fallback uses only Wiktionary for definition and title requests, not a translation engine; spelling and coverage remain incomplete.
- English, French and Spanish share visible labels with ink blue, violet and teal accents. The full language names or codes remain visible independently of colour. Main buttons retain the coral accent; word types use neutral paper labels.

## v39 · Bindery & Translate

- `lexicon-material.css` styles the book, ruled translation pad, practice cards, puzzles, settings and ledger in both colour schemes. The PWA supports portrait and landscape, retaining the current screen on rotation. The iPad uses spreads for bilingual entries, translation results and the saved-word index.
- `lexicon-translate.mjs` asks the browser for local [Translator](https://developer.chrome.com/docs/ai/translator-api) support. Otherwise a user click starts an isolated worker for one direction. No language models or ML runtime are in the initial load or service worker installation. Retain the opt-in notice before a fallback download: packs are **114–131 MB each direction**, plus up to **23 MB** of runtime files. Browser storage may evict them. Each passage is limited to 500 characters, with shorter limits for unusually complex text in the model path.
- Attribution: [Transformers.js](https://github.com/huggingface/transformers.js) v3.8.1 via jsDelivr; [ONNX Runtime](https://github.com/microsoft/onnxruntime) Web/WASM; Helsinki-NLP OPUS-MT, Xenova quantised Apache-2.0 conversions [en-fr](https://huggingface.co/Xenova/opus-mt-en-fr), [fr-en](https://huggingface.co/Xenova/opus-mt-fr-en), [es-en](https://huggingface.co/Xenova/opus-mt-es-en), [en-es](https://huggingface.co/Xenova/opus-mt-en-es), [fr-es](https://huggingface.co/Xenova/opus-mt-fr-es), [es-fr](https://huggingface.co/Xenova/opus-mt-es-fr). Revisions are pinned in `packs`; rerun conversion tests and remeasure downloads before updating. The runtime starts after consent, receives the text only once the model has loaded and disables fetch during inference.
- Mac-only Open in Glossa is a separate, user-triggered `glossa://translate` handoff with confirmation in Glossa. No Glossa history import, automatic sync or result handback. Translate does not save passages to the dictionary, Word Bank, accounts or history.
- Tested: six real translation directions with synthetic phrases using WebKit, plus simulated browser-native success/failure, copying, swapping and opt-in handling; cancel on Chromium and WebKit. Main navigation, feedback, narrow XL, rotation and offline dictionary tested on WebKit at 320, 390, 834 and 1194px. These are emulated viewports, not physical iOS devices.

Static checks: `node --check app.js && node --check reader.min.js && node --check sw.js && node --check lexicon-translate-worker.mjs && node dictionary.test.cjs && node lexicon-progress.test.mjs && node lexicon-translate.test.mjs`.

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

## v21 Bookmark Shelf

Today and Games now show a compact shelf that carries over the existing XP,
including five increasingly rare bookmarks (40, 120, 300, 650 and 1,200 XP).
At 120 XP, Word Relay opens as an optional three-word meaning match in French
and Spanish. The first 3/3 in each language earns a stamp and 20 base XP;
replays are available but do not earn another reward. No existing mode,
dictionary feature or saved word is locked.

A finished Word Bank practice session now adds 3 base XP for each correct,
successfully saved card not credited earlier that day, capped at 12 cards per
language per day. Skips, wrong answers, failed saves and unfinished practice
do not earn XP. Both new markers are additive to the existing gamification
record and merge in sync; the review schedule and IndexedDB schema do not
change. The service worker pre-caches the progression module with the app.

Run `node lexicon-progress.test.mjs` for the progression checks.

### Language Atlas
The optional campaign is on Today and Games alongside the Bookmark Shelf. Across four regions, 12 weekly seals require two curated practice legs on different local days (translation, sign-reading, dialogue and gap-fill); the next stop becomes eligible seven days after starting the previous one. There is no missed-week penalty. Regional thresholds are 0, 90, 210 and 360 total XP. The six-question final expedition opens no sooner than day 84 and awards the Master Cartographer stamp. Atlas fieldwork, seals and the expedition award existing Lexicon XP; existing tools never require a campaign unlock. The service worker pre-caches the curated content and the existing gamification store keeps the passport offline, with a merged ledger on existing account sync. Run `node lexicon-atlas.test.mjs` to simulate the full campaign.

The Atlas uses an offline, hand-drawn SVG schematic in `app.js` shared by both Atlas entry points. Route buttons select a mapped leg and announce its itinerary without moving the player’s actual checkpoint. The campaign UI is themed in `lexicon-book.css`, including route states, mission-type icons, the clue-by-clue answer rail, and reduced-motion overrides. This is a presentation-only redesign; no progression, question or persistence rules changed.

## v34 editorial palette

The static app separates warm neutral reading surfaces from its accent. Clay
marks primary actions, sage identifies complementary language/detail and
positive states, and muted jade, ochre, clay and plum distinguish named routes.
Dark mode uses espresso surfaces with a lighter warm focus ring. The Accent
setting still changes controls, not route artwork or the app canvas. Dictionary
keeps its one-line, container-sized title. No vocabulary, game rules, saved
words or Atlas progression records are altered.

## v37 bound folio

`lexicon-folio.css` applies the original cream-and-ink brief to dictionary
results and entry sheets, Word Bank index cards, arcade cards and rounds,
the Atlas and its mission, the Insights ledger, and Settings. It uses shared
paper, binding, typography and rule tokens over the neutral v36 canvas.
The page renderer exposes its existing tab via a `data-folio` styling hook;
the dictionary, review and game logic and storage are unchanged. Keep the
folio stylesheet after the editorial palette in the HTML and in the offline
shell's precache list.
