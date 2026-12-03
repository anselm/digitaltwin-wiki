---
about:
  label: 'Analemma: a benchmark that gives satellite models the whole year'
  description: >-
    A 2026 preprint tests satellite foundation models on a full year of
    imagery. A plain model trained from nothing on monthly images beats most
    of them, and unstated test choices move scores more than the gaps.
  aliases:
    - Analemma
  tags:
    - satellite
    - foundation model
    - benchmark
    - time series
    - crop mapping
    - reproducibility
    - embeddings
    - preprint
article:
  tier: 2
  url: 'https://arxiv.org/abs/2611.34240'
  published: '2026-11-25'
  publisher: arXiv (preprint)
  authors:
    - Alex López-Cifuentes
    - Laura Martínez-Ferrer
    - Juan Ignacio Bravo Pérez-Villar
domains:
  - places
  - ecology
  - food
evidence:
  verdict: 'announced'
  kind: 'A benchmark study. Its results can be read; its data, code and leaderboard were not yet released when this was checked.'
  runs: 'no: the paper states "Data, harness and leaderboard will be publicly released soon".'
  method: 'yes: the paper and its supplement describe the datasets, the protocol and the scoring.'
  code: 'no: not yet released, by the paper''s own statement.'
  data: 'partly: the six datasets come from earlier public releases. The completed versions the paper built were not yet released.'
  used: 'no: it is a research result.'
  independent: 'partly: the authors work at a company, Xoople, and are not the makers of the models that rank first. The paper has not been peer reviewed.'
  checked: '2026-12-03'
relations:
  - predicate: about
    target: articles/places/earth-embeddings-compared
  - predicate: cites
    target: engines/earth-observation-and-ai/tessera
  - predicate: cites
    target: engines/earth-observation-and-ai/olmoearth
  - predicate: cites
    target: engines/earth-observation-and-ai/alphaearth-prithvi
provenance:
  origin: agent
  sources:
    - title: 'Analemma: A Temporal Benchmark for Geospatial Foundation Models. López-Cifuentes, Martínez-Ferrer and Bravo Pérez-Villar, arXiv:2611.34240, version 2, 2 December 2026 (PDF)'
      url: 'https://arxiv.org/pdf/2611.34240'
    - title: 'arXiv record for 2611.34240: licence'
      url: 'https://arxiv.org/abs/2611.34240'
  created: '2026-12-03'
  reviewed: '2026-12-03'
  reviewed_by: 'Claude, from version 2 of the preprint: the abstract, introduction, Table 1, the evaluation protocol, the results and their discussion, Table 4, the section on sensitivity to evaluation choices and the limitations. The related-work section in full, the supplement and the figures were not read. The text was extracted from the PDF, so numbers in the entry were taken from running text and from Table 4 as extracted. Anselm sent the paper.'
  status: draft
---
Many of the things satellites are used to map are defined by how they change through a year. The paper's own example is land cover: many classes can be told apart only by how they change during the growing season.[^1] A recent family of models reads a whole year of Sentinel-1 and Sentinel-2 passes for each pixel and returns one embedding. This preprint argues that the public benchmarks have not tested such models fairly, because they supply one date or a handful, and builds a benchmark that supplies the year.[^1]

The authors are at Xoople, a company. The paper is a preprint dated 25 November 2026, and its data, test harness and leaderboard "will be publicly released soon".[^1] Until they are, the results cannot be rerun by a reader.

## The benchmark

Six datasets were chosen by two rules: each has every 10 and 20 metre Sentinel-2 band, and a time series covering at least one growing season.[^1] Where a dataset's release left out dates, geometry or cloud masks, the authors completed it.[^1]

| Dataset | What is predicted | Where |
| --- | --- | --- |
| TreeSatAI-TS | tree genus | Germany |
| Austrian Crop | crop type, at 100 m and at 10 m | Austria |
| PASTIS-R | crop type | France |
| Crop Type Mapping | crop type | South Sudan |
| BioMassters | forest biomass | Finland |
| Borneo CHM | canopy height | Sabah, Malaysia |

