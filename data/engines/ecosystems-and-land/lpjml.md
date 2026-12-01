---
about:
  label: 'LPJmL'
  description: >-
    Open global model of vegetation, farming and water from the Potsdam
    Institute for Climate Impact Research. It simulates natural plants, crops
    and river flow together on a half-degree grid, with fire.
  aliases:
    - 'Lund-Potsdam-Jena managed Land'
    - 'LPJmL4'
  tags:
    - vegetation model
    - crops
    - water
    - carbon
    - wildfire
    - land use
    - global
tool:
  tier: 2
  form: 'research model, written in C'
  group: 'Ecosystems and land'
  homepage: 'https://www.pik-potsdam.de/en/institute/departments/activities/biosphere-water-modelling/lpjml'
  licence: 'AGPL-3.0-or-later'
  cost: 'free'
domains:
  - ecology
  - food
  - water
  - climate
open:
  source: 'open'
  data: 'unknown'
  api: 'unknown'
  participation: 'open'
  licence: 'AGPL-3.0-or-later'
  note: 'The code is at github.com/PIK-LPJmL/LPJmL. The README says no official support is given for setup or use outside agreed collaborations.'
evidence:
  verdict: 'code-only'
  kind: 'A global vegetation, crop and water model that simulates forward in time. A reader can obtain and run it; nothing is hosted to try.'
  runs: 'partly: no hosted service. The repository ships a two-cell test run, and an R package can launch single-cell runs. It was not run for this entry.'
  method: 'yes: two papers of 2018 describe and evaluate version 4, and a third the nitrogen cycle of version 5.'
  code: 'yes: github.com/PIK-LPJmL/LPJmL exists; its latest tag on 1 December 2026 was v6.1.9.'
  data: 'partly: inputs are built with a separate open toolbox, LandInG, which does not cover climate inputs.'
  used: 'partly: published research, including a study of fire in the Cerrado and Caatinga of South America. The institute says it is linked to the MAgPIE and IMAGE models.'
  independent: 'partly: the papers are peer reviewed and written by the models developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: alternative_to
    target: engines/ecosystems-and-land/ctsm
provenance:
  origin: agent
  sources:
    - title: 'PIK-LPJmL/LPJmL: README (GitHub)'
      url: 'https://raw.githubusercontent.com/PIK-LPJmL/LPJmL/HEAD/README.md'
    - title: 'LPJmL (Potsdam Institute for Climate Impact Research)'
      url: 'https://www.pik-potsdam.de/en/institute/departments/activities/biosphere-water-modelling/lpjml'
    - title: 'LPJmL4, a dynamic global vegetation model with managed land. Part 1: Model description (Schaphoff and others, Geoscientific Model Development 11, 1343-1375, 2018)'
      url: 'https://gmd.copernicus.org/articles/11/1343/2018/gmd-11-1343-2018.pdf'
    - title: 'LPJmL4. Part 2: Model evaluation (Schaphoff and others, Geoscientific Model Development 11, 1377-1403, 2018)'
      url: 'https://gmd.copernicus.org/articles/11/1377/2018/gmd-11-1377-2018.pdf'
    - title: 'PIK-LPJmL/LPJmL: INSTALL.md and LICENSE.md (GitHub)'
      url: 'https://raw.githubusercontent.com/PIK-LPJmL/LPJmL/HEAD/INSTALL.md'
    - title: 'PIK-LPJmL/lpjmlkit: README (GitHub)'
      url: 'https://raw.githubusercontent.com/PIK-LPJmL/lpjmlkit/HEAD/README.md'
    - title: 'Improving the LPJmL4-SPITFIRE vegetation-fire model for South America using satellite data (Drüke and others, Geoscientific Model Development 12, 5029-5054, 2019)'
      url: 'https://gmd.copernicus.org/articles/12/5029/2019/'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. Process details come from the 2018 papers on version 4; the code is now at version 6 and its changelog was not read. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
LPJmL models the world's land vegetation, its farming and its water as one system.[^1] The name stands for Lund-Potsdam-Jena managed Land. It is developed and maintained mainly by the Potsdam Institute for Climate Impact Research in Germany.[^1]

## What it simulates

The model computes photosynthesis, plant growth, fire, soil moisture, runoff, evaporation and irrigation, following carbon, nitrogen and water explicitly.[^2] Besides natural vegetation it represents cropping systems, managed grassland and wood plantations.[^1] The world is divided into about 67,000 cells of half a degree, each of which can hold a mosaic of natural and farmed vegetation.[^2] Soil water and photosynthesis are computed daily.[^3]

It does not follow trees. Each plant type in a cell is simulated as an average individual, and the papers on version 4 define eleven plant types, eight of them woody.[^3] The evaluation paper states that a result is a representative mean for a half-degree cell.[^4] That is roughly 50 kilometres across, so the model describes a region and not a stand.

Fire can be simulated with a simple scheme or with the process-based SPITFIRE model, which takes ignitions from people and from lightning.[^3] Land use and its change over time are inputs, at any resolution.[^3] No process for logging natural forest, or for restoration, was found in the pages read.

## Running it

It is written in C and is tested on Linux, macOS and Windows.[^5] The repository's own test is a run of two cells, and global runs are submitted to a computing cluster.[^5] An R package from the same group, lpjmlkit, launches runs and reads the output; it needs a Unix system with the model installed.[^6] The README states that no official support is given for setting the model up or using it, outside collaborations agreed with the institute.[^1]

## What the evaluation found

The authors' own evaluation concluded that the model overestimates biomass while matching productivity, and so "underestimates mortality".[^4] A later study tuned the fire module for South America against satellite records of burned area and of tree biomass, and found a fire danger measure based on the dryness of the air worked best.[^7]

For a forest, [FATES](/engines/ecosystems-and-land/fates/) and [iLand](/engines/ecosystems-and-land/iland/) represent trees of different sizes. LPJmL's strength is the other direction: crops, water and natural vegetation in one global model.
