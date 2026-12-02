---
about:
  label: Solar geoengineering to offset short-lived greenhouse gases
  description: >-
    A 2026 paper by Andreoni and Keith costs the use of stratospheric aerosol
    to mask the warming of methane, which fades in decades, and compares it
    with carbon dioxide, which needs masking for centuries.
  tags:
    - geoengineering
    - solar radiation modification
    - stratospheric aerosol injection
    - methane
    - cost
    - uncertainty
    - paper
article:
  tier: 2
  url: 'https://doi.org/10.1038/s41558-026-02822-7'
  published: '2026-11-30'
  publisher: Nature Climate Change (Springer Nature)
  authors:
    - Pietro Andreoni
    - David W. Keith
domains:
  - climate
open:
  source: open
  data: open
  api: unknown
  participation: unknown
  licence: CC BY 4.0 (the article); no licence file was found in the code repository
  note: The paper says its code and results are on GitHub and Zenodo, and that solving the climate model needs a commercial GAMS licence with the CONOPT3 solver and a supercomputer for the full set of runs. The scripts that draw the figures need no commercial licence.
evidence:
  verdict: 'code-only'
  kind: 'A cost calculation built on a simple climate model, run many times with uncertain inputs. It is an analysis, not a model of a place.'
  runs: 'partly: the code is public. By the paper''s own statement, reproducing the runs needs a commercial solver licence and a supercomputer.'
  method: 'yes: the methods section gives the equations and the experiments.'
  code: 'yes: github.com/PietroAndreoni/G-FAIR exists, with a README describing the pipeline. No licence file was found at the usual name.'
  data: 'yes: the paper says its input data are from earlier publications and that results for every simulation are in the repository as a table. That file was not opened.'
  used: 'no: it is a research result.'
  independent: 'yes: the paper was peer reviewed. One of its two authors gives the Climate Systems Engineering Initiative at the University of Chicago as an affiliation.'
  checked: '2026-12-02'
relations:
  - predicate: answers
    target: questions/cooling-the-planet
  - predicate: built_on
    target: engines/weather-and-climate/fair-climate-model
provenance:
  origin: agent
  sources:
    - title: 'Solar geoengineering to offset short-lived greenhouse gases. Andreoni and Keith, Nature Climate Change, published online 30 November 2026'
      url: 'https://www.nature.com/articles/s41558-026-02822-7'
    - title: 'PietroAndreoni/G-FAIR: README (GitHub)'
      url: 'https://raw.githubusercontent.com/PietroAndreoni/G-FAIR/HEAD/README.md'
  created: '2026-12-02'
  reviewed: '2026-12-02'
  reviewed_by: 'Claude, from the article: the abstract, the main text, the methods in part, and the availability, funding and competing-interest statements. The supplementary information, the extended data figures and the result files were not read, and nothing was run. Anselm sent the paper.'
  status: draft
---
Reflecting sunlight with aerosol in the stratosphere cools the planet for about as long as the aerosol stays up, which is roughly two years.[^1] Greenhouse gases last far longer, so masking their warming means renewing the aerosol for as long as the gas persists. For carbon dioxide that is centuries to millennia. For methane, which decays in decades, it is not.[^1] This paper works out what that difference does to the cost, and to how uncertain the cost is.

It is a short paper in Nature Climate Change, open access, by Pietro Andreoni of the Politecnico di Milano and David Keith of the University of Chicago.[^1]

## What was calculated

For one extra tonne of a gas emitted today, the authors compute the extra aerosol needed, year by year, to cancel all the warming it would cause.[^1] They then add up four kinds of cost over time and discount them to the present:[^1]

- the direct cost of putting the aerosol up;
- deaths from the air pollution the aerosol adds, and for methane the deaths from the ground-level ozone that methane itself produces, each given a money value;
- the harm that remains because a climate cooled by aerosol is not the same as one cooled by having less gas;
- the harm done if the masking is abandoned part way.

The climate response comes from [FaIR](/engines/weather-and-climate/fair-climate-model/), a simple climate model, in a version limited to carbon dioxide, methane and nitrous oxide.[^1] Nineteen inputs are treated as uncertain and drawn at random over many runs.[^1]

## What it found

- **The median cost** of masking is about 10 US dollars per tonne of carbon dioxide and about 2,000 dollars per tonne of methane.[^1]
- **The spread is the finding.** For methane the extreme cases cost about ten times the median. For carbon dioxide they cost more than a hundred times the median.[^1]
- **What drives the spread for carbon dioxide** is, in order: the discount rate, the yearly chance that the masking is abandoned, how sensitive the economy is to climate change, and how well aerosol cancels the effects of the gas.[^1] Methane's cost depends far less on each. The yearly chance of abandonment has to exceed one per cent to matter for methane, against a tenth of one per cent for carbon dioxide.[^1]
- **Against cutting methane at source.** The median cost of masking is 1,600 dollars per tonne of methane in 2025 and 2,400 in 2050, which the authors report as cheaper than abating 70 and 60 per cent of methane emissions respectively.[^1]
- **Most of that cost is not the aerosol.** It is the deaths, given a money value, from the methane that was left unabated.[^1]

The authors conclude that aerosol "is therefore a better offset for methane" than for carbon dioxide, and that methane should still be cut where that is cheap or pays for itself.[^1]

## What it leaves out, by its own account

- **Physical simplifications**: feedbacks through ozone near the ground, the effect of aerosol on how long methane lasts, and the chemical effects of carbon dioxide such as ocean acidification.[^1]
- **Risks that are hard to put a price on.** The analysis is of one extra tonne at the margin of a programme assumed to exist already. It is, in the authors' word, "agnostic" about moral hazard, about the costs of monitoring and governance, and about the wider dynamics.[^1]
- **Termination.** What is modelled is abandoning the extra masking for one tonne. The authors state that this "is not intended to describe the consequences" of a sudden end to a whole programme.[^1]
- **The abatement curve** it is compared with is itself uncertain and may understate cheap ways to cut methane, particularly from oil and gas.[^1]

The paper calls the wider concerns about using aerosol to offset carbon dioxide "widespread and well-founded".[^1]

## Reading it as a model

Three things carry over to models of any place. A result was reported as a distribution with its tails, and the tails turned out to be the point. The inputs that moved the answer were ranked, and the leading ones for carbon dioxide were choices about values and trust, the discount rate and whether a policy holds, and not physics. And the comparison of masking with abatement was made on money values for deaths, so the conclusion depends on that valuation.

The code is public, with a README describing each stage.[^2] The paper states that solving the model needs a commercial licence and that the full set of runs needs a supercomputer, so a reader can inspect the method more easily than repeat it.[^1] The wiki's [Geoengineering](/terms/geoengineering/) page covers how aerosol injection is simulated in full Earth system models, which this paper does not use.
