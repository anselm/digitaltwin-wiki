---
about:
  label: 'Participatory twins: what is built, and does it work?'
  description: >-
    Essays say digital twins can open city and watershed planning to
    residents. A check of the cases they cite: which exist, which are plans,
    and what the few evaluations found.
  tags:
    - participation
    - civic digital twin
    - participatory modelling
    - evaluation
    - evidence
    - urban planning
    - water governance
article: {}
domains:
  - people
  - places
  - water
relations:
  - predicate: about
    target: communication/companion-modelling
  - predicate: cites
    target: articles/people/how-people-respond-to-what-a-model-shows
  - predicate: about
    target: twins/helsinki-bologna
provenance:
  origin: agent
  sources:
    - title: 'Nabil Mohareb, AI-Powered Digital Twins for Participatory Urban Planning: Democratizing City Design (UIA magazine, dated 11/12/2025)'
      url: 'https://www.uia-architectes.org/en/mag/ai-powered-digital-twins-for-participatory-urban-planning-democratizing-city-design/'
    - title: 'Maiullari and others, Digital twin for supporting decision-making and stakeholder collaboration in urban decarbonization processes. A participatory development in Gothenburg (Environment and Planning B)'
      url: 'https://doi.org/10.1177/23998083241286030'
    - title: 'Luca and others, Towards Civic Digital Twins (arXiv 2412.06328)'
      url: 'https://arxiv.org/abs/2412.06328'
    - title: 'civic-digital-twins, a Python library (fbk-most)'
      url: 'https://github.com/fbk-most/civic-digital-twins'
    - title: 'Altındaş and others, a roadmap for an urban digital twin of İzmir (Urban Planning 11, 12635)'
      url: 'https://doi.org/10.17645/up.12635'
    - title: 'ResilientHydroTwin, project 482.482.302 (Dutch Research Council, NWO)'
      url: 'https://www.nwo.nl/en/projects/482482302'
    - title: 'IWMI brief on the Limpopo River Basin digital twin (CGSpace)'
      url: 'https://hdl.handle.net/10568/181046'
    - title: 'Catherine Bale, Participatory modelling: A review of applications in energy whole-systems modelling to support decision making (University of Leeds)'
      url: 'https://www.birmingham.ac.uk/documents/college-eps/energy/research/ascend/ascend-participatory-modelling-review-final.pdf'
    - title: 'Becu, Neef, Schreinemachers and Sangkapitux, Participatory computer simulation to support collective decision-making (Land Use Policy, 2008)'
      url: 'https://doi.org/10.1016/j.landusepol.2007.11.002'
    - title: 'King and Thornton, Staying the Course: Collaborative Modeling to Support Adaptive and Resilient Water Resource Governance in the Inland Northwest (Water, 2016)'
      url: 'https://doi.org/10.3390/w8060232'
    - title: 'Molla, Jaiswal and Herman, Contested Flows (Earth''s Future, 2025)'
      url: 'https://doi.org/10.1029/2024EF005182'
    - title: 'SJV-gen-modeling, the code for Contested Flows (njmolla)'
      url: 'https://github.com/njmolla/SJV-gen-modeling'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude. Read directly: the UIA essay, the Gothenburg paper''s first pages, the Bologna abstract, the library''s README and the Bale review. Sources 5, 6, 7, 9, 10 and 11 were read by a research agent, which returned short quotations with their addresses; those quotations were not rechecked against the pages. The two repositories answered on 20 December 2026. Anselm asked the question this page tries to answer.'
  status: draft
---
A reader who searches for digital twins and public participation finds confident essays. One in the magazine of the International Union of Architects says twins are moving "from experimental tools to mainstream planning infrastructure" and argues they serve the public only when governed as "civic digital commons".[^1] It is a careful opinion essay with references. This page takes its examples, and others that turn up in the same searches, and asks of each one: does the thing exist, did residents use it, and did anyone measure what came of it?

