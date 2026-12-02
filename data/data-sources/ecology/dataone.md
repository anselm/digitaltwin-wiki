---
about:
  label: DataONE
  description: >-
    A federation of environmental data repositories with one open search over
    all of them: about 1.26 million dataset records from some seventy member
    repositories on the day checked. The data stay with the members.
  aliases:
    - Data Observation Network for Earth
  tags:
    - data catalogue
    - environmental data
    - ecology
    - repositories
    - metadata
    - search
    - open data
datasource:
  coverage: worldwide; Earth and environmental science, strongest in ecology, oceans and long-term field research
  resolution: varies by dataset
  cadence: continuous; members add records as they publish
  access: 'web search at search.dataone.org; an open search interface at cn.dataone.org that needs no account; an R package'
  format: metadata records linking to data files in whatever form the member repository holds
  homepage: 'https://www.dataone.org/'
domains:
  - ecology
  - water
  - climate
open:
  source: open
  data: partly
  api: 'yes'
  participation: open
  licence: 'set by each dataset and member repository; no single licence'
  note: The search and the metadata are open. Each dataset carries its own terms, and some are restricted. Joining as a member repository is described as free and open to any kind of organisation.
evidence:
  verdict: 'inspectable'
  kind: 'A catalogue across repositories. It finds data and points to it; it does not model anything.'
  runs: 'yes: the open search interface answered without an account on 2 December 2026 and reported 1,257,295 current public dataset records.'
  method: 'partly: the site describes the federation. Technical documentation of the interface was not read.'
  code: 'yes: an R client is at github.com/DataONEorg/rdataone under the Apache License 2.0, and the repository software Metacat is at github.com/NCEAS/metacat.'
  data: 'partly: records are open to search. Terms differ dataset by dataset, and none was downloaded for this entry.'
  used: 'unknown: no named use was looked for.'
  independent: 'no: the sources are DataONE''s own site and interface.'
  checked: '2026-12-02'
provenance:
  origin: agent
  sources:
    - title: 'About DataONE'
      url: 'https://www.dataone.org/about/'
    - title: 'Member repositories (DataONE)'
      url: 'https://www.dataone.org/network/'
    - title: 'DataONE coordinating node: list of nodes (open interface)'
      url: 'https://cn.dataone.org/cn/v2/node'
    - title: 'DataONE coordinating node: search for current public metadata records, counted by member (open interface)'
      url: 'https://cn.dataone.org/cn/v2/query/solr/?q=formatType:METADATA+AND+-obsoletedBy:*+AND+isPublic:true&rows=0&wt=json&facet=true&facet.field=datasource&facet.limit=8'
    - title: 'DataONEorg/rdataone: DESCRIPTION (GitHub)'
      url: 'https://raw.githubusercontent.com/DataONEorg/rdataone/HEAD/DESCRIPTION'
    - title: 'DataONE (home page)'
      url: 'https://www.dataone.org/'
  created: '2026-12-02'
  reviewed: '2026-12-02'
  reviewed_by: 'Claude, from the six pages and interface responses listed. The counts are from live queries on 2 December 2026 and will change. No dataset was opened or downloaded, and the interface''s technical documentation and the paid services'' terms were not read. Anselm sent the site, calling it a data warehouse; the entry describes it as a federation, which is how its own pages describe it.'
  status: draft
---
DataONE, the Data Observation Network for Earth, is a single place to search environmental data held in many separate repositories.[^1] It calls itself "a community driven program providing access to data across multiple member repositories".[^1] It is run from the National Center for Ecological Analysis and Synthesis at the University of California, Santa Barbara, where its administration moved from 2019, and it has operated without its original National Science Foundation funding since a transition planned in 2020.[^1]

## What it is, and is not

It is a federation and a catalogue. Member repositories keep their own data and expose descriptions of it; DataONE copies and indexes those descriptions so that one search covers all of them, and its replication sites keep copies of the catalogue.[^2] It is not one warehouse holding the data in one form. What a search returns is a record describing a dataset and pointing to where the files are.

On 2 December 2026 its open list of nodes showed 83 member nodes, 72 of them up, alongside the coordinating nodes.[^3] A count of current public dataset records returned 1,257,295.[^4]

## Whose data it is

The records are unevenly spread. The same query, counted by member, gave:[^4]

| Member repository | Records |
| --- | ---: |
| PANGAEA | 720,948 |
| Harvard Dataverse | 114,566 |
| Dryad | 69,619 |
| US Long Term Ecological Research Network | 53,519 |
| The Digital Archaeological Record | 34,803 |
| NOAA's National Centers for Environmental Information | 33,769 |
| UC3 Merritt, of the University of California | 31,603 |
| USGS Science Data Catalog | 22,737 |

So more than half of what DataONE lists comes from one member, PANGAEA. Other members named in its node list include the Oak Ridge data centre that distributes [GEDI](/data-sources/ecology/gedi/) biomass products, the USA National Phenology Network and the Cornell Lab of Ornithology's [eBird](/data-sources/ecology/ebird/).[^3] The site says ten projects and organisations joined in 2025, which it calls the largest period of growth in the network's history, and that the Smithsonian's research data repository joined in 2024.[^1]

## Getting data out

- **In a browser**, at search.dataone.org, with a search box on the home page.[^6]
- **By program.** The search interface is open and needs no account; the query that produced the counts above is in this entry's sources and can be run by anyone.[^4]
- **From R**, with the `dataone` package, which gives "read and write access to data and metadata" and is licensed under Apache 2.0.[^5]

Each dataset's terms are its own. A record found here may be public domain, under a Creative Commons licence, or restricted, depending on the member and the depositor.

## What costs money

The search is free, and becoming a member repository is described as free and open to all types of organisation.[^2] DataONE also sells two services: DataONE Plus, with branded portals, custom search and metrics, and a hosted repository for a group or institution.[^6] Their prices and terms were not read.

## For a model of a place

This section is the wiki's reading. DataONE is a place to look for the field data a model is checked against, such as long-term ecological plots and species surveys, since members like the US Long Term Ecological Research Network deposit there. Coverage follows who has joined, and the count above shows how far a few members dominate. A search that finds nothing here says little about whether the data exist.