Every pretrained model is run frozen, and only a small task-specific head is trained on its embeddings. Each test is repeated at several shares of the training labels, down to one per cent, with three random seeds.[^1] Two baselines have no pretraining: random features, and a standard network trained from nothing on the raw bands.[^1]

## What it found

- **[TESSERA](/engines/earth-observation-and-ai/tessera/) ranks first.** Its three versions take the top three places overall and the best result in 10 of 14 columns of the main table.[^1]
- **A model trained from nothing beats most of them.** Given twelve monthly composites and no pretraining, a plain network ranks above every foundation model except TESSERA and [OlmoEarth](/engines/earth-observation-and-ai/olmoearth/) version 1.3. With all labels it lands within about four points of TESSERA on four of the datasets.[^1] The authors' reading is that "temporal input explains most of the performance".
- **The same baseline with one date is poor.** On the tree dataset its score rises from 37.1 to 69.5 when one image is replaced by monthly composites.[^1]
- **Pretraining earns its keep when labels are scarce.** At one per cent of the labels TESSERA leads the from-scratch model by 22.4 points on trees, 10.9 on Austrian crops and 6.7 on French crops; with all labels the leads shrink to 6.5, 3.1 and 4.1.[^1]
- **Size does not decide it.** Every pretrained model other than TESSERA and OlmoEarth 1.3 falls below the from-scratch model, with all labels, on at least four of the tasks it covers. That includes a general vision model pretrained on 493 million satellite images.[^1]

The authors suggest why TESSERA leads: it encodes each pixel from its own series without mixing in neighbours, reads every pass with its date and cloud mask, and takes every band of both satellites. They state that this is a hypothesis from evaluation and does not isolate the three causally.[^1]

## How much the test itself matters

The section most relevant to this wiki is about published numbers. Where an earlier paper stated its protocol fully, the authors reproduced its figures closely. Where it did not, they had to guess, and measured what each guess was worth:[^1]

| Choice left unstated | Shift in score | Gap between the top two models |
| --- | ---: | ---: |
| Which rule split the data into training and test | up to 23.5 points | 2.8 |
| Which of two definitions of the accuracy measure was used | up to 15.6 points | 1.5 |
| How the small trained head was configured | up to 12.4 points | 0.6 |

In each case the unstated choice moved scores by several times the margin that decides the ranking, and in the first it swapped the order of three pairs of models.[^1] The authors' conclusion: "Comparisons across publications therefore cannot establish a reliable ordering."[^1] They say this is a property of how evaluations are published in the field and not a fault of one release, and note that the papers they examined are among the most complete available.[^1]

They list what a benchmark must ship for a result to be repeatable: the location and date of each sample, the data split as lists and not as prose, the full training script, the measure as code, the raw inputs in a fixed form, and every result with its spread.[^1]

## Limits the authors state

- **Geography.** Four of the six datasets are European. The Americas, temperate Asia and the Southern Hemisphere are absent.[^1]
- **Tasks.** Four of seven tasks are crop mapping, where a full season helps most. Urban land use, water and disturbance are not represented.[^1]
- **Provenance.** Five of the six datasets were among those TESSERA's own authors evaluated on, and two were released with it. On the one dataset outside that set, TESSERA does not lead.[^1]
- **Precision.** On the South Sudan dataset the spread across seeds reaches about ten points.[^1]
- **AlphaEarth** is closed, so its published annual embeddings were tested, not a run of the model, and it has no result on two datasets.[^1]

## For someone choosing a model

Two points follow for a builder. Where a year of imagery and a reasonable number of labels are available, a small model trained on monthly composites is a strong and cheap first attempt, and a foundation model has to beat it to be worth the trouble. And a ranking read off several papers is not evidence, since each paper's test differs in ways the papers do not record. The wiki's [comparison of Earth embeddings](/articles/places/earth-embeddings-compared/) and the [Clay technical report](/articles/places/clay-v1-5-technical-report/), which found the same advantage for models that read many dates, should be read with this beside them.
