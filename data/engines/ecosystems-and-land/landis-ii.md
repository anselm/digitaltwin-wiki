---
about:
  label: 'LANDIS-II'
  description: >-
    Open forest landscape model that simulates succession, fire, wind, insects
    and harvest over hundreds to millions of hectares for a century or two,
    with trees grouped into age classes. Run from the command line.
  aliases:
    - 'LANDscape DIsturbance and Succession'
  tags:
    - forest
    - landscape
    - succession
    - wildfire
    - harvest
    - forest management
    - carbon
    - climate change
tool:
  tier: 2
  form: 'open-source model with interchangeable extensions, written in C#'
  group: 'Ecosystems and land'
  homepage: 'https://www.landis-ii.org/'
  licence: 'Apache-2.0 (the core; extension licences were not checked)'
  cost: 'free; downloads need membership of its users group'
domains:
  - ecology
  - fire
open:
  source: 'open'
  data: 'unknown'
  api: 'unknown'
  participation: 'open'
  licence: 'Apache-2.0 (core)'
  note: 'The code is under github.com/LANDIS-II-Foundation, one repository for the core and one for each extension. The install page says files are available only to logged-in members of the users group.'
evidence:
  verdict: 'code-only'
  kind: 'A forest landscape model that simulates forward in time. Its code is public; the installer is behind a free membership.'
  runs: 'partly: version 8 installs on Windows from an installer, and there are build steps for Linux. The install page says a user must join the users group and log in to reach the files. It was not installed for this entry.'
  method: 'yes: a conceptual description, a users guide and a page for each extension; the founding paper is from 2007.'
  code: 'yes: the core is at github.com/LANDIS-II-Foundation/Core-Model-v8 under the Apache License 2.0, and extensions have repositories of their own.'
  data: 'unknown: examples are said to come with each extension. None was opened.'
  used: 'partly: its publications list has 271 entries, among them a 2022 study of forest management, climate and wildfire in the Lake Tahoe Basin. The papers were not read.'
  independent: 'partly: studies by many groups are listed, on the projects own list.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: alternative_to
    target: engines/ecosystems-and-land/iland
provenance:
  origin: agent
  sources:
    - title: 'LANDIS-II (home page)'
      url: 'https://www.landis-ii.org/'
    - title: 'LANDIS-II: about us'
      url: 'https://www.landis-ii.org/about-us'
    - title: 'LANDIS-II: install'
      url: 'https://www.landis-ii.org/install'
    - title: 'LANDIS-II Model v8 Conceptual Description (September 2024)'
      url: 'https://drive.google.com/file/d/1Ru6PMeINMgjTAE24fokdG8-_116vwstY/view'
    - title: 'LANDIS-II Model Introduction (slides, 2021)'
      url: 'https://drive.google.com/file/d/15goI0A0O1bwI7jijVEEvxvua4XtlHFMa/view'
    - title: 'NECN Succession extension'
      url: 'https://landis-ii-foundation.github.io/Extension-NECN-Succession/'
    - title: 'Social-Climate Fire extension'
      url: 'https://landis-ii-foundation.github.io/Extension-Social-Climate-Fire/'
    - title: 'Biomass Harvest extension'
      url: 'https://landis-ii-foundation.github.io/Extension-Biomass-Harvest/'
    - title: 'LANDIS-II-Foundation/Core-Model-v8: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/LANDIS-II-Foundation/Core-Model-v8/HEAD/LICENSE'
    - title: 'LANDIS-II publications list'
      url: 'https://docs.google.com/spreadsheets/d/12catXWUNhUh-3VdjBAHMV1POjCKFgEHTe6I9ZK4NF0c'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; the licence file, the latest tag and two or three quotations were rechecked against the live pages. The core repository''s name was guessed and then confirmed to exist; the site does not link it. Some statements come from slides dated 2021. The papers were not read. Nothing was installed or run. The tier is Claude''s first reading.'
  status: draft
---
LANDIS-II simulates how a forested landscape changes over a century or two as trees grow, seed, age and die, and as fire, wind, insects and people disturb it.[^1] The name stands for Landscape Disturbance and Succession; the second generation was released in 2005.[^5] It is run as a non-profit foundation registered in Oregon, whose board includes researchers at the University of Oregon, the Cary Institute and the USDA Forest Service.[^2]

## What it simulates

The landscape is a grid of equal cells.[^4] The model does not follow trees: in each cell the stems of each species are grouped into age classes.[^4] Its own introduction puts the reason plainly: "At broad scales, we cannot represent individuals."[^5] Typical studies cover 10,000 to 10 million hectares for 50 to 200 years.[^5]

The core does little by itself. A user assembles a model from extensions, each with its own time step in years:[^4]

- **Succession**, in several forms. The NECN extension accounts for carbon and nitrogen across the ecosystem and estimates evaporation and soil water, and since its version 7 can apply drought mortality from a table of statistical relationships.[^6]
- **Fire.** The Social-Climate Fire extension represents fire suppression, accidental ignitions and prescribed fire.[^7]
- **Wind**, including hurricanes.
- **Harvest**, with thinning, prescribed fire and planting after harvest.[^8]
- **Insects and disease.** Extensions are listed; their pages did not open for this entry.

## What it needs

A map of ecoregions, a map and table of the starting forest by species and age class, life-history parameters for each species (longevity, age of maturity, seed dispersal distances, resprouting), and a parameter file for each extension in use.[^4]

## Running it

It is written in C# and runs from the command line; its 2021 slides say "There is NO graphical user interface."[^5] Version 8 has an installer for Windows and build steps for Linux.[^3] The install page states that a user must join the LANDIS-II users group and be logged in to reach any files.[^3] The core's code is public under the Apache License 2.0.[^9]

## Limits its makers state

There is no variation smaller than a cell.[^5] The model is highly stochastic, so runs have to be repeated.[^5] The release note for version 8 says user guides "often receive the least attention during updates", and several extensions were still listed as coming soon for that version.

Its publications list, of 271 entries, includes a 2022 study weighing forest management against climate change and wildfire in the Lake Tahoe Basin.[^10] [iLand](/engines/ecosystems-and-land/iland/) covers smaller landscapes with every tree represented.
