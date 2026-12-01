---
about:
  label: FATES
  description: >-
    Open vegetation model from US national laboratories that grows a forest as
    cohorts of trees competing for light, with fire, logging and regrowth. It
    runs only inside a larger land model.
  aliases:
    - Functionally Assembled Terrestrial Ecosystem Simulator
  tags:
    - forest
    - vegetation model
    - carbon
    - wildfire
    - logging
    - succession
    - Earth system models
tool:
  tier: 2
  form: research model, a module that runs inside a host land model
  group: Ecosystems and land
  homepage: 'https://fates-users-guide.readthedocs.io/en/latest/'
  licence: 'its own open terms, resembling BSD 3-clause; the licence file names no standard licence'
  cost: free
domains:
  - ecology
  - climate
  - fire
open:
  source: open
  data: unknown
  api: unknown
  participation: open
  licence: 'own open terms (the licence file names no standard licence)'
  note: The code is at github.com/NGEET/fates. Its README says most users should not clone it directly, because the host model fetches it.
evidence:
  verdict: 'code-only'
  kind: 'A forest and vegetation model. It simulates forward in time. A reader can obtain and run it, with effort; nothing is hosted to try.'
  runs: 'partly: there is no hosted service. A tutorial provides a container for running it on one''s own machine, inside the E3SM land model. It was not run for this entry.'
  method: 'yes: a technical note documents each process, and two papers describe and test the model.'
  code: 'yes: github.com/NGEET/fates exists; its latest tag on 1 December 2026 was sci.1.95.1_api.47.0.0.'
  data: 'unknown: inputs come from the host model''s global datasets. No output archive was looked for.'
  used: 'partly: published research at named forests, including Barro Colorado Island in Panama and the Tapajós National Forest in Brazil. No use for a management decision was found.'
  independent: 'partly: the papers are peer reviewed and written by the model''s developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: part_of
    target: engines/ecosystems-and-land/ctsm
provenance:
  origin: agent
  sources:
    - title: 'NGEET/fates: README (GitHub)'
      url: 'https://raw.githubusercontent.com/NGEET/fates/HEAD/README.md'
    - title: 'FATES frequently asked questions (FATES User''s Guide)'
      url: 'https://fates-users-guide.readthedocs.io/en/latest/user/faq.html'
    - title: 'Technical Documentation for FATES'
      url: 'https://fates-users-guide.readthedocs.io/projects/tech-doc/en/latest/fates_tech_note.html'
    - title: 'FATES tutorial: introduction to the containerized tutorial'
      url: 'https://fates-users-guide.readthedocs.io/projects/tutorial/en/latest/docker_introduction.html'
    - title: 'FATES tutorial: running at a new site'
      url: 'https://fates-users-guide.readthedocs.io/projects/tutorial/en/latest/new_site.html'
    - title: 'NGEET/fates: LICENSE.txt (GitHub)'
      url: 'https://raw.githubusercontent.com/NGEET/fates/HEAD/LICENSE.txt'
    - title: 'The impacts of selective logging on forest dynamics in the Tapajós (Huang and others, Biogeosciences 17, 4999-5023, 2020)'
      url: 'https://bg.copernicus.org/articles/17/4999/2020/'
    - title: 'Benchmarking and parameter sensitivity of physiological and vegetation dynamics using FATES at Barro Colorado Island, Panama (Koven and others, Biogeosciences 17, 3017-3044, 2020)'
      url: 'https://bg.copernicus.org/articles/17/3017/2020/'
    - title: 'FATES: current unsupported or broken features (FATES User''s Guide)'
      url: 'https://fates-users-guide.readthedocs.io/en/latest/user/Current-Unsupported-or-Broken-Features.html'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; five quotations, the licence file and the latest tag were rechecked against the live pages. Of the two papers the abstracts were used. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
FATES is a model of how vegetation grows, competes and dies, written to sit inside the land component of a climate model.[^1,2] Its name stands for Functionally Assembled Terrestrial Ecosystem Simulator. It is developed by a group of United States national laboratories and universities, with primary support from the Department of Energy.[^1]

## How it represents a forest

Most land models in climate science treat the vegetation in a grid cell as one or two large leaves. FATES keeps track of who is in the forest. Plants are grouped into cohorts by type and height, and for each cohort the model follows one representative plant.[^3] Cohorts compete for light according to their height.[^3] The land is divided into patches by time since the last disturbance, which the technical note describes as following "the trajectory of succession from disturbed ground to 'mature' ecosystems".[^3] The patches have areas and no locations: the model does not know where in the cell a patch is.[^3]

Leaf-level processes run at each model time step, typically half an hour, and growth and mortality once a day.[^3] It can be run for one site or for the globe.[^2,4]

## What it can be asked

The post-disturbance questions a forest manager would put are within its range, by its documentation:[^3]

- **Fire.** Fire is simulated with the SPITFIRE model, and small fires can burn the understorey alone.
- **Logging.** A selective logging module represents what follows a logging event.
- **Land use change** is treated as a second kind of human disturbance.
- **Drought.** Mortality from drought is included through a proxy. The technical note says a mechanistic simulation of hydraulic failure "is not undertaken on account of it's mechanistic complexity".
- **Regrowth** follows from the patch structure.

A study at the Tapajós National Forest in Brazil set the logging module to reproduce a logging experiment and found that carbon stocks, forest structure and composition took more than thirty years to recover, depending on the practice and intensity.[^7]

## What it takes to run

FATES does not run alone. Its README says it "needs to be run through a host model", which is the land model of E3SM or of CESM, the latter being [CTSM](/engines/ecosystems-and-land/ctsm/).[^1] The host supplies soil water and physics, snow, rivers and gas exchange at the surface; FATES supplies everything about the vegetation.[^2] A user therefore has to learn the host as well.[^4]

For one place it needs surface and domain files and weather: at a minimum six-hourly temperature, sunlight, precipitation, humidity and wind speed, which can be cut from global datasets.[^5] The forest can be started from inventory data.[^5]

The project says work is typically done on computing clusters or supercomputers, and that setting up the host model "can be daunting".[^4] It offers a tutorial in a container for running single sites on one's own machine.[^4] The code is Fortran.

## What its makers caution

- The default set of plant types is "to be taken with a pinch of salt", in the words of the project's own questions page.[^2]
- The Tapajós study found the version it used overestimated water stress in the dry season and gave too few stems and too little leaf area.[^7]
- At Barro Colorado Island, adding more competing plant types pushed the model strongly towards more productive forests with more biomass.[^8]
- Nutrient dynamics are described as having had very limited testing.[^9]

No coupling to a data assimilation system or to satellite products such as GEDI was found in the pages read. A mode exists in which leaf area and canopy height are supplied from satellite observations in place of being simulated.[^3]
