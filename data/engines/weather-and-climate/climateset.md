---
about:
  label: ClimateSET
  description: >-
    Free web tool from the Copernicus Climate Change Service and the European
    Investment Bank: pick a sector, a lifespan and a place, and it flags which
    climate hazards are projected to change there.
  aliases:
    - Climate Hazard Screening and Exploring Tool
  tags:
    - climate risk
    - hazard screening
    - climate projections
    - adaptation
    - finance
    - EU Taxonomy
    - Copernicus
tool:
  tier: 3
  form: hosted web tool
  group: Weather and climate
  homepage: 'https://climateset.climate.copernicus.eu/'
  licence: 'a limited licence to use the tool; its terms forbid copying or modifying it'
  cost: free; no account needed
domains:
  - climate
  - places
open:
  source: closed
  data: partly
  api: unknown
  participation: unknown
  licence: 'tool: limited licence to use; data: Copernicus terms, with attribution'
  note: The user guide calls it "an open-source tool", but the terms of use say users may not copy, modify, distribute or reverse engineer it, and no code repository was found. Its indicators are to be downloadable from the Copernicus Climate Data Store; the FAQ says the dataset "will soon be published" there.
evidence:
  verdict: 'running-closed'
  kind: 'A screening tool over existing climate projections. It reports projected change in hazard indicators; it does not model an asset or its risk.'
  runs: 'yes: the site and its exploring tool loaded in a browser on 3 December 2026 with no account. A screening was not run to the end.'
  method: 'partly: a user guide and FAQ give the data sources, resolutions and flagging rules. The technical documentation and the paper on the bias adjustment that they refer to were not opened.'
  code: 'no: no repository was found, and the terms of use forbid copying or modifying the tool.'
  data: 'partly: the inputs are public Copernicus datasets. The derived indicator dataset is described as soon to be published.'
  used: 'unknown: it was built with the European Investment Bank for its own screening. No named decision was found, and the tool was three days old when checked.'
  independent: 'no: every source is the tool''s own site.'
  checked: '2026-12-03'
relations:
  - predicate: answers
    target: questions/weather-and-climate
  - predicate: built_on
    target: data-sources/climate/cmip6
  - predicate: built_on
    target: data-sources/climate/era5
provenance:
  origin: agent
  sources:
    - title: 'ClimateSET: home page and frequently asked questions'
      url: 'https://climateset.climate.copernicus.eu/'
    - title: 'About ClimateSET'
      url: 'https://climateset.climate.copernicus.eu/about'
    - title: 'ClimateSET user guide'
      url: 'https://climateset.climate.copernicus.eu/user-guide'
    - title: 'ClimateSET exploring tool'
      url: 'https://climateset.climate.copernicus.eu/hazard/explore'
    - title: 'ClimateSET legal disclaimer and terms of use'
      url: 'https://climateset.climate.copernicus.eu/legal-disclaimer'
    - title: 'ClimateSET changelog'
      url: 'https://climateset.climate.copernicus.eu/changelog'
    - title: 'ClimateSET credits'
      url: 'https://climateset.climate.copernicus.eu/credits'
  created: '2026-12-03'
  reviewed: '2026-12-03'
  reviewed_by: 'Claude, from the seven pages listed, read in a headless browser because the site is drawn by script. Every FAQ answer was opened and read; of the user guide the opening sections were read; the legal page was read in part. The exploring tool was loaded to its first screen and no screening was completed. The technical documentation, the tutorial and the bias-adjustment paper were not opened. The tier is Claude''s first reading. Anselm sent the site.'
  status: draft
---
ClimateSET answers one question for a place: over the life of a project there, which climate hazards are projected to change enough to need a closer look?[^1] Its full name is the Climate Hazard Screening and Exploring Tool. It was released on 30 November 2026.[^6] The Copernicus Climate Change Service, which the European Centre for Medium-Range Weather Forecasts runs for the European Commission, built it with the European Investment Bank, under a contract carried out by AtkinsRéalis and Lobelia Earth.[^2,7]

