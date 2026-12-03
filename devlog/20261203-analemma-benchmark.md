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

## Later the same day: ClimateSET and CloudFerro's similarity search

Both sites are drawn by script, so plain fetching returned nothing. They
were read with the container's Playwright and Chromium (launch with
`proxy: { server: process.env.HTTPS_PROXY }`). That route works for any
script-drawn page and for trying a tool before writing it up.

**ClimateSET** (`engines/weather-and-climate/climateset`, tier 3). Released
30 November 2026 by C3S and the EIB. Every FAQ answer was opened and read.
The entry sets out the flagging rule (66 per cent of models beyond natural
variability; 80 per cent agreeing on direction) and what follows from it:
the tool reports change against 1991 to 2020, so a place that is already
hazardous and stays so is not flagged. Its user guide calls it "an
open-source tool"; its terms of use forbid copying or modifying it and no
repository was found, so the wiki records it as closed software over open
data. Its credits page and its about page give two different contract
numbers (C3S1_431 and C3S2_431); the entry gives neither. Not opened: the
technical documentation, the tutorial, the bias-adjustment paper
(Peña-Izquierdo and others 2026). No screening was run to the end.

**CloudFerro Similarity Search** (`capture/cloudferro-similarity-search`).
A demo. One example search was run and returned 20 results in 2.8 seconds.
The page names no model and links no code. The entry says so and does not
judge the quality of the matches, which were not inspected. It is filed as
running and closed. Whether a demo with no stated method belongs on the
wiki at all is a fair question under the rule of 30 November; it is kept
because it can be tried, and the entry is plain about what is unknown.
