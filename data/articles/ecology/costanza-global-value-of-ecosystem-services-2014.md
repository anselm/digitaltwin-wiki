---
about:
  label: Changes in the global value of ecosystem services
  description: >-
    A 2014 estimate that the world's ecosystems provided services worth 125
    trillion dollars a year in 2011, and that land-use change since 1997 had
    cost 4.3 to 20.2 trillion dollars a year of them.
  tags:
    - ecosystem services
    - natural capital
    - valuation
    - land use change
    - paper
article:
  tier: 2
  url: 'https://doi.org/10.1016/j.gloenvcha.2014.04.002'
  published: '2014-05-01'
  publisher: 'Global Environmental Change, volume 26, pages 152 to 158'
  authors:
    - Robert Costanza
    - Rudolf de Groot
    - Paul Sutton
    - Sander van der Ploeg
    - Sharolyn J. Anderson
    - Ida Kubiszewski
    - Stephen Farber
    - R. Kerry Turner
domains:
  - ecology
relations:
  - predicate: about
    target: questions/land-use-change
provenance:
  origin: agent
  sources:
    - title: 'Costanza and others (2014), Changes in the global value of ecosystem services. Record and abstract at UCL Discovery, with an open copy of the accepted manuscript'
      url: 'https://discovery.ucl.ac.uk/id/eprint/10189453/'
    - title: 'The paper at the publisher'
      url: 'https://doi.org/10.1016/j.gloenvcha.2014.04.002'
  created: '2026-12-08'
  reviewed: '2026-12-08'
  reviewed_by: 'Claude, from the abstract only. The open copy of the manuscript would not download on the day, so the body, the unit values and the critiques the paper answers were not read. Anselm sent a 2014 World Agroforestry blog post, "Estimating the value of depleting the Earth''s natural capital", which refused the fetch; I guessed from its date and title that it reports this paper.'
  status: draft
---
This paper updates a 1997 estimate of what the world's ecosystems are worth to people each year, and adds an estimate of what was lost between 1997 and 2011 as land changed use.[^1] Its figure for 2011, 125 trillion dollars a year, is the one [Earth Economics](/organizations/earth-economics/) gives on its home page without a source.

## The figures

All figures are in 2007 US dollars.[^1]

- The 1997 paper put the global value of ecosystem services at 33 trillion dollars a year in 1995 dollars, which is 46 trillion in 2007 dollars.[^1]
- For 2011, with updated values per hectare and updated areas of each biome, the estimate is 125 trillion dollars a year.[^1]
- With the updated values per hectare and the 1997 areas, it is 145 trillion.[^1]
- The loss from land-use change between 1997 and 2011 is put at 4.3 to 20.2 trillion dollars a year, "depending on which unit values are used".[^1]

## How it was made

The method is the same as in 1997: a value per hectare for each service in each biome, taken from published studies, multiplied by the area of the biome.[^1] The abstract's own figures show where the rise comes from. Newer values per hectare alone take the total from 46 to 145 trillion, and the change in biome areas brings it down to 125. The rise is a change in the studies, and the fall is the change in the world.

The abstract's range for the loss, nearly five to one, shows how much the answer depends on which values are used.

## What the authors say it is for

The abstract is plain about the limits. Global totals in money "are useful to highlight the magnitude of eco-services, but have no specific decision-making context".[^1] The authors add that "the underlying data and models can be applied at multiple scales to assess changes resulting from various scenarios and policies".[^1]

They also say that valuing a service "is not the same as commodification or privatization", and that many services are public goods that markets manage poorly.[^1]

## For someone modelling a place

The global total will not help with a local decision. The method will: values per hectare by land type, applied to a map of land cover before and after a change. The [Ecosystem Services Valuation Database](/data-sources/ecology/esvd/) holds values of this kind. [InVEST](/engines/ecosystems-and-land/invest/) models the services themselves. Earth Economics does such valuations for clients.
