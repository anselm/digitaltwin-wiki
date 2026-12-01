---
about:
  label: 'PEcAn (Predictive Ecosystem Analyzer)'
  description: >-
    Open toolbox that runs ecosystem models, prepares their inputs, measures
    their uncertainty and updates them with observations. It is the piece that
    joins a forest model to satellite and field data.
  aliases:
    - 'Predictive Ecosystem Analyzer'
  tags:
    - data assimilation
    - ecosystem model
    - uncertainty
    - forecasting
    - carbon
    - workflow
    - R
tool:
  tier: 2
  form: 'open-source toolbox of R packages, run in containers'
  group: 'Ecosystems and land'
  homepage: 'https://pecanproject.org/'
  licence: 'BSD-3-Clause'
  cost: 'free'
domains:
  - ecology
  - climate
open:
  source: 'open'
  data: 'unknown'
  api: 'yes'
  participation: 'open'
  licence: 'BSD-3-Clause'
  note: 'The code is at github.com/PecanProject/pecan. The README names notebook tutorials as the recommended way in and calls the web interface a legacy.'
evidence:
  verdict: 'code-only'
  kind: 'A toolbox for running ecosystem models and combining them with data. It is not itself a model.'
  runs: 'partly: no hosted service was found. It installs with Docker or as R packages. It was not installed for this entry.'
  method: 'yes: online documentation and papers from 2013, 2018 and 2022.'
  code: 'yes: github.com/PecanProject/pecan exists, under the BSD 3-clause licence; version 1.10.0 is dated 6 January 2026 in its changelog.'
  data: 'unknown: it fetches public environmental data. Whether the outputs of its reanalysis are published was not looked into.'
  used: 'partly: a 2022 paper reports a reconstruction of carbon pools and fluxes across the contiguous United States for 1986 to 2019, which it calls a proof of concept. No operational forecast was found.'
  independent: 'partly: the papers are peer reviewed and written by the developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: built_on
    target: engines/ecosystems-and-land/ed2
provenance:
  origin: agent
  sources:
    - title: 'PecanProject/pecan: README (GitHub)'
      url: 'https://raw.githubusercontent.com/PecanProject/pecan/HEAD/README.md'
    - title: 'PEcAn documentation: project overview'
      url: 'https://pecanproject.github.io/pecan-documentation/develop/project-overview.html'
    - title: 'PEcAn documentation: settings for configured analyses'
      url: 'https://pecanproject.github.io/pecan-documentation/develop/settings-configured-analyses.html'
    - title: 'PEcAn documentation: supported models'
      url: 'https://pecanproject.github.io/pecan-documentation/develop/pecan-models.html'
    - title: 'Development of an open-source regional data assimilation system in PEcAn v. 1.7.2 (Dokoohaki and others, Geoscientific Model Development 15, 3233-3252, 2022)'
      url: 'https://gmd.copernicus.org/articles/15/3233/2022/gmd-15-3233-2022.html'
    - title: 'PecanProject/pecan: CHANGELOG.md (GitHub)'
      url: 'https://raw.githubusercontent.com/PecanProject/pecan/HEAD/CHANGELOG.md'
    - title: 'PEcAn: people'
      url: 'https://pecanproject.org/people/'
    - title: 'The PEcAn+SIPNET Terrestrial Carbon Cycle Reanalysis: Development and Validation (Dietze and others, conference abstract)'
      url: 'https://par.nsf.gov/biblio/10604937'
    - title: 'PecanProject/pecan: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/PecanProject/pecan/HEAD/LICENSE'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. Of the 2022 paper the abstract was used. The documentation of the assimilation functions reads as older than the code and may understate what it does. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
PEcAn is the software that sits between an ecosystem model and the data about a place.[^1] Its README is direct about what it is not: "PEcAn is not itself an ecosystem model".[^1] The lead investigator is Michael Dietze of Boston University, with co-investigators at the universities of Arizona, Illinois and Wisconsin.[^7] The National Science Foundation and NASA are among its funders.[^2]

## What it does

It has two parts: a workflow system that manages the large amount of public environmental data a model needs, and a Bayesian system for combining models with observations.[^1] In practice that means:[^2]

- preparing a model's inputs and collecting its outputs in a common form;
- sensitivity and uncertainty analysis, and runs of many variants at once;
- **parameter data assimilation**: adjusting a model's parameters until its output agrees with observations;
- **state data assimilation**: correcting the model's picture of the forest as it runs, each time a new observation arrives.

The second kind is what a living model of a place needs. PEcAn does it with an ensemble Kalman filter or a generalised version of one, at one site or many at once.[^3] Its changelog lists aboveground biomass, leaf area, soil carbon and soil moisture as observations it can prepare for this.[^6]

## Which models

The documentation lists fourteen, among them [ED2](/engines/ecosystems-and-land/ed2/), [FATES](/engines/ecosystems-and-land/fates/), CLM, SIPNET, LPJ-GUESS, DALEC and BioCro.[^4] Support is uneven. State data assimilation needs a model that can be stopped and restarted, and the table marks that as available for only three: ED2, LINKAGES and SIPNET.[^4]

## The worked case

A 2022 paper used PEcAn with the simple SIPNET model to reconstruct leaf, wood and soil carbon and the fluxes between them across the contiguous United States from 1986 to 2019.[^5] Satellite estimates of aboveground biomass from Landsat and of leaf area from MODIS "were sequentially assimilated" into the model.[^5] The paper calls the result a proof of concept. A later conference abstract describes an extension to 6,400 sites across North America with five kinds of observation, GEDI biomass among them.[^8]

## Running it

It is written in R and installs with Docker, which the README recommends, or as R packages on Linux or macOS.[^1] The README says the web interface "is considered a legacy interface" and points newcomers to notebook tutorials.[^1] Version 1.10.0 is dated 6 January 2026.[^6]

## Limits its makers state

The assimilation analyses "lack graphical interfaces and currently can only be configured" through settings files.[^3] Some functions are limited without a companion database, a dependency the project says it is removing.[^1] No near-real-time or operational forecast run with it was found in the pages read.

The code is under the BSD 3-clause licence.[^9]