The short answer: a handful of tools exist and were tried with small groups of stakeholders. Most of what is called a participatory twin is a design, a roadmap or a funded plan. Evaluations are rare, and those that exist report on whether people found a session useful. None found here measured whether a decision came out better.

## The cases, sorted by what exists

| Case | What exists | What is known about its effect |
|---|---|---|
| Gothenburg, energy viewer | A web viewer of building-energy scenarios, built and tested in workshops with city stakeholders.[^2] | Users rated it. The authors report that clear scenario content and a readable interface mattered most for discussion across departments.[^2] |
| Bologna, civic digital twin | A paper that defines the idea and two intended uses, and an early-stage code library.[^3][^4] | Nothing yet. The paper says the twin "is being developed" and describes its "intended use".[^3] |
| İzmir | A roadmap. | The paper says it "has not yet been implemented as an operational UDT".[^5] |
| ResilientHydroTwin, Netherlands | A research grant, 2024 to 2027. | No outputs were listed on the funder's page when it was read.[^6] |
| Limpopo River Basin | A running twin, handed to the basin's commission. It sits behind a login and no code is public.[^7] | Not evaluated in the brief, which is not peer reviewed.[^7] |
| Northern Thailand, companion modelling | A simulation used in village sessions on sharing water, reported in 2008.[^9] | "One-third of the participants thought it useful", by the authors' count.[^9] |
| Inland Northwest, United States | A system dynamics model built with stakeholders over several years.[^10] | Described in words by the people who ran it, who note their own possible bias.[^10] |
| San Joaquin Valley, California | A model of how water actors and their strategies interact, with public code.[^11][^12] | A research model. It was not built with or for residents. |

## Two corrections to what the essays say

The UIA essay describes "Gothenburg's Climate Decision Theatre (CDTE)".[^1] The paper it cites contains no such phrase. CDTE is the paper's abbreviation for its city digital twin, and the tool is the "CDTE Viewer".[^2] The study is real and the essay's summary of its finding is fair. The name is wrong.

The essay says Bologna's civic twin "is being co-designed" and "gradually evolves into a shared digital commons".[^1] The paper it cites is a statement of intent. Its abstract lists what the twin "must be able to" do.[^3] The code library its authors' institute has published says of itself that it is "in an early development stage".[^4] That the library belongs to the same project is an inference from the shared name and institute.

Neither slip is large. Together they show how a plan becomes a fact when it is passed from a paper to an essay to a search summary.

## What reviews of participatory modelling found

Modelling with stakeholders is decades older than the phrase "digital twin", and its literature is more candid. A review written for energy modellers at the University of Leeds says:

> It is very difficult to evaluate whether a participatory modelling process contributes to better decisions, often because of the time-lags involved, the complexity of the system, and the number of decision-makers involved.[^8]

The same review describes one study that did try. Its authors found "that the numerical model had a limited effect; the results did not provoke discussion and were either not incorporated into future work or were rejected", and that one participant used the results to "sell an idea" already held.[^8]

The Gothenburg team's finding points the same way from the other side. What made their viewer work in a room was plain content and a readable screen.[^2] That agrees with the wider evidence on [how people respond to what a model shows](/articles/people/how-people-respond-to-what-a-model-shows/).

## What this means for someone building one

- Say which of three things you have: a tool people have used, a tool that runs, or a plan. Readers will assume the first.
- Plan the evaluation before the first workshop. Decide what would count as the model having changed something, and who will record it.
- Expect the learning in the room to matter more than the numbers. [Companion modelling](/communication/companion-modelling/) is a method built on that expectation.
- Keep the first version small enough that residents can see how an answer was reached.

## What was not checked

No search was made for evaluations in languages other than English. The Helsinki and Bologna programmes have their own entry: [Helsinki and Bologna](/twins/helsinki-bologna/). A meeting with a standing track on participation and ethics is [DTRUE](/events/dtrue-2026/); its 2026 papers were not read and may hold evaluations this page lacks.
