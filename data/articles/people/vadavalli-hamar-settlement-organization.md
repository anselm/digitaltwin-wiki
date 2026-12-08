---
about:
  label: How villages take their shape from household choices
  description: >-
    A 2026 preprint maps 8,260 huts in 790 Hamar villages in Ethiopia and
    finds the land explains little of how villages are laid out. A simple
    rule about neighbours, run household by household, reproduces much of it.
  aliases:
    - Human spatial organization emerges from decentralized decisions
  tags:
    - settlement patterns
    - agent-based model
    - emergence
    - self-organisation
    - pastoralism
    - Ethiopia
    - preprint
article:
  tier: 2
  url: 'https://doi.org/10.31235/osf.io/65rbk_v1'
  published: '2026-12-01'
  publisher: 'SocArXiv, a preprint; not peer reviewed'
  authors:
    - Bhavya Deepti Vadavalli
    - Wade Campbell
    - Luke Glowacki
domains:
  - people
  - places
open:
  source: partly
  data: closed
  api: unknown
  participation: unknown
  licence: CC BY 4.0 (the preprint)
  note: The code for the agent-based model and the statistical tests is on OSF through a view-only link given in the paper; it carries folders for single and batch runs and an R script. No licence for the code was seen. Hut and village locations are withheld to protect the communities and may be shared for research on request.
relations:
  - predicate: about
    target: questions/how-would-these-people-respond
provenance:
  origin: agent
  sources:
    - title: 'Vadavalli, Campbell and Glowacki (2026), Human spatial organization emerges from decentralized decisions. SocArXiv preprint, version 1'
      url: 'https://osf.io/preprints/socarxiv/65rbk_v1'
    - title: 'Code for the paper, on OSF (view-only link from the paper''s data statement)'
      url: 'https://osf.io/bxm93/overview?view_only=cad9536c21b440f3bafd663133122dd4'
  created: '2026-12-08'
  reviewed: '2026-12-08'
  reviewed_by: 'Claude, from the full text of the preprint, 37 pages. The supplementary information was not read. The code folder was listed and not opened or run. Anselm sent the link.'
  status: draft
---
This preprint asks how the layout of villages arises when no one plans them and each household decides for itself where to live.[^1] Its case is the Hamar, farmers and herders in southwest Ethiopia. It has not been peer reviewed.

## What was measured

The authors found 8,260 huts by eye in satellite pictures in Google Earth, most taken in 2023 and 2024, and marked each as a point.[^1] Huts within 150 metres of each other, three or more, count as a village, which gives 790 villages.[^1]

For each village they took eight measures of size, spread, density and distance to the next village.[^1] Three combined dimensions hold 80.8% of the variation among villages:[^1]

- **Radial spread** (51.4%): large, spread-out villages against small, compact ones.
- **Aggregation** (17.0%): huts close together against huts far apart.
- **Isolation** (12.4%): dense villages near others against sparse villages standing alone.

## What the land explains

Statistical models with vegetation, terrain, visibility, water, roads, towns and neighbouring groups explained 3.1% of radial spread, 27.3% of aggregation and 12.1% of isolation.[^1] Adding each village's position raised these to 9.4%, 36.1% and 46.3%.[^1] The authors read the gain as a sign that something patterned across the region is still unmeasured.[^1]

They also tested a standard model from ecology, the ideal free distribution, which predicts that people settle in the most productive places and that richer land holds more households.[^1] Land around settlements was greener on average. When the whole pattern of settlements was shifted at random across the landscape, the difference was no larger than chance at any of four distances.[^1] Richer land did not hold more households.[^1] The paper reports "little support" for the model.[^1]

## The model

The agent-based model starts with 2,000 households scattered at random over a reconstruction of the Hamar landscape.[^1] At each step every household looks at its own spot and up to nine others within a kilometre.[^1] It moves to the one where the number and spacing of neighbours within 150 metres best match what is observed in real villages under similar local conditions.[^1] A run ends after 30 steps or when households nearly stop moving.[^1]

Four versions were compared.[^1]

- The **minimal** version uses only the rule above. Villages form from the random start.
- Two additions are a bonus for joining a group of five or more, and a variation in that pull across the region.
- The **full** version, with both, comes closest to the observed villages. Removing either addition increases the error.

All versions reproduce radial spread better than isolation.[^1] Radial spread is the dimension the land explained least. The authors' reading is that local conditions shape each household's choice, and the interplay of choices gives a village form that cannot be read from the land directly.[^1]

## Limits the authors state

- The data show one moment. No household was followed through time.[^1]
- The model shows that simple rules are enough to give the pattern. It "does not identify the actual rules used by Hamar households", and other mechanisms could give the same result.[^1]
- The rule each household follows is fitted from the same villages the result is then compared with. The paper says the model did not specify how villages should be organised, only what each household prefers locally.[^1]
- The three dimensions may not hold for other societies.[^1]

## For someone modelling a place

The method carries over to any unplanned settlement: map the dwellings, reduce the layout measures to a few dimensions, test what the land explains, then ask what local rule could produce the rest. Its inputs here were dwelling locations read from satellite pictures and maps of vegetation, terrain, water, roads and towns.[^1]

The paper also shows a case where a good statistical fit to the environment is absent and a behavioural model still reproduces the pattern. For other work on behaviour at scale see [Light Society](/articles/people/guan-light-society-one-billion-agents/), a framework for simulating a billion people, and tools for building such models under [Agents and system dynamics](/engines/agents-and-system-dynamics/).
