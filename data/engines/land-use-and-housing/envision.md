---
about:
  label: Envision
  description: >-
    A framework from Oregon State University for running alternative futures
    of a landscape: a map of polygons, actors who decide land use, and
    plug-in models of water, fire and growth. Open source.
  aliases:
    - ENVISION
    - Oregon State Envision
  tags:
    - alternative futures
    - land use change
    - agent-based
    - coupled human-natural system
    - scenarios
    - GIS
    - plug-ins
tool:
  tier: 2
  form: desktop modelling framework with plug-in models, written in C++ for Windows
  group: Land use and housing
  homepage: 'https://envision.bee.oregonstate.edu/'
  cost: free
open:
  source: open
  data: unknown
  api: 'no'
  participation: unknown
  licence: 'GNU GPL version 3 or later, stated in the headers of the source files. A research agent reported that the repository has no separate licence file; that was not rechecked.'
  note: The source is public. It builds on Windows. No one here built or ran it.
evidence:
  verdict: 'code-only'
  kind: 'A framework, not a model of any one place. Each study supplies its own map and chooses its plug-ins.'
  runs: 'unknown: not built or run here. It is a Windows program.'
  method: 'yes: the project site documents the input files, the plug-ins and the policy language.'
  code: 'yes: github.com/boltej/Envision answered on 20 December 2026.'
  data: 'unknown: the site has a downloads page, which was not opened.'
  used: 'yes: the Willamette Water 2100 project built its basin model on it, and the site lists other case studies, which were not read.'
  independent: 'partly: the Willamette results were published in a peer-reviewed journal. No study by people outside the developer''s circle was looked for.'
  checked: '2026-12-20'
domains:
  - places
  - water
  - ecology
relations:
  - predicate: alternative_to
    target: engines/land-use-and-housing/urbansim
provenance:
  origin: agent
  sources:
    - title: 'Envision, project site (Oregon State University)'
      url: 'https://envision.bee.oregonstate.edu/'
    - title: 'Envision source code (boltej/Envision)'
      url: 'https://github.com/boltej/Envision'
    - title: 'Willamette Water 2100, model introduction'
      url: 'https://inr.oregonstate.edu/ww2100/model-overview/model-introduction'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude, from the project site''s overview, one source file and the Willamette project page. The case studies and publications pages were not read. The tier and the comparison with UrbanSim are Claude''s reading.'
  status: draft
---
Envision is a program for asking what a landscape will look like under different futures. Its site describes it as "a GIS-based tool for scenario-based community and regional integrated planning and environmental assessments".[^1] John Bolte and colleagues at Oregon State University develop it.[^3]

## How it works

A study area is a map of polygons, each carrying its land cover, ownership and whatever else the study needs. Three things act on the map each step.

- **Plug-in models** change the land or measure it: streamflow, vegetation, fire, urban growth. The site says a study can use the standard plug-ins or write its own.[^1]
- **Actors** stand for the people who decide what happens on a parcel. The site calls this a "multiagent modeling" subsystem.[^1]
- **Policies** are the choices open to actors, written in the framework's own policy language.[^1]

A scenario is a set of policies and outside conditions such as climate and population. Running several scenarios over the same map gives the alternative futures to compare.

## Where it has been used

The best documented use on this wiki is [Willamette Water 2100](/twins/willamette-water-2100/), which modelled water supply and demand across 164,892 polygons of an Oregon river basin to the year 2099.[^3] The Envision site lists other case studies, which were not read for this entry.[^1]

## Limits

- It is a Windows desktop program in C++.[^2] A group without Windows machines or C++ skills will find it hard to adopt.
- It is a framework. The quality of a result depends on the map, the plug-ins and the policies a study team supplies, and a study built on Envision has to be judged on its own.
- [UrbanSim](/engines/land-use-and-housing/urbansim/) covers some of the same ground for cities. Envision has been used more for rural and mixed landscapes with water and forest in them.
