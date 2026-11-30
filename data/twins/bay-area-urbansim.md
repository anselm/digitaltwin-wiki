---
about:
  label: Bay Area UrbanSim
  description: >-
    The land use model the San Francisco Bay Area's regional planning agency
    runs to forecast where homes and jobs go, parcel by parcel, in five-year
    steps. The code is public; the input data is not.
  aliases:
    - BAUS
  tags:
    - land use
    - housing
    - forecast
    - parcels
    - regional planning
    - San Francisco Bay Area
twin:
  pace: slow
  role: both
  reach: bioregion
  tier: 2
  place: 'San Francisco Bay Area, United States'
  scale: region
  operational: operational
  homepage: 'https://bayareametro.github.io/bayarea_urbansim/main'
open:
  source: open
  data: closed
  api: unknown
  participation: unknown
  note: The code is on GitHub. Its instructions say the model inputs are stored on the agency's servers for internal use. The repository's licence was not read.
domains: [places, people]
relations:
  - predicate: built_on
    target: engines/land-use-and-housing/urbansim
  - predicate: answers
    target: questions/housing-and-land-use
evidence:
  verdict: 'code-only'
  kind: 'A land use forecast that a regional agency runs for itself. Its code is public and its inputs are not.'
  runs: 'no: for the public. The README says the models inputs are "stored on MTCs servers for internal use".'
  method: 'yes: a documentation site describes the model and its sub-models. Only its overview was read.'
  code: 'yes: github.com/BayAreaMetro/bayarea_urbansim exists. Its licence was not read.'
  data: 'no: the inputs are internal. Whether forecast outputs are published was not looked into.'
  used: 'unknown: the documentation says its forecasts feed the regional travel model. No named plan or decision was read.'
  checked: '2026-11-30'
provenance:
  origin: agent
  sources:
    - title: 'Bay Area UrbanSim (BAUS): model overview (documentation site)'
      url: 'https://bayareametro.github.io/bayarea_urbansim/main'
    - title: 'BayAreaMetro/bayarea_urbansim: README (GitHub)'
      url: 'https://raw.githubusercontent.com/BayAreaMetro/bayarea_urbansim/main/README.md'
  created: '2026-11-30'
  reviewed: '2026-11-30'
  reviewed_by: 'Claude, from the opening of the documentation overview and the README. The sub-model pages, the scenario, input and output pages and the repository itself were not read. That the agency is the Metropolitan Transportation Commission comes from the README''s reference to MTC''s servers and the BayAreaMetro account, not from a page that says so outright. The tier, pace, role and reach are Claude''s first reading.'
  status: draft
---
Bay Area UrbanSim, or BAUS, is a model of where households, employers and developers put themselves across the nine-county San Francisco Bay Area over the coming decades.[^1] Its documentation calls it "a microeconomic land use model used to forecast intraregional growth and study urban policies".[^1] It is an implementation of [UrbanSim](/engines/land-use-and-housing/urbansim/) for one region, kept by the regional planning agency, with its inputs on the servers of the Metropolitan Transportation Commission.[^2]

## How it works

The parcel is the unit. Developers in the model work out which parcels are feasible to build on, for housing or for workplaces. Households and firms choose where to locate from modelled preferences. Building prices are updated at each step to reflect demand, which changes what is feasible to redevelop next.[^1] These core models run every five years of simulated time.[^1]

The regional totals are not BAUS's own. The number of households and jobs in future years comes from a separate regional economic model, REMI, and BAUS distributes them.[^1] Its land use forecast then goes to the regional travel model to evaluate travel.[^1]

## What is open

The code is public on GitHub and runs from the command line in Python.[^2] The inputs are another matter: the setup instructions tell the user to point the model at source inputs "stored on MTC's servers for internal use".[^2] An outsider can read how the model works and cannot, from what the README says, run the agency's forecast.

## Why it is here

It is a model of a real city region's future that an agency runs as part of its work, with its method published. That makes it a reference point for newer efforts to model San Francisco's housing, such as the [City Science Lab @ San Francisco](/organizations/city-science-lab-san-francisco/), which had published no model when its entry was written.
