---
about:
  depiction: twins/tees-valley-traffic-twin.jpg
  label: Tees Valley Traffic Digital Twin
  description: >-
    A live model of the Tees Valley's roads, run by its combined authority,
    that forecasts traffic up to an hour ahead, spots late-running buses and
    switches signals to pre-approved timing plans.
  tags:
    - traffic
    - buses
    - signals
    - real-time
    - Tees Valley
twin:
  pace: fast
  role: operations
  reach: bioregion
  tier: 1
  place: 'Tees Valley (Teesside, Darlington and Hartlepool), UK'
  scale: region
  operational: operational
  homepage: >-
    https://teesvalley-ca.gov.uk/news/cutting-edge-technology-set-to-slash-wait-times-and-boost-bus-reliability-across-our-region/
open:
  source: closed
  data: unknown
  api: unknown
  participation: unknown
  note: >-
    Runs on Aimsun Live, a commercial product; one of its inputs is the
    public Bus Open Data Service, but the pages read say nothing about the
    twin's own data or outputs being published.
domains:
  - mobility
relations:
  - predicate: built_on
    target: engines/transport-and-crowds/aimsun
  - predicate: answers
    target: questions/after-a-closure
evidence:
  verdict: 'running-closed'
  kind: 'A live traffic simulation, on a commercial product, that forecasts congestion up to an hour ahead and triggers pre-approved signal plans at a set of junctions.'
  runs: 'partly: the authority reports it running in its traffic control centre. There is nothing public to open.'
  method: 'yes: the authority published a 28-page project report on the architecture, modules and evaluation.'
  code: 'no: it runs on Aimsun Live, a proprietary product.'
  data: 'no: one input, the national bus data service, is public. No outputs or evaluation data are published.'
  used: 'yes: about 600 automated signal-plan deployments between July and September 2025, by the account of the authority and the vendor.'
  independent: 'no: the accounts found are the authoritys, the vendors and a member councils.'
  checked: '2026-11-30'
  note: 'The 13.7 per cent reduction in travel time that the entry reports is not a measurement. The vendor calls it the result of "modelled counterfactuals": the twins own estimate of what would have happened otherwise. The vendor says a later phase will use randomised trials.'
provenance:
  origin: agent
  sources:
    - title: 'Cutting-Edge Technology Set To Slash Wait Times And Boost Bus Reliability Across Our Region - Tees Valley'
      url: >-
        https://teesvalley-ca.gov.uk/news/cutting-edge-technology-set-to-slash-wait-times-and-boost-bus-reliability-across-our-region/
    - title: 'Aimsun Live – Aimsun'
      url: 'https://www.aimsun.com/aimsun-live/'
    - title: 'Press release: Tees Valley digital twin (Aimsun)'
      url: 'https://www.aimsun.com/latest/press-release-tees-valley-digital-twin/'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the sources listed'
  status: draft
---
The model runs at the region's Urban Traffic Management and Control centre (UTMC), which Middlesbrough Council oversees.[^1] The centre coordinates the region's signs, cameras and signals.[^1] The twin is built on Aimsun Live, a commercial real-time traffic product.[^1,2] Inputs are live signal data, roadside data and the Bus Open Data Service, which is public.[^1,2]

Aimsun Live forecasts traffic and bus conditions up to 60 minutes ahead and picks out buses at risk of delay.[^2] It then triggers automated, pre-approved signal timing plans along a corridor.[^2] The authority says the twin started on ten key bus routes.[^1] Aimsun reports that in summer 2025 trials, buses returned towards normal speeds within 15 minutes of an intervention, and delays for all traffic fell by nearly 14 per cent.[^2] That figure is not a measurement. Aimsun's later release gives it as 13.7 per cent across about 600 deployments and says it comes from "modelled counterfactuals", the twin's own estimate of what would have happened without the intervention; it says a later phase will use randomised trials.[^3] It calls the twin the first region-wide automated traffic twin in the UK connected directly to on-street signals.[^2]

The authority announced the twin alongside a separate adaptive signal control system, Yutraffic FUSION, and says it has invested more than two million pounds in the two projects together.[^1] On 14 August 2025 it said the twin was fully up and running, and that the UTMC would monitor and evaluate it over the following year.[^1]
