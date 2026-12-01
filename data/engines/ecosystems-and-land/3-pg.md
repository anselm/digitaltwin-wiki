---
about:
  label: '3-PG and r3PG'
  description: >-
    A simple, widely parameterised model of how a forest stand grows month by
    month from sunlight, water and nutrients. The open R package r3PG runs it
    on a laptop in seconds.
  aliases:
    - 'Physiological Processes Predicting Growth'
    - '3-PGmix'
    - 'r3PG'
  tags:
    - forest
    - forest growth
    - stand model
    - carbon
    - R package
    - plantation
tool:
  tier: 2
  form: 'open-source R package around a Fortran implementation'
  group: 'Ecosystems and land'
  homepage: 'https://trotsiuk.github.io/r3PG/'
  licence: 'GPL-3.0'
  cost: 'free'
domains:
  - ecology
open:
  source: 'open'
  data: 'open'
  api: 'yes'
  participation: 'open'
  licence: 'GPL-3.0'
  note: 'The R package is at github.com/trotsiuk/r3PG and on CRAN, with example inputs included.'
evidence:
  verdict: 'inspectable'
  kind: 'A stand growth model that simulates forward in monthly steps. It installs as an R package with a worked example.'
  runs: 'yes: r3PG is on CRAN (version 0.1.6, published 19 September 2023) and ships example inputs. It was not installed or run for this entry.'
  method: 'yes: a reference vignette, a 2020 paper on the package and the 1997 paper on the model.'
  code: 'yes: github.com/trotsiuk/r3PG exists, under the GNU General Public License version 3.'
  data: 'yes: the package includes example site, species and climate inputs.'
  used: 'partly: the packages vignette simulates spruce biomass across Switzerland on a one-kilometre grid. A table of studies by site and species is kept by the University of British Columbia.'
  independent: 'partly: the papers are peer reviewed and written by the developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: alternative_to
    target: engines/ecosystems-and-land/iland
provenance:
  origin: agent
  sources:
    - title: 'The 3-PG model (University of British Columbia)'
      url: 'https://3pg.forestry.ubc.ca'
    - title: 'r3PG: reference manual vignette (CRAN)'
      url: 'https://cran.r-project.org/web/packages/r3PG/vignettes/r3PG-ReferenceManual.html'
    - title: 'trotsiuk/r3PG: README (GitHub)'
      url: 'https://trotsiuk.github.io/r3PG/'
    - title: 'r3PG (CRAN package page)'
      url: 'https://cran.r-project.org/package=r3PG'
    - title: '3-PG: model developers (University of British Columbia)'
      url: 'https://3pg.forestry.ubc.ca/model-developers/'
    - title: '3-PG: model description (University of British Columbia)'
      url: 'https://3pg.forestry.ubc.ca/model-description/'
    - title: 'trotsiuk/r3PG: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/trotsiuk/r3PG/HEAD/LICENSE'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. The 1997 and 2020 papers were not read; the 2020 abstract was read through Crossref. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
3-PG, for Physiological Processes Predicting Growth, is a model of how a stand of trees grows. Joseph Landsberg and Richard Waring published it in 1997.[^5] r3PG is an open R package by Volodymyr Trotsiuk, Florian Hartig, David Forrester and Ramiro Silveyra Gonzalez that wraps a Fortran implementation of it.[^3,4]

## What it simulates

The model works out how much sunlight the canopy absorbs and turns it into growth, reduced by shortage of nutrients, dry soil, dry air and the age of the stand.[^1] It keeps a running water balance.[^1] Growth is shared out among leaves, stems and roots each month, and the number of stems falls by a mortality rule.[^1]

It does not follow trees. The reference manual calls it "a cohort level model": a stand is described by totals and averages.[^2] One version handles even-aged stands of one evergreen species; a second, 3-PGmix, handles mixed and layered stands.[^3]

## What it needs

Latitude, altitude, a soil class and its water-holding range; for each species the planting date, a fertility score from 0 to 1, stems per hectare and starting biomass; and monthly weather (minimum and maximum temperature, precipitation, sunlight and frost days).[^1,2] A table of thinnings can be added.[^2]

## Running it

This is the lightest model on the wiki's forest list. The vignette reports about four minutes on an ordinary computer for 30,500 runs.[^2] The package includes the inputs for a worked example, a mixed stand of beech and Scots pine.[^2] The latest version on CRAN is 0.1.6, from September 2023.[^4]

## Limits

- **One stand at a time.** There is no interaction between places: to cover a landscape, "we need to explicitly simulate each individual grid point".[^2]
- **It has to be fitted to each species.** The model is generic and needs its parameters set per species.[^1]
- **No fire, wind or insects** were found in the pages read. Management is thinning and fertilising.[^1]

A variant, 3-PGS, takes the fraction of light absorbed by the canopy from satellite imagery in place of computing it.[^6] No statement was found that the R package does this.

Where [iLand](/engines/ecosystems-and-land/iland/) asks what happens to each tree across a landscape under fire and wind, 3-PG asks how much wood and carbon one stand will hold in a given year, and can be calibrated and run by one person in an afternoon.
