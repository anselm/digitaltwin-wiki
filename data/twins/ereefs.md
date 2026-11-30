---
about:
  label: eReefs
  description: >-
    A modelling and monitoring system for the Great Barrier Reef that
    simulates water movement, sediment, waves and biogeochemistry from the
    river catchments to the open ocean.
  tags:
    - coral reef
    - water quality
    - hydrodynamic model
    - open data
    - Australia
twin:
  pace: both
  role: both
  reach: bioregion
  tier: 2
  place: 'Great Barrier Reef, Australia'
  scale: reef
  operational: 'reconstructions of past conditions continue; daily near-real-time runs ended in January 2024'
  homepage: 'https://www.ereefs.org.au/'
open:
  source: open
  data: open
  api: 'yes'
  participation: unknown
  licence: CC BY 4.0
  note: >-
    Model results and observations are published under CC BY 4.0, the
    modelling software (CSIRO EMS) and the emsarray Python library are
    released as open source, and data can be reached through a visualisation
    portal, a Data Brokering Layer API or directly from the host agencies.
domains: [water, ecology]
evidence:
  verdict: 'inspectable'
  kind: 'A hydrodynamic and biogeochemical model of the Great Barrier Reef with open results. Its daily near-real-time runs stopped in January 2024; what continues is a reconstruction of past conditions, extended from time to time.'
  runs: 'partly: the data explorer, visualisations and data interface answer. The makers write that they chose "to cease operation of the GBR4 near-real-time models", with the datasets ending on 17 January 2024.'
  method: 'yes: the models and the software they run on are described on the projects site.'
  code: 'yes: the modelling software is public at github.com/csiro-coasts/EMS under CSIROs own terms, which permit redistribution and use. Tools for reading the output are at github.com/open-AIMS/ereefs.'
  data: 'yes: model results are served openly under CC BY 4.0.'
  used: 'yes: by the makers account, to set the water quality targets of the Reef 2050 plan and to score the last five Reef Water Quality Report Cards. The government pages that would confirm it refused automated reading.'
  checked: '2026-11-30'
provenance:
  origin: agent
  sources:
    - title: eReefs - eReefs
      url: 'https://www.ereefs.org.au/'
    - title: eReefs Outputs - eReefs
      url: 'https://www.ereefs.org.au/outputs/'
    - title: eReefs Copyright and Licence - eReefs
      url: 'https://www.ereefs.org.au/legal/copyright-and-licence'
    - title: >-
        a world-first delivering vital information about the entire Great
        Barrier Reef from catchment to ocean
      url: 'https://research.csiro.au/ereefs/'
    - title: About eReefs
      url: 'https://research.csiro.au/ereefs/welcome-to-ereefs/about-ereefs/'
    - title: eReefs data
      url: 'https://research.csiro.au/ereefs/ereefs-data/'
    - title: 'Marine model results (eReefs open-access datasets)'
      url: 'https://www.ereefs.org.au/outputs/open-access-datasets/marine-model-results'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the sources listed'
  status: draft
---
The partners are the Great Barrier Reef Foundation, CSIRO, the Australian Institute of Marine Science, the Bureau of Meteorology and the Queensland Government.[^5] Observations come through the Integrated Marine Observing System and the Great Barrier Reef Marine Park Authority, and the Australian Government's Reef Trust funds the program.[^3]

The models cover the reef from the end of the river catchments and estuaries through the reef lagoon to the open ocean.[^1,5] The suite has hydrodynamic, sediment, wave and biogeochemical models: the hydrodynamic ones compute how water moves, and the biogeochemical ones follow nutrients and living matter in the water.[^4] The main runs are the GBR4 and GBR1 regional models.[^2] RECOM lets a user configure a small local model nested inside the regional results.[^2] The other main line of work is satellite ocean-colour remote sensing: reading what the water holds from its colour as seen from orbit.[^4]

The program has run since 2012, and was funded under the Reef 2050 Long-Term Sustainability Plan and the Reef 2050 Water Quality Improvement Plan.[^1] With the Paddock to Reef and Marine Monitoring programs, it tracks where sediments and nutrients from land-based runoff end up, and its conditions feed programs on bleaching, crown-of-thorns starfish control and reef restoration.[^1] eReefs lists 111 peer-reviewed publications.[^2] The project's own data page says the daily near-real-time model runs were stopped, with those datasets ending on 17 January 2024; reconstructions of past conditions are extended from time to time.[^7] The modelling team presented at the 2025 Australian Coral Reef Society conference.[^1,4]

Datasets from eReefs observing and modelling are published under a Creative Commons Attribution 4.0 licence and may be reused in other products.[^2,3] Software is released as open source wherever possible, including the modelling software, CSIRO EMS, and emsarray, a Python library for reading its results.[^2]

Data can be reached three ways:[^6]

- the visualisation portal
- a Data Brokering Layer API, for developers to discover each product's data services
- direct links to the services at the host organisations

There are also Jupyter notebooks, Python and R tutorials, and a time-series extraction tool.[^2]
