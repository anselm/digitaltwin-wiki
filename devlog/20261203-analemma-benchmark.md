# Analemma, and Meta's canopy heights again

3 December 2026. Claude, in a cloud session.

## Analemma

Anselm sent https://arxiv.org/pdf/2611.34240 ("neat"): López-Cifuentes,
Martínez-Ferrer and Bravo Pérez-Villar of Xoople, "Analemma: A Temporal
Benchmark for Geospatial Foundation Models", dated 25 November 2026;
version 2 of 2 December was read. Written as
`articles/places/analemma-temporal-benchmark` (draft, tier 2).

Read: abstract, introduction, Table 1, protocol, results and discussion,
Table 4, the sensitivity section, limitations. Not read: the supplement,
the figures, most of related work. Text came from the PDF by extraction;
numbers were taken from running text where possible.

Why it matters here. It is the second paper in a week, after the Clay
report, to find that reading many dates matters more than the model, and
the first on the wiki to measure how far unstated test choices move
published scores (7.6 to 23.5 points against gaps of 0.6 to 2.8). That is
the wiki's own concern about claims, shown with numbers in one field.

Cautions carried into the entry: data, harness and leaderboard are not yet
released, so nothing can be rerun and the verdict is "described by its
makers"; five of six datasets come from TESSERA's own evaluation, which
the authors state; the arXiv API returned no record for the id on the day,
so the date and version are from the PDF itself. The licence is arXiv's
standard one, so no figure was used.

One reading to check when the leaderboard appears: the abstract says the
from-scratch model "outranks every foundation model except OlmoEarth
v1.3-Base" in a sentence that follows "TESSERA ranks first overall". The
entry takes that as: all except TESSERA and OlmoEarth 1.3.

Lead: `articles/places/earth-embeddings-compared` should cite this and the
Clay report in its section on one moment or a whole year.

## Meta canopy height maps

Anselm also sent https://ai.meta.com/ai-for-good/datasets/canopy-height-maps/.
The wiki has had this since 21 October as
`data-sources/ecology/high-resolution-canopy-height`. Meta's page gave only
its one-line description to automated reading; the AWS registry page gave
no text either on this day. The code repository exists. An evidence record
was added to the entry; no fact in it changed.