It is free and needs no account.[^1]

## What it does

There are two tools.[^1]

**Screening.** The user picks an economic sector and how long the project will last, then one or more locations. The tool chooses the hazards that sector is sensitive to and the indicators for them, and returns a table of which are flagged, with a report to download.[^1] The lifespan sets the period judged: the tool looks at a 30-year window centred on the decade the lifespan ends in, so a project lasting to 2050 is judged on 2040 to 2060.[^1]

**Exploring.** Any indicator for any location, without choosing a sector. Its first screen lists 34 hazards in four groups: 9 related to temperature, 4 to wind, 14 to water and 7 to solid mass, such as landslides.[^4]

The hazards and sectors follow the EU Taxonomy, the European Union's classification of environmentally sustainable economic activities, which requires a screening of this kind.[^1]

## What is underneath

No new climate model was run. The tool presents indicators computed from existing projections:[^1]

| | Europe | Rest of the world |
| --- | --- | --- |
| Present climate, 1991 to 2020 | CERRA reanalysis, about 5 km | [ERA5](/data-sources/climate/era5/) reanalysis, about 31 km |
| Future, 2030 to 2100 | EURO-CORDEX regional projections, about 12 km | [CMIP6](/data-sources/climate/cmip6/) global projections, about 100 km |
| Scenarios | RCP4.5 and RCP8.5 | SSP2-4.5 and SSP5-8.5 |

The user guide says the projections come from 70 simulations and that 46 indicators were corrected for model bias with a method it names Indicator Delta Scaling, citing a 2026 paper.[^3] That paper was not opened for this entry.

## How a hazard gets flagged

The rule is stated and worth knowing before reading a result.[^1]

- A hazard is flagged when at least 66 per cent of the models project a change larger than the climate's own year-to-year variability.
- A flagged change is called **robust** if at least 80 per cent of the models agree on its direction, and **conflicting** if they do not.
- An unflagged hazard means no robust signal of change was found. In the FAQ's words, "this does not equate to meaning no risk".

So the tool reports change against 1991 to 2020. A place that is already dangerous and is projected to stay the same is not flagged.

## What it is not

The site is plain about its limits.

- **It screens; it does not assess risk.** It knows nothing about the asset. The FAQ's example: the tool may flag rising windstorm intensity, but "only the asset manager knows the exact wind-speed threshold at which cranes on site must halt operations".[^1]
- **It does not make a project compliant.** Using it "does not, by itself, demonstrate or guarantee compliance with the EU Taxonomy Regulation".[^1]
- **Some hazards are missing**, where the Copernicus data store has no suitable data. The screening table says when a sector is sensitive to a hazard the tool cannot assess.[^1]
- **Outside Europe the grid is about 100 km**, which is a region and not a site.[^1]

## How open it is

The data side is open: the inputs are public Copernicus datasets, and the FAQ says all indicators shown are available for download through the Climate Data Store, though it also says the dataset of indicators "will soon be published" there.[^1] A view of the tool can be shared as a link, and locations entered are not stored.[^1]

The software is not. The user guide calls ClimateSET "an open-source tool".[^3] Its terms of use say the European Union retains all rights, that users get a limited and revocable licence to use it, and that they "may not copy, modify, distribute, reverse engineer or otherwise exploit" it.[^5] No code repository was found. On this wiki it is recorded as closed software over open data.

## For someone modelling a place

It is a fast first look at which climate variables are projected to shift at a location, with the agreement between models shown. The method of flagging, a share of models exceeding natural variability and a share agreeing on direction, is one a local model's results could be reported in. For anything at the scale of a site, the 12 km and 100 km grids are the limit, and the wiki's page on [weather and climate](/questions/weather-and-climate/) covers bringing projections down to a place.
