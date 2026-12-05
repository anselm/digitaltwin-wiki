---
about:
  label: Global Carbon Budget 2026
  description: >-
    The yearly account of where humanity's carbon dioxide comes from and where
    it goes: emissions, the air, the ocean and the land. In 2025 the land's
    uptake recovered after a severe weakening in 2023 and 2024.
  aliases:
    - GCB 2026
    - Global Carbon Project
  tags:
    - observation
    - carbon cycle
    - emissions
    - carbon sinks
    - ocean
    - land use
    - open data
    - report
article:
  tier: 1
  url: 'https://doi.org/10.5194/essd-2026-895'
  published: '2026-11-10'
  publisher: 'Earth System Science Data (Copernicus), a preprint under review'
  authors:
    - Pierre Friedlingstein
    - Michael O'Sullivan
    - Robbie M. Andrew
    - Judith Hauck
domains:
  - climate
  - ecology
open:
  source: unknown
  data: open
  api: unknown
  participation: unknown
  licence: CC BY 4.0 (the paper)
  note: The project's page offers the global budget and national emissions for fossil fuels and land-use change as downloads, and the paper gives a DOI for the data. The files were not opened for this entry.
evidence:
  verdict: 'inspectable'
  kind: 'A yearly accounting assembled from measurements, statistics and models. Parts of it are measured and parts are model estimates, and the paper says which.'
  runs: 'yes: the report, its figures and its datasets are published each year. The 2026 paper is a preprint under review.'
  method: 'yes: the paper describes the datasets and methods for each of the five components and reports every uncertainty.'
  code: 'unknown: code was not looked for.'
  data: 'yes: the data are stated to be at doi:10.18160/GCP-2026 and are offered on the project''s page. Not downloaded.'
  used: 'yes: by the project''s account it is released at the yearly climate conference as a measure of progress towards the Paris Agreement.'
  independent: 'partly: more than 140 authors from over 90 institutions. Peer review of the 2026 edition was under way when this was checked.'
  checked: '2026-12-05'
relations:
  - predicate: answers
    target: questions/weather-and-climate
provenance:
  origin: agent
  sources:
    - title: 'Global Carbon Budget 2026 (Friedlingstein and others, Earth System Science Data, preprint, 10 November 2026): abstract'
      url: 'https://essd.copernicus.org/preprints/essd-2026-895'
    - title: 'Fossil CO2 emissions decrease in 2026 (Global Carbon Budget, press release, 10 November 2026)'
      url: 'https://globalcarbonbudget.org/fossil-co2-emissions-decrease-in-2026/'
    - title: 'GCB 2026 (Global Carbon Budget)'
      url: 'https://globalcarbonbudget.org/gcb-2026/'
  created: '2026-12-05'
  reviewed: '2026-12-05'
  reviewed_by: 'Claude, from the abstract of the preprint, the project''s press release and its page for the 2026 edition. The paper''s body, the key-messages document (which failed to download), the slides, the data files and the companion paper in Nature Climate Change were not read. The tier is Claude''s first reading. Anselm sent the page, describing it as showing that carbon sinks are failing; the sources read say something narrower, set out below.'
  status: draft
---
Each year the Global Carbon Project publishes a balance sheet for carbon dioxide: how much people emitted, and how much of it stayed in the air, went into the ocean, or was taken up by land.[^3] The 2026 edition is the twenty-first.[^2] It has more than 140 authors, led by Pierre Friedlingstein of the University of Exeter, and was posted on 10 November 2026 as a preprint under review.[^1,2]

## The five quantities

The budget has five components, each estimated a different way.[^1]

| Component | How it is estimated | 2025, billion tonnes of carbon |
| --- | --- | ---: |
| Fossil emissions | energy and cement statistics | 10.5 ± 0.5 |
| Land-use change emissions | bookkeeping models on land-use data | 1.2 ± 0.7 |
| Growth in the atmosphere | concentration measured at surface stations | 4.4 ± 0.2 |
| Ocean uptake | ocean models and products based on observations | 3.2 ± 0.7 |
| Land uptake | vegetation models | 3.6 ± 0.9 |

Only the third is measured directly. The two sinks are estimates, and the land sink comes from models of vegetation. What does not add up is reported as the budget imbalance, 0.5 billion tonnes for 2025, which the paper calls "a measure of imperfect data and incomplete understanding".[^1]

## What the 2026 edition reports

- **Total emissions in 2025** were 11.7 billion tonnes of carbon, or 42.8 billion tonnes of carbon dioxide.[^1]
- **Carbon dioxide in the air** averaged 425.6 parts per million in 2025 and is projected to reach 427.7 in 2026, 54 per cent above the level before industry.[^1]
- **Fossil emissions are projected to fall by 0.4 per cent in 2026**, within a range from a fall of 1.5 to a rise of 0.6.[^1] The press release attributes the fall to growth in solar and wind power and to an energy shock from a conflict involving Iran, and quotes the lead author that a fall "driven partly by geopolitical shocks is not a sustainable climate solution".[^2]
- **Total emissions are projected to rise** all the same, to 43.3 billion tonnes of carbon dioxide, because emissions from land-use change are projected to increase.[^2]
- **The remaining budget** for holding warming to 1.5 °C is put at 150 billion tonnes of carbon dioxide, less than four years at the present rate.[^2]

## What it says about the sinks

The sources read do not say the sinks are failing. They say this:

- The land sink "returned to former levels after a severe weakening during the 2023-24 El Niño".[^2] The growth of carbon dioxide in the air in 2025 was 3.6 billion tonnes of carbon lower than the record set in 2024.[^1]
- "The powerful 2026 El Niño is expected to have a significant impact in the coming year."[^2]
- Reforestation and new forests offset about half of the emissions from permanent deforestation, which remain at around 3.8 billion tonnes of carbon dioxide a year.[^2]
- Engineered carbon removal offsets "less than 30 minutes of annual fossil CO₂ emissions".[^2]

So the record is of a land sink that swings hard with El Niño, fell sharply and came back, and is expected to be hit again. Whether there is a lasting decline under the swings is a question the abstract and press release do not answer. The paper's body may; it was not read.

The abstract is frank about how well the sinks are known. It reports "a low agreement between the different estimates on the magnitude of the land CO₂ flux, particularly in the northern extra-tropics" and "a discrepancy between the different estimates on the mean ocean sink and its trend".[^1]

## For a model

The budget is the standing test for any model of the carbon cycle: each component is a target with a stated uncertainty, year by year from 1959. It is also a caution. The land sink in the table is the output of models of the same kind as [LPJmL](/engines/ecosystems-and-land/lpjml/) and [CTSM](/engines/ecosystems-and-land/ctsm/), so using it to test such a model is partly testing models against models. The atmospheric growth rate is the measured anchor.

A second paper on this shelf found that [rapid swings in soil moisture](/articles/ecology/yang-zhao-soil-moisture-swings/) cut plant growth, which is one mechanism by which a wet or dry year moves the land sink.

Data for the global budget and for national emissions are offered for download on the project's page.[^3]
