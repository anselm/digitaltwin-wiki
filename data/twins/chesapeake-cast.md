---
about:
  label: Chesapeake Assessment Scenario Tool (CAST)
  description: >-
    The Chesapeake Bay Program's web-based watershed model; a planner picks
    an area and management practices and it estimates the resulting
    nitrogen, phosphorus and sediment loads and their cost.
  tags:
    - watershed
    - water quality
    - nutrient loads
    - scenario planning
    - United States
twin:
  pace: slow
  role: both
  reach: bioregion
  tier: 1
  place: 'Chesapeake Bay watershed, United States'
  scale: region
  operational: operational
  homepage: 'https://cast.chesapeakebay.net/'
open:
  source: unknown
  data: open
  api: unknown
  participation: partly
  note: >-
    Source data tables, public reports, maps and model documentation are on
    the site; building and sharing scenarios needs a login, which is granted
    to everyone who asks; model changes come from the Bay Program
    partnership, the states and the EPA.
domains: [water, ecology]
evidence:
  verdict: 'inspectable'
  kind: 'A hosted calculator that estimates average pollutant loads and costs for a chosen area and set of practices. It gives a time-averaged answer and does not step forward through time.'
  runs: 'partly: the site, its data downloads and public reports open without a login. Building a scenario needs an account, which the makers say is granted to all who ask; this was not tried.'
  method: 'yes: chapter-by-chapter model documentation, calibration plots and an independent scientific review are published. The index was read, the chapters were not.'
  code: 'no: no repository was found for the tool or the watershed model behind it. A third-party add-on that reads its data exists (github.com/dkauf42/bayota).'
  data: 'yes: the source data tables download as a workbook. No licence is stated.'
  used: 'yes: the US Environmental Protection Agencys 2024 evaluation of Marylands progress against its Bay clean-up targets says it "uses the Chesapeake Assessment Scenario Tool (CAST) 2019".'
  independent: 'yes: the EPA evaluation is by a regulator, though one that is a partner in the programme.'
  checked: '2026-11-30'
provenance:
  origin: agent
  sources:
    - title: CAST - Home Page
      url: 'https://cast.chesapeakebay.net/'
    - title: CAST - About CAST
      url: 'https://cast.chesapeakebay.net/About'
    - title: CAST - Model Documentation
      url: 'https://cast.chesapeakebay.net/Documentation/ModelDocumentation'
    - title: 'Overview of Total Maximum Daily Loads (TMDLs) - US EPA'
      url: 'https://www.epa.gov/tmdl/overview-total-maximum-daily-loads-tmdls'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the sources listed'
  status: draft
---
The Bay Program's suite of models divides the 64,000-square-mile watershed into thousands of segments.[^2] The models replicate the Bay's conditions and predict how it responds to pollutant loads, land-use change and changing environmental conditions.[^2] CAST is the time-averaged form of the Phase 6 Watershed Model.[^3]

A user chooses a geographic area such as a county and adds best management practices, the measures that reduce pollution running off the land.[^2] Practices cover developed land, septic systems, natural land, agriculture, animals and manure transport. Costs can be set or left at defaults.[^2] The tool returns nitrogen, phosphorus and sediment loads at the edge of stream and delivered to the tidal Bay, with costs, on screen and in downloadable tables.[^2]

CAST serves the Chesapeake Bay Total Maximum Daily Load (TMDL), which the US Environmental Protection Agency issued in 2010 for six states and the District of Columbia.[^2] A TMDL is a pollution budget: the most of a pollutant a water body can take and still meet water-quality standards.[^4] States and counties use CAST to write their Watershed Implementation Plans and two-year milestones and to compare scenarios with their allocations.[^2] They also use it to find where practices cut the most load for the least money.[^2] An Ecosystem Benefits Browser shows the co-benefits of those practices.[^1]

The site offers source data tables on load sources, agencies, practices, animals, geographic references and delivery factors.[^1] It also has practice costs, shapefiles, monitoring maps and public reports, along with the Phase 6 model documentation, calibration plots and scientific review.[^1,3] Any user may see the data behind the TMDL and each state's latest progress scenario.[^2] Creating scenarios requires a login, granted to all who request one.[^2]

The first version was built in 2011 by Jessica R. Rigelman of J7 LLC and Olivia H. Devereux of Devereux Consulting, with EPA funding.[^2] Phase 6 version 8.5.1 is the model of record.[^1,3] CAST-23 is planned as the last Phase 6 update, and a Phase 7 suite of models is in development.[^3]
