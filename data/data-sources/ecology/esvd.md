---
about:
  label: Ecosystem Services Valuation Database (ESVD)
  description: >-
    A database of published money values for what ecosystems provide: 12,905
    value records, most converted to dollars per hectare per year. Free with
    an account for non-commercial use.
  aliases:
    - ESVD
  tags:
    - ecosystem services
    - natural capital
    - valuation
    - benefit transfer
    - database
datasource:
  coverage: worldwide; all biomes and ecosystem services, as far as published studies cover them
  resolution: one record per value in a study, with a point location for the study site
  cadence: 'updated in releases; the version on the day checked was SEP2026V1.0'
  access: 'web search, map and download at esvd.net after free registration'
  format: table of value records; standardised values are in international dollars per hectare per year at 2020 prices
  homepage: 'https://www.esvd.info/'
domains:
  - ecology
relations:
  - predicate: answers
    target: questions/land-use-change
  - predicate: alternative_to
    target: organizations/earth-economics
open:
  source: unknown
  data: partly
  api: unknown
  participation: open
  licence: 'CC BY-NC 4.0 is stated on the site; the terms of use add restrictions'
  note: Free with an account for non-commercial, research and educational use. Commercial users must report their use and become a partner. The terms forbid redistributing or modifying the data without written consent, which sits oddly with the Creative Commons licence stated on the same page. Anyone can suggest a study.
evidence:
  verdict: 'undetermined'
  kind: 'A database of values taken from published studies. It models nothing.'
  runs: 'partly: the database site loaded on 8 December 2026 and described its search, map and download. No account was made, so no search was run.'
  method: 'partly: the site says how values are standardised and that each record shows whether an outside reviewer has checked it. The methods documents were not read.'
  code: 'unknown: the site says "The ESVD is Open Source" and links to no repository. None was found.'
  data: 'partly: free after registration for non-commercial use. Nothing was downloaded for this entry.'
  used: 'partly: the site quotes the UK environment department and the International Foundation for Valuing Impacts as users. Neither was checked at its own source.'
  independent: 'no: the sources are the database''s own two sites.'
  checked: '2026-12-08'
provenance:
  origin: agent
  sources:
    - title: 'ESVD, information site, home page'
      url: 'https://www.esvd.info/'
    - title: 'ESVD, database site with terms of use'
      url: 'https://www.esvd.net/'
  created: '2026-12-08'
  reviewed: '2026-12-08'
  reviewed_by: 'Claude, from the two home pages listed. No account was made and no data was downloaded. Found while checking Earth Economics, which Anselm sent.'
  status: draft
---
The Ecosystem Services Valuation Database collects money values for ecosystem services from published studies and reports, and converts them to common units where it can.[^1,2] A planner can look up what studies have found a hectare of mangrove, wetland or forest to be worth each year, and for which services. It is kept by the Foundation for Sustainable Development in Wageningen, in the Netherlands, with Brander Environmental Economics.[^1,2]

## What is in it

On the day checked the database held 12,905 value records.[^1,2] The two sites count the studies behind them differently: the database site says "over 1100 studies" and the information site shows 1,541.[^1,2]

Each record carries the ecosystem type, the service, the valuation method, who benefits, the location and the source.[^2] Where the study gives enough information, the value is converted to international dollars per hectare per year at 2020 prices.[^2] The information site puts the share of standardised values at 68%, and the share checked by an outside reviewer at 49%.[^1] Each record shows whether it has been reviewed.[^2]

Results can be shown as a table or on a map, summarised and downloaded.[^2]

## Using it

The usual use is benefit transfer: taking a value measured in one place and applying it to a similar place that has no study of its own. The site's own cautions apply. A study site may hold several ecosystem types, a value may cover a bundle of services that cannot be split, and half the records have not been reviewed.[^1,2]

Values per hectare do not say how a service changes when the land changes. For that a model is needed, such as [InVEST](/engines/ecosystems-and-land/invest/).

## Terms

An account is free.[^2] The terms allow non-commercial, research and educational use and ask that reports using the data be made public and cite the database.[^2] Commercial users must report their use and become a partner.[^2] The site states a CC BY-NC 4.0 licence, and its terms also forbid distributing or modifying the data without written consent.[^2] The two do not agree, and a reader who means to republish values should ask.

The database site says "The ESVD is Open Source".[^2] We found no source repository.
