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

English Wiktionary REST definition responses are extracted into plain text
and labelled with their source entry. The link leads to an individual source
page, where contributors are credited in the page history.
[CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/);
see [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
for exceptions and terms. Unaligned senses stay independent. Positive excerpts go
in a separate IndexedDB cache; failures or missing entries are not persisted.
