---
about:
  label: Willamette Water 2100
  description: >-
    A model of water, land and people in Oregon's Willamette River Basin,
    run for 2010 to 2099 under climate and growth scenarios. The project
    ended; its model code is public.
  aliases:
    - WW2100
    - Willamette Envision
  tags:
    - river basin
    - water scarcity
    - coupled human-natural system
    - alternative futures
    - scenarios
    - reservoirs
    - water law
    - Oregon
twin:
  pace: slow
  role: argument
  reach: bioregion
  tier: 3
  place: 'Willamette River Basin, Oregon, United States'
  scale: region
  operational: 'no: a research project that ended; its pages remain online'
  homepage: 'https://inr.oregonstate.edu/ww2100'
domains: [water, ecology, people]
evidence:
  verdict: 'inspectable'
  kind: 'A simulation of one river basin as 164,892 map polygons, stepping by day and by year from 2010 to 2099. It takes in no live data.'
  runs: 'unknown: it was run by the project for its publications. Nobody here ran it. The framework is a Windows program and the basin files are a large download.'
  method: 'yes: the project site describes each part of the model, and the main results are in a 2017 paper in PNAS, read here as an abstract.'
  code: 'yes: the Envision framework it is built on is at github.com/boltej/Envision, which answered on 20 December 2026. Whether the basin model itself is in that repository was not checked.'
  data: 'partly: the project site has a downloads page and an interactive map. The downloads were not opened.'
  used: 'unknown: no record was found of a water agency basing a decision on it. That is an absence in what was read, not a finding that it was never used.'
  independent: 'partly: the 2017 paper was peer reviewed. No outside test of the model against later measurements was found.'
  checked: '2026-12-20'
relations:
  - predicate: built_on
    target: engines/land-use-and-housing/envision
provenance:
  origin: agent
  sources:
    - title: 'Willamette Water 2100, project home page (Institute for Natural Resources, Oregon State University)'
      url: 'https://inr.oregonstate.edu/ww2100'
    - title: 'Willamette Water 2100, model introduction'
      url: 'https://inr.oregonstate.edu/ww2100/model-overview/model-introduction'
    - title: 'Jaeger and others, Finding water scarcity amid abundance using human-natural system models (PNAS, 2017)'
      url: 'https://doi.org/10.1073/pnas.1706847114'
    - title: 'Envision source code (boltej/Envision)'
      url: 'https://github.com/boltej/Envision'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude, from the two project pages and the paper''s abstract. The paper itself was not read. The pace, role, reach and tier are Claude''s reading. Anselm sent the link.'
  status: draft
---
Willamette Water 2100 asked one question of one river basin: where and when will water run short in the Willamette Basin of western Oregon over this century, as the climate warms and the population and economy grow?[^1] Faculty from Oregon State University, the University of Oregon, Portland State University and the University of California, Santa Barbara built it, paid for mainly by the US National Science Foundation with support from the National Oceanic and Atmospheric Administration.[^1] The project has ended and its site speaks of it in the past tense.[^1]

It is worth studying as a worked example of a whole-region model that joins the natural system to the human one, with the rules people live under written into the code.

## What is in the model

The basin is divided into 164,892 polygons, and the model runs from 1 January 2010 to 31 December 2099.[^2] Weather, snow, soil moisture and streamflow step by the day. Population, land use and prices step by the year.[^2]

Water demand is modelled for four sectors: urban areas, agriculture, upland forests and the fish that need water left in the stream.[^2] Urban demand responds to the price of water and to population. A farm model decides each year when and how much to irrigate, from groundwater and from streams.[^2]

Two sets of rules decide who gets water. One is the operating rules of the 13 federal reservoirs of the Willamette Project. The other is Oregon water law, which gives older water rights priority over newer ones.[^2] This is the part most models of a region leave out, and it is the part the authors found mattered most.

The model is built on [Envision](/engines/land-use-and-housing/envision/), a framework from Oregon State University for running alternative futures of a landscape.[^2]

## What it found

The 2017 paper's abstract reports that water scarcity "varies greatly across small distances and brief time periods, even in basins where water may be relatively abundant overall".[^3] It names three things that decide where scarcity falls: the cost of moving and storing water, the institutions that limit what people may do, and what the water is worth in a competing use.[^3] The authors say some results "were unexpected and may appear counterintuitive".[^3] The abstract does not say which. The paper would have to be read for that.

## What to take from it

- The legal and institutional rules are modelled as carefully as the hydrology. A model of a watershed that leaves out who holds the rights to the water will answer a different question.
- The framework's code is public, so the claims can be traced into the program.[^4]
- No record was found that the results changed a decision by a water agency. The project's own pages present it as research and education. Anyone citing it as a model that guided policy should find that evidence first.
- The scenarios end in 2099, so the model cannot be checked against most of what it projects. No comparison of its first years with measurements since 2010 was found.
