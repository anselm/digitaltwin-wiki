---
about:
  label: 'ED2 (Ecosystem Demography model)'
  description: >-
    Open model of a forest as cohorts of plants by size and type, with their
    exchange of heat, water and carbon with the air. Runs for single sites or
    regions, and can start from a tree inventory or airborne lidar.
  aliases:
    - 'Ecosystem Demography Biosphere Model'
    - 'ED-2.2'
  tags:
    - forest
    - vegetation model
    - carbon
    - drought
    - logging
    - lidar
    - tropical forest
tool:
  tier: 2
  form: 'research model, written in Fortran'
  group: 'Ecosystems and land'
  homepage: 'https://github.com/EDmodel/ED2'
  licence: 'CC BY 4.0 (the licence file is the Creative Commons text, applied to code)'
  cost: 'free'
domains:
  - ecology
  - climate
open:
  source: 'open'
  data: 'unknown'
  api: 'unknown'
  participation: 'open'
  licence: 'CC BY 4.0'
  note: 'The code is at github.com/EDmodel/ED2, with a wiki and container files.'
evidence:
  verdict: 'code-only'
  kind: 'A forest and ecosystem model that simulates forward in time. A reader can obtain and run it; nothing is hosted to try.'
  runs: 'partly: no hosted service. The repository includes container files and a quick-start for a single site. It was not run for this entry.'
  method: 'yes: a two-part paper of 2019 describes version 2.2 and evaluates it for tropical South America, and the repository has a wiki.'
  code: 'yes: github.com/EDmodel/ED2 exists. Its one version tag is v.2.2.0, and the README says the code is updated frequently beyond it.'
  data: 'unknown: the user supplies weather and, optionally, inventory data. No output archive was looked for.'
  used: 'partly: published research on Amazon drought and on Californias Sierra Nevada, as listed on the project wiki. Those papers were not read.'
  independent: 'partly: the papers are peer reviewed and written by the models developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: alternative_to
    target: engines/ecosystems-and-land/fates
provenance:
  origin: agent
  sources:
    - title: 'EDmodel/ED2: README (GitHub)'
      url: 'https://raw.githubusercontent.com/EDmodel/ED2/HEAD/README.md'
    - title: 'The Ecosystem Demography model, version 2.2. Part 1: Model description (Longo and others, Geoscientific Model Development 12, 4309-4346, 2019)'
      url: 'https://gmd.copernicus.org/articles/12/4309/2019/'
    - title: 'ED2 wiki: Quick start'
      url: 'https://raw.githubusercontent.com/wiki/EDmodel/ED2/Quick-start.md'
    - title: 'EDmodel/ED2: ED2IN, the example settings file'
      url: 'https://raw.githubusercontent.com/EDmodel/ED2/HEAD/ED/run/ED2IN'
    - title: 'The Ecosystem Demography model, version 2.2. Part 2: Model evaluation for tropical South America (Longo and others, Geoscientific Model Development 12, 2019)'
      url: 'https://gmd.copernicus.org/articles/12/4347/2019/'
    - title: 'ED2 wiki: Current projects and future development'
      url: 'https://raw.githubusercontent.com/wiki/EDmodel/ED2/Current-Projects-and-Future-Development.md'
    - title: 'EDmodel/ED2: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/EDmodel/ED2/HEAD/LICENSE'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. Of the two-part paper the abstracts and parts of the first were used. Who maintains the model today is not stated on the pages read. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
ED2 calculates, in its makers' own summary, "how plants and ground exchange heat, water, and carbon with the air, and how plants grow, reproduce and die".[^2] It is the second version of the Ecosystem Demography model, first published in 2001 by Moorcroft, Hurtt and Pacala. The pages read do not say which institutions maintain it now.

## How it represents a forest

Plants are grouped into cohorts of the same type and height, and cohorts live in patches that share a history of disturbance and an age.[^1] The patches have no positions: the model knows how much of a site was disturbed how long ago, not where.[^2] Seventeen plant types are defined, among them early, middle and late successional tropical trees, pines, hardwoods, grasses and lianas.

The physics runs on a short step, with 4 to 15 minutes recommended.[^4] The model can be run for a list of sites, over a regional grid, or coupled to a model of the atmosphere.[^2]

## Starting from the real forest

A run for one site needs weather at intervals of an hour or less: temperature, pressure, humidity, wind, sunlight, longwave radiation and precipitation.[^3] It can begin from near-bare ground or from the forest as it stands, given a tree inventory with at least species and trunk diameter, and soil carbon.[^3] The 2019 paper adds that starting conditions "can be obtained from airborne lidar measurements".[^2] The project's list of publications includes a 2025 study that started the model from GEDI satellite lidar in the Sierra Nevada; that paper was not read for this entry.

## What it can be asked

- **Logging and land clearing.** A switch includes clearing, abandonment and logging, driven by files of transition rates that the user supplies.[^4]
- **Fire.** A simple scheme, off in the example settings, starts fire when there is enough biomass and the topsoil is dry enough. A process-based fire model is marked as under development.[^4]
- **Drought.** The 2019 paper reports that an earlier version was the only one of several models to capture the timing and size of biomass loss in two drought experiments in the Amazon.[^2] Mortality from hydraulic failure is on the project's list of work still to come.[^6]

## Running it

The code is Fortran with some C, and builds on Linux and macOS; the repository also has container files.[^1,3] Regional runs use parallel computing, and single sites do not need it.[^3] [PEcAn](/engines/ecosystems-and-land/pecan/) can drive it.

## What the evaluation found

For tropical South America the authors report that the model overestimates soil respiration and its seasonal swing, overestimates growth at a nutrient-poor site, and does not capture the slopes of the observed relationships between biomass, mortality and wood density.[^5]

The licence file is the Creative Commons Attribution 4.0 text, which is unusual for software.[^7]
