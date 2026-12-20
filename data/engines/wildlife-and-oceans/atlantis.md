---
about:
  label: Atlantis
  description: >-
    A whole-of-ecosystem model of a sea region from CSIRO in Australia:
    ocean physics, the food web, fishing fleets and their management in one
    simulation. Free on signed request; the code is not public.
  aliases:
    - Atlantis ecosystem model
    - CSIRO Atlantis
  tags:
    - marine ecosystem
    - fisheries
    - management strategy evaluation
    - end-to-end model
    - food web
tool:
  tier: 2
  form: end-to-end marine ecosystem simulation
  group: Wildlife and oceans
  homepage: 'https://research.csiro.au/atlantis'
  cost: free
open:
  source: closed
  data: unknown
  api: 'no'
  participation: closed
  licence: 'A royalty-free licence from CSIRO, granted to people who sign and return it'
  note: The model's wiki says the code is free and may not be charged for, and that access follows a signed licence. It is not in a public repository, so nobody can read it without asking.
evidence:
  verdict: 'running-closed'
  kind: 'A simulation of one marine region as a set of boxes and depth layers, with groups of species, fleets and management rules.'
  runs: 'unknown: not obtained or run here.'
  method: 'yes: the developers keep a public wiki with a manual, and the model is described in peer-reviewed papers.'
  code: 'no: available only under a signed licence.'
  data: 'unknown: each application has its own inputs; none were looked for.'
  used: 'yes: a 2014 paper reports its use to test whole-fishery management strategies for the fishery of south-eastern Australia.'
  independent: 'partly: a research agent reported that the model has been set up for more than 30 places by many teams. That count was not rechecked.'
  checked: '2026-12-20'
domains:
  - ecology
  - food
  - water
relations:
  - predicate: alternative_to
    target: engines/wildlife-and-oceans/ecopath-with-ecosim
provenance:
  origin: agent
  sources:
    - title: 'Atlantis ecosystem model, wiki home page'
      url: 'https://atlantis-ecosystem-model.github.io/atlantis-wiki/atlantis-ecosystem-model-home-page.html'
    - title: 'Fulton and others, Lessons in modelling and management of marine ecosystems: the Atlantis experience (Fish and Fisheries, 2011)'
      url: 'https://doi.org/10.1111/j.1467-2979.2011.00412.x'
    - title: 'Fulton and others, An integrated approach is needed for ecosystem based fisheries management: insights from ecosystem-level management strategy evaluation (PLoS ONE, 2014)'
      url: 'https://doi.org/10.1371/journal.pone.0084242'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude. The licence wording was read on the wiki page. The two papers were read by a research agent, which returned short quotations; they were not rechecked against the papers. The tier is Claude''s reading.'
  status: draft
---
Atlantis simulates a whole sea region at once: currents and nutrients, plankton to whales, the fishing fleets, and the rules set by whoever manages the fishery. It was developed at CSIRO, Australia's national science agency, with Beth Fulton as its lead author.[^2]

It is the clearest case on this wiki of a whole-system model of a region that has been used to weigh real management choices, and one whose code a newcomer cannot simply read.

## What it is used for

Its main use is management strategy evaluation: running a proposed set of fishing rules through the simulated ecosystem to see how fish stocks, other species and the fleets fare over decades. A 2014 paper reports this for the fishery of south-eastern Australia.[^3]

The developers set a limit on that use themselves. In their words the model "should not be used for tactical short term advice such as setting quotas".[^2] It is for comparing strategies, and a quota for next year needs a different tool.

## Getting it

The wiki says "Atlantis is under a royalty free licence" and asks anyone who wants the code to sign the licence and send it in.[^1] It is free, and it comes with an offer of help. It is not open source in the usual sense: the code is in no public repository and cannot be inspected before asking.

## Compared with Ecopath with Ecosim

[Ecopath with Ecosim](/engines/wildlife-and-oceans/ecopath-with-ecosim/) models the food web and fishing and is much lighter to set up. Atlantis adds the physical ocean, space and the management system, and takes a team and years to build for a new region.
