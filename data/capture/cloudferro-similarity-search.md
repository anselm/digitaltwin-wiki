---
about:
  label: CloudFerro Similarity Search
  description: >-
    A live demo from the cloud company CloudFerro: describe a landscape in a
    few words, or point at one, and it returns look-alike places from about 40
    million Sentinel-2 patches of mid-2025. The model behind it is not named.
  tags:
    - satellite
    - similarity search
    - embeddings
    - Sentinel-2
    - text search
    - demo
tool:
  form: hosted demonstration
  group: Mapping change from imagery
  homepage: 'https://research.cloudferro.com/similarity-search-demo/'
  cost: free to try; no account needed
domains:
  - places
open:
  source: closed
  data: unknown
  api: unknown
  participation: unknown
  note: The demo page names no model, publishes no code and states no terms. CloudFerro's research page gives a sales address as its contact.
evidence:
  verdict: 'running-closed'
  kind: 'A search over one season of satellite imagery. It finds places that look like a description or an example; it does not simulate.'
  runs: 'yes: on 3 December 2026 the example search "Solar panels in desert" returned 20 results in 2.8 seconds, 16 in Asia and 4 in South America, with no account.'
  method: 'no: the demo says what it searches and how to phrase a query. It does not say which model produces the embeddings or how matches are scored.'
  code: 'no: none is linked.'
  data: 'unknown: the imagery is described as a global Sentinel-2 mosaic of July to September 2025. Whether the embeddings can be obtained is not stated.'
  used: 'no: it is a demonstration.'
  independent: 'no: the sources are the company''s own pages.'
  checked: '2026-12-03'
relations:
  - predicate: alternative_to
    target: capture/earth-genome-earth-index
provenance:
  origin: agent
  sources:
    - title: 'Similarity Search (CloudFerro research demo)'
      url: 'https://research.cloudferro.com/similarity-search-demo/'
    - title: 'CloudFerro Research'
      url: 'https://research.cloudferro.com/'
  created: '2026-12-03'
  reviewed: '2026-12-03'
  reviewed_by: 'Claude, from the two pages listed, read in a headless browser. One example search was run and its count, timing and continents recorded; the result images were not inspected, so whether the matches are good was not judged. Anselm sent the demo.'
  status: draft
---
This is a working demonstration of searching the Earth by appearance.[^1] A user types a short description, such as "airports" or "flooded fields", or clicks a patch on a globe, and gets back the places that look most like it.[^1] It is made by the research group of CloudFerro, a European cloud company whose research page says its infrastructure hosts the full Sentinel archive of the Copernicus Data Space Ecosystem.[^2]

## What it searches

About 40 million patches from one global Sentinel-2 mosaic, covering July to September 2025.[^1] A search covers the whole Earth unless an area is set with a separate control. Place names typed into the description are ignored: the page's own example is that "lakes in Poland" returns lakes from anywhere.[^1]

On the day this entry was written, the example "Solar panels in desert" returned 20 results in 2.8 seconds, 16 of them in Asia and 4 in South America.[^1] The result images were not examined for this entry.

## What it does not say

The page does not name the model that turns imagery and text into comparable embeddings, and links no code, paper or dataset.[^1] The company's research page describes the general approach as vision-language encoders paired with vector databases.[^2] Its stated limits are that there is one mosaic, "so no change over time", and that "rare or abstract ideas can return weak matches".[^1]

## Where it fits

It shows what the embeddings described elsewhere on this wiki make possible at global scale: finding every place of a kind without training a classifier. [Earth Index](/capture/earth-genome-earth-index/) does the same job from labelled examples and is aimed at detecting land change. For doing this with open parts, the wiki's [comparison of Earth embeddings](/articles/places/earth-embeddings-compared/) covers the models, and [Major TOM](/data-sources/places/major-tom/) publishes embeddings from several of them on a common grid.

The same research page lists three other demos: one that compares how different models see the same place, a text search over European scenes, and one for detecting change.[^2] They were not opened.
