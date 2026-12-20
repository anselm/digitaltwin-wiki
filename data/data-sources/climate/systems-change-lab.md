---
about:
  label: Systems Change Lab
  description: >-
    A public dashboard from WRI and the Bezos Earth Fund that tracks more
    than 70 worldwide shifts, such as phasing out coal, against targets for
    2030 and 2050, and rates each as on or off track.
  aliases:
    - SCL
  tags:
    - indicators
    - targets
    - progress tracking
    - climate
    - biodiversity
    - dashboard
datasource:
  coverage: 'worldwide totals; systems listed include power, industry, transport, cities, buildings, carbon removal, forests and economics'
  resolution: 'one global series per indicator; the site was not checked for country figures'
  cadence: 'yearly, by the methodology''s account'
  access: 'charts on the site; a download page that asks for a name, email, country and intended use'
  format: 'indicator series with a target and a rating'
  homepage: 'https://systemschangelab.org/'
domains:
  - climate
  - energy
  - ecology
relations:
  - predicate: alternative_to
    target: articles/climate/global-carbon-budget-2026
open:
  source: unknown
  data: partly
  api: unknown
  participation: closed
  licence: 'CC BY 4.0 for the Lab''s own data, maps and charts; each outside dataset keeps its source''s licence'
  note: The licensing page says the Lab's code is on GitHub under the MIT licence. The page gave no link that could be followed, and two guessed repository names did not answer, so the code was not found. Data from the International Energy Agency is shown on the site and cannot be downloaded from it.
evidence:
  verdict: 'undetermined'
  kind: 'A tracker of measured indicators against targets. It simulates nothing.'
  runs: 'yes: the site and its dashboard pages loaded on 20 December 2026.'
  method: 'yes: a technical note sets out how systems, shifts, targets and indicators are chosen and how progress is rated. Its summary was read; the note was not.'
  code: 'unknown: said to be public; not found.'
  data: 'partly: a download page exists behind a short form. Nothing was downloaded.'
  used: 'unknown: not looked into.'
  independent: 'unknown: no outside review of its ratings was looked for.'
  checked: '2026-12-20'
provenance:
  origin: agent
  sources:
    - title: 'Systems Change Lab, About'
      url: 'https://systemschangelab.org/about'
    - title: 'Systems Change Lab, Methodology'
      url: 'https://systemschangelab.org/methodology'
    - title: 'Systems Change Lab, Permissions and licensing'
      url: 'https://systemschangelab.org/licensing'
    - title: 'Systems Change Lab, Download and explore data'
      url: 'https://systemschangelab.org/download'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude, from the four pages listed. No indicator page was opened and no data was downloaded. Anselm sent the link.'
  status: draft
---
Systems Change Lab answers a question a model cannot: how far along is the world, measured, on each of the changes that climate and nature targets require? It "tracks global progress for more than 70 transformational shifts", comparing where each stands with targets for 2030 and 2050.[^1] The World Resources Institute and the Bezos Earth Fund run it, with partners that include Climate Action Tracker, the ClimateWorks Foundation and the University of Tokyo's Center for Global Commons.[^1]

## How it is organised

The world is split into systems such as power, industry, transport, cities, buildings and forests. Each system has a few shifts, for example "Phase out coal and unabated fossil gas electricity generation". Each shift has indicators with data behind them.[^1]

Each indicator gets one of six ratings: on track; off track; well off track; right direction, no target; headed in the wrong direction; or insufficient data.[^2] The methodology says parts of it are drawn from the State of Climate Action reports.[^2] The site has a page on data gaps, which is a useful thing for a tracker to publish.

## Using it

- The Lab's own data, maps and charts are under CC BY 4.0, free to reuse with credit.[^3] Datasets from other bodies keep their own terms, and the site tells readers to check each at its source.[^3]
- The download page asks for a name, email address, country and intended use.[^4] Whether the form can be skipped was not tested.
- The figures are world totals as far as was seen. Someone modelling a city or watershed will find targets and framing here, and will need local data from elsewhere.

## What it is not

It is a scoreboard of measured indicators. It does not simulate what happens if a shift speeds up, and it does not model how one shift affects another. For the carbon numbers themselves, see the [Global Carbon Budget](/articles/climate/global-carbon-budget-2026/).
