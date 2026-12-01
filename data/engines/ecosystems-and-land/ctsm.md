---
about:
  label: CTSM and the Community Land Model
  description: >-
    The open land model of the US Community Earth System Model, kept at NCAR:
    energy, water, carbon and nitrogen on land, with fire, crops and wood
    harvest. It runs for the globe or for a single site.
  aliases:
    - Community Terrestrial Systems Model
    - CLM
    - Community Land Model
    - CLM5
  tags:
    - land model
    - carbon
    - water
    - vegetation
    - wildfire
    - Earth system models
    - data assimilation
tool:
  tier: 2
  form: research model, the land component of an Earth system model
  group: Ecosystems and land
  homepage: 'https://www.cesm.ucar.edu/models/clm'
  licence: 'UCAR''s own open terms, resembling the NCSA licence; the licence file names no standard licence'
  cost: free
domains:
  - ecology
  - climate
  - water
open:
  source: open
  data: open
  api: unknown
  participation: open
  licence: 'own open terms (the licence file names no standard licence)'
  note: The code is at github.com/ESCOMP/CTSM. Input datasets are distributed with the Community Earth System Model.
evidence:
  verdict: 'code-only'
  kind: 'A model of the land surface that simulates forward in time. A reader can obtain and run it; nothing is hosted to try.'
  runs: 'partly: there is no hosted service. The documentation describes single-point runs that need one processor, and ready-made runs at research tower sites. It was not run for this entry.'
  method: 'yes: a technical note documents each process and a 2019 paper describes version 5.'
  code: 'yes: github.com/ESCOMP/CTSM exists; its latest development tag on 1 December 2026 was ctsm5.4.070.'
  data: 'partly: global input datasets come with the model, and the tool for cutting one point from them is documented as running as-is only on NCAR''s supercomputer.'
  used: 'yes: it is the land component of the Community Earth System Model, version 2, by the abstract of its 2019 paper.'
  independent: 'partly: the papers are peer reviewed and written by the model''s developers.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: part_of
    target: engines/weather-and-climate/cesm
provenance:
  origin: agent
  sources:
    - title: 'Community Land Model (CESM, NCAR)'
      url: 'https://www.cesm.ucar.edu/models/clm'
    - title: 'ESCOMP/CTSM: README (GitHub)'
      url: 'https://raw.githubusercontent.com/ESCOMP/CTSM/HEAD/README.md'
    - title: 'CLM model description (CESM, NCAR)'
      url: 'https://www.cesm.ucar.edu/models/clm/model-description'
    - title: 'CTSM documentation: user''s guide and technical note'
      url: 'https://escomp.github.io/CTSM/'
    - title: 'CTSM user''s guide: single-point and regional configurations'
      url: 'https://escomp.github.io/CTSM/users_guide/running-single-points/intro-to-single-pt-regional.html'
    - title: 'CTSM technical note: fire'
      url: 'https://escomp.github.io/CTSM/tech_note/Fire/CLM50_Tech_Note_Fire.html'
    - title: 'CTSM technical note: plant mortality'
      url: 'https://escomp.github.io/CTSM/tech_note/Plant_Mortality/CLM50_Tech_Note_Plant_Mortality.html'
    - title: 'CTSM technical note: FATES'
      url: 'https://escomp.github.io/CTSM/tech_note/FATES/CLM50_Tech_Note_FATES.html'
    - title: 'CLM-DART: the DART interface to the Community Land Model (Data Assimilation Research Testbed documentation)'
      url: 'https://docs.dart.ucar.edu/en/latest/models/clm/readme.html'
    - title: 'The Community Land Model version 5 (Lawrence and others, Journal of Advances in Modeling Earth Systems 11, 4245-4287, 2019): Crossref record with abstract'
      url: 'https://api.crossref.org/works/10.1029/2018MS001583'
    - title: 'ESCOMP/CTSM: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/ESCOMP/CTSM/HEAD/LICENSE'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and the data-assimilation statement were rechecked against the live pages. Of the 2019 paper only the abstract was read. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
The Community Land Model, CLM, is the part of the Community Earth System Model that represents the land.[^1] Its code now lives in a wider framework, the Community Terrestrial Systems Model or CTSM, of which CLM is one configuration.[^1,2] It is developed by the CESM Land Model Working Group and maintained at the National Center for Atmospheric Research in the United States, with the National Science Foundation as the main funder of CESM.[^1,4] The wiki describes the parent model under [CESM](/engines/weather-and-climate/cesm/).

## What it simulates

The model follows energy, water, carbon and nitrogen through vegetation, litter and soil.[^1,3] Its list of processes includes soil water and groundwater, snow, rivers, urban surfaces, crops and their management, wood harvest and fire.[^1] Each grid cell is divided among types of surface, and the vegetated part among up to fifteen plant types plus bare ground.[^3,4]

In its default form the vegetation of each plant type is a canopy of sunlit and shaded leaf, with no trees of different sizes and no record of when a patch was last disturbed.[^8] Trees die at a fixed yearly rate set for each plant type.[^7] The mortality chapter says this "should be better constrained".[^7] For forests with structure, succession and mortality that depends on conditions, CLM can run [FATES](/engines/ecosystems-and-land/fates/) in place of its default vegetation.[^7,8]

Fire is modelled in four parts: fires outside cropland and tropical closed forest, agricultural fires, deforestation fires and peat fires, with burned area depending on weather, vegetation and human activity.[^6]

## Running it for one place

CTSM is built to run from the whole globe down to a single point.[^5] A single-point run needs a surface dataset for the point and weather to drive it, and the documentation says such runs need minimal computing and can use a workstation.[^5] It offers ready-made runs at research tower sites of the US National Ecological Observatory Network, driven by the towers' own weather records.[^5]

The practical obstacles are stated in the documentation too. The quick-start assumes NCAR's supercomputer, and the tool for cutting a point from the global datasets is described as running as-is only there.[^4] A run that includes carbon first has to be spun up until the slow pools of carbon and nitrogen settle.[^5] The code is Fortran, with tools in Python.

## Joining it to observations

This is the one model on the wiki's forest list for which a link to a data assimilation system was found. The Data Assimilation Research Testbed, also from NCAR, has an interface to CLM, and its documentation says the pair "has been used to assimilate snow data, soil moisture, leaf area index, biomass, solar-induced fluorescence and more".[^9] The same page notes that the interface was tested against a particular older release and that CLM "is a rapidly-moving target".[^9] It lists a 2021 study that used it to improve the model's biomass and carbon exchange across the western United States; that paper was not read for this entry.[^9]

## Cautions

The abstract of the 2019 paper on version 5 says that establishing whether a given variable has improved "is challenged by forcing uncertainty, parametric uncertainty, and model structural complexity".[^10] The project's website names version 5 as the current release, while the development documentation refers to version 6; no page announcing a release of version 6 was found.

The licence file grants free use and names no standard licence.[^11]
