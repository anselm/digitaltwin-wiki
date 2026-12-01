---
about:
  label: 'iLand'
  description: >-
    Open forest landscape model from the Technical University of Munich that
    simulates every tree across thousands of hectares for decades, with
    wildfire, wind, bark beetles and management. Has a desktop program.
  aliases:
    - 'individual-based forest landscape and disturbance model'
  tags:
    - forest
    - individual-based model
    - landscape
    - wildfire
    - wind
    - bark beetle
    - forest management
    - carbon
tool:
  tier: 2
  form: 'research model with a desktop program, written in C++'
  group: 'Ecosystems and land'
  homepage: 'https://iland-model.org/'
  licence: 'GPL-3.0'
  cost: 'free'
domains:
  - ecology
  - fire
open:
  source: 'open'
  data: 'open'
  api: 'unknown'
  participation: 'open'
  licence: 'GPL-3.0'
  note: 'The code is at github.com/edfm-tum/iland-model. The download page offers the program, parameters for 150 species and a ready-to-run example landscape.'
evidence:
  verdict: 'inspectable'
  kind: 'A forest model that simulates forward in time, one tree at a time, and can be downloaded as a program with an example landscape.'
  runs: 'yes: version 2.2 for Windows, macOS and Linux is offered for download, with a demonstration landscape of about 2,300 hectares described as ready to run. It was not downloaded or run for this entry.'
  method: 'yes: an online documentation wiki and two papers in Ecological Modelling, from 2012 and 2024.'
  code: 'yes: github.com/edfm-tum/iland-model exists, under the GNU General Public License version 3; its latest tag on 1 December 2026 was v2.2.'
  data: 'yes: species parameters and an example landscape with vegetation, climate and disturbance data download from the site.'
  used: 'partly: published research on named landscapes, including a 41,000 hectare forest in Central Europe and Greater Yellowstone. No use for a management decision was found.'
  independent: 'partly: the papers are peer reviewed and written by the models developers and collaborators.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: alternative_to
    target: engines/ecosystems-and-land/landis-ii
provenance:
  origin: agent
  sources:
    - title: 'iLand: the individual-based forest landscape and disturbance model (home page)'
      url: 'https://iland-model.org/'
    - title: 'iLand documentation: how it works'
      url: 'https://iland-model.org/wiki/how-it-works.html'
    - title: 'iLand documentation: setting up a landscape'
      url: 'https://iland-model.org/wiki/how-to-setup-of-a-landscape.html'
    - title: 'iLand documentation: disturbance modules'
      url: 'https://iland-model.org/wiki/disturbance-modules.html'
    - title: 'iLand documentation: management'
      url: 'https://iland-model.org/wiki/management.html'
    - title: 'iLand: download'
      url: 'https://iland-model.org/download.html'
    - title: 'iLand documentation: the iLand software'
      url: 'https://iland-model.org/wiki/iland-software.html'
    - title: 'iLand documentation: landscape-scale soil water dynamics'
      url: 'https://iland-model.org/wiki/landscape-scale-soil-water-dynamics.html'
    - title: 'iLand publications'
      url: 'https://iland-model.org/iland-publications.html'
    - title: 'edfm-tum/iland-model: COPYING (GitHub)'
      url: 'https://raw.githubusercontent.com/edfm-tum/iland-model/HEAD/COPYING'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. The papers themselves were not read; citations are as the project''s page prints them. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
iLand simulates a forest landscape tree by tree.[^2] Its principal developers are Rupert Seidl and Werner Rammer of the Ecosystem Dynamics group at the Technical University of Munich.[^1]

## What it simulates

Each tree competes, grows, dies and regenerates individually, across landscapes of "10,000 hectares and beyond" and over decades to centuries.[^1,2] The landscape is a grid of one-hectare units for site and climate, with the forest itself described at ten metres.[^3] Many processes step by the year, on daily weather.[^2] Trees die mainly through carbon starvation, and the model keeps account of carbon above and below ground.

Disturbance is its particular subject:[^4]

- **Wildfire**, with ignition, spread and effects across the landscape.
- **Wind.**
- **Bark beetles**, for one species, the European spruce bark beetle.
- **Other pests and browsers**, through a general module for biotic agents "from fungi to large mammals".

Management is scripted: harvesting, planting and changes to soil carbon are written as short programs, and the documentation includes an example for a restoration area.[^5]

## What it needs

A map of the project area, a grid of site and climate conditions, daily weather (temperature, precipitation, radiation and vapour pressure deficit), and the trees, given as single trees or as distributions of trunk diameter for each stand.[^3] The fire and wind modules need terrain and wind data as well.[^3] Parameters are supplied for 150 species and provenances in Europe, North America and Japan.[^6]

## Running it

This is the most approachable model on the wiki's forest list. It comes as a desktop program with a viewer, for Windows, macOS and Linux, and as a version without the viewer for large jobs on a cluster.[^6,7] Support for the Mac is described as experimental.[^7] Version 2.2 was released on 28 July 2026.[^6] The download page offers a demonstration landscape of about 2,300 hectares, the Klausbachtal in Berchtesgaden National Park, with vegetation, climate and disturbance data, "ready to run".[^6]

## Limits its makers state

Water does not move across the landscape: the documentation says landscape-scale water dynamics are "not explicitly simulated" in the current version.[^8] Atmospheric carbon dioxide is taken as the same everywhere.

Its publications list includes a 2025 study that added beetle outbreaks started by drought and tested them on a Central European forest of 41,000 hectares, and a 2022 study of forest change in Greater Yellowstone under more fire.[^9] [LANDIS-II](/engines/ecosystems-and-land/landis-ii/) covers larger areas by grouping trees into age classes.
