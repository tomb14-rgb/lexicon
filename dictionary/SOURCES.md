# Lexicon dictionary data, corpus 1

The source index joins French WOLF and Spanish MCR lemma claims with Princeton
WordNet English definitions by synset offset and part of speech. Lexicon changes
the indexing and archive format, uses Princeton tag frequencies to rank choices, and
prefers a separately reviewed layer for common learner queries. No machine
translation is used to align equivalents. The database supplies 89,793 senses
with at least one French or Spanish lemma and 217,940 lookup keys, including
aliases and accent-folded keys. These are not counts of distinct headwords.
Neither full morphology nor complete IPA, gender, example, or etymology coverage
is claimed. A shared source synset does not guarantee every variant suits
learners. The 27 gzip shards work after a completed PWA installation on a browser
with DecompressionStream; the curated layer is usable without that browser feature.

### Attribution and licences

- Princeton WordNet 3.0, Princeton University. WordNet 3.0 Copyright 2006 by
  Princeton University. All rights reserved. [Licence](PRINCETON-LICENSE.txt).
- WOLF (Wordnet Libre du Français), Benoît Sagot and Darja Fišer; French export
  maintained by OMW. [CeCILL-C licence](WOLF-LICENSE.txt). Upstream French
  source and Lexicon’s conversion source are available below. For research
  attribution see B. Sagot and D. Fišer (2008), *Building a free French wordnet from multilingual resources*.
- Multilingual Central Repository / Spanish WordNet, distributed through OMW.
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/); see the
  [upstream licence and credits](MCR-LICENSE.txt). For research attribution see
  A. Gonzalez-Agirre, E. Laparra and G. Rigau (2012), *Multilingual Central Repository version 3.0*.
- [Open Multilingual WordNet](https://omwn.org/) aggregates the French and
  Spanish versions and records them in its [source index](https://github.com/omwn/omw-data/blob/main/index.toml).

### Inflections

The separate [forms.dat](forms.dat) index contains only surface-form → base-form
and part-of-speech pairs, not sentences, translations or glosses. The two
named sections are derived from the following Universal Dependencies annotations:

* **fr** (12,206 forms): [UD French GSD](https://github.com/UniversalDependencies/UD_French-GSD/tree/7110d4660ba088b630eb5928a6a1d35523898e05),
  Google and contributors Marie-Catherine de Marneffe, Bruno Guillaume, Ryan
  McDonald, Alane Suhr, Joakim Nivre, Matias Grioni, Carly Dickerson and Guy
  Perrier. French annotations and this adapted French section are licensed
  under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
* **es** (15,664 forms): [UD Spanish AnCora](https://github.com/UniversalDependencies/UD_Spanish-AnCora/tree/3ea1f747220979d91787a6d04b85734a42bf22a4),
  [AnCora, University of Barcelona](https://doi.org/10.5281/zenodo.4762030)
  and contributors Héctor Martínez Alonso and Daniel Zeman. Spanish annotations
  and this adapted Spanish section are licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Changes: NFC/lower-case normalisation, selected word classes, filtering,
deduplication of unambiguous forms and gzip JSON encoding. No endorsement
is implied. Reproduce the independent sections with
`python3 dictionary/build-inflections.py` from the repository root.
This pulls train/dev/test CoNLL-U files from the pinned revisions above.
The optional directory argument allows use of local copies instead.
At lookup, the app verifies an indexed base against its own headwords, language
and word class. Counts are not guarantees of translation coverage.
Separate, hand-written common forms, suffix suggestions, ordered phrases
and spelling suggestions are not Universal Dependencies annotations.

### Rebuild

Save the upstream files below under the names shown, then run
`python generate-dictionary.py /path/to/inputs dictionary`.

| Input | Source | SHA-256 |
| --- | --- | --- |
| `wn.tgz` | [Princeton WordNet 3.0](https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz) | `640db279c949a88f61f851dd54ebbb22d003f8b90b85267042ef85a3781d3a52` |
| `fr.tab` | [OMW WOLF](https://raw.githubusercontent.com/omwn/omw-data/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/fra/wn-data-fra.tab) | `6effab15723bbb482f2922d42eb1db37c8586984ce7735ebfe0a096000b69f86` |
| `es.tab` | [OMW MCR Spanish](https://raw.githubusercontent.com/omwn/omw-data/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/mcr/wn-data-spa.tab) | `0ec37ce94ee2acc63ad6b120e1051f9841d172778cc24adc0023fb8dccf0a7cd` |
| `fr-license` | [WOLF licence](https://raw.githubusercontent.com/omwn/omw-data/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/fra/LICENSE) | `3cc8a6f74249a041a4ae4ce708bdfeff8fa7e9cd0b97ef7d3fab139087f73e51` |
| `es-license` | [MCR licence](https://raw.githubusercontent.com/omwn/omw-data/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/mcr/LICENSE) | `ccbb7b96a812b37a88a9cb8dfda92dc251e61c5fca5225ff23f5fc3d33b32a70` |

### Online

For short, unfilled searches only, Lexicon may send the lookup term to English
Wiktionary. Its [OpenSearch](https://www.mediawiki.org/wiki/API:Opensearch/en)
titles are checked against local entries or a supported language section
before being offered as suggestions. They are never substituted silently.
This is separate from the Translate tab, which performs local inference.


English Wiktionary REST definition responses are extracted into plain text
and labelled with their source entry. The link leads to an individual source
page, where contributors are credited in the page history.
[CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/);
see [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
for exceptions and terms. Unaligned senses stay independent. Positive excerpts go
in a separate IndexedDB cache; failures or missing entries are not persisted.
