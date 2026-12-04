---
about:
  label: Rapid swings between dry and wet soil are costing plant growth
  description: >-
    A 2026 paper in Nature Climate Change finds that fast reversals of soil
    moisture cut the world's plant growth by about 240 million tonnes of
    carbon a year from 2001 to 2021, and projects more swings to come.
  tags:
    - observation
    - soil moisture
    - drought
    - extreme weather
    - productivity
    - carbon
    - crops
    - paper
article:
  tier: 2
  url: 'https://doi.org/10.1038/s41558-026-02819-2'
  published: '2026-12-04'
  publisher: Nature Climate Change (Springer Nature)
  authors:
    - Yuheng Yang
    - Ruiying Zhao
domains:
  - ecology
  - water
  - climate
  - food
evidence:
  verdict: 'inspectable'
  kind: 'A study of measured and modelled records, with projections. It reports a finding; it is not a model of a place.'
  runs: 'partly: the paper states that its code and supporting data are on Zenodo. The archive was not opened, and the analysis was done in MATLAB, which is commercial software.'
  method: 'unknown: the article is behind a paywall. Only the abstract and the data and code statements were read.'
  code: 'partly: said to be on Zenodo at doi:10.5281/zenodo.24448228. Not opened.'
  data: 'yes: the paper lists its inputs, all from public archives, some needing registration.'
  used: 'no: it is a research result.'
  independent: 'yes: the paper was peer reviewed.'
  checked: '2026-12-04'
relations:
  - predicate: answers
    target: questions/forests
  - predicate: needs
    target: data-sources/climate/era5
provenance:
  origin: agent
  sources:
    - title: 'Rapid soil moisture swings emerge as a constraint on terrestrial ecosystem productivity. Yang and Zhao, Nature Climate Change, published online 4 December 2026: abstract, data availability and code availability, as shown on the article page'
      url: 'https://www.nature.com/articles/s41558-026-02819-2'
  created: '2026-12-04'
  reviewed: '2026-12-04'
  reviewed_by: 'Claude, from the abstract and the data and code availability statements only. The article is subscription content, so its text, methods, figures and supplement were not read, and the Zenodo archive was not opened. Anselm sent the paper.'
  status: draft
---
Soil can swing quickly from drought to very wet, and back. This paper counts those reversals across the world from 1950 and projects them to 2100, and estimates what they have cost in plant growth.[^1] The authors are Yuheng Yang and Ruiying Zhao of the National University of Singapore.[^1]

This entry is written from the abstract and the statements on data and code. The article is behind a paywall.

## What was measured, and what was projected

The paper mixes the two, and they should be read differently.

**Measured, for 2001 to 2021.** Rapid swings reduced the world's gross primary productivity, the total carbon taken up by plants, by an average of about 240 million tonnes of carbon a year.[^1] The largest reductions were in forests and croplands.[^1] About 15 per cent of the loss is attributed to compound effects, a term the abstract does not define.[^1]

**Counted over the record, and projected.** Rapid swings increased from 1950 and are projected to keep increasing to 2100, most in the world's monsoon regions.[^1] Under a high-emissions scenario, swings from drought to deluge are projected to be 50 per cent more frequent by 2070 to 2099, and swings from deluge to drought 30 per cent more frequent.[^1]

The swings are identified "relative to evolving climatological baselines".[^1] As this entry reads that, a place that is steadily drying is not counted as swinging for that reason alone.

## What it rests on

The data statement shows the kinds of record combined:[^1]

- **Soil moisture** from [ERA5](/data-sources/climate/era5/) reanalysis and three NASA land models, checked against ground stations of the International Soil Moisture Network and a satellite product.
- **Future climate** from the bias-adjusted forcing of the ISIMIP project.
- **Plant growth** from FLUXCOM-X, which scales up measurements at flux towers, with tower records from FLUXNET, AmeriFlux and ICOS, and satellite measurements of the faint glow that leaves give off during photosynthesis.

The global figure for lost growth therefore comes from a product that is itself estimated from towers and satellites, and was not measured everywhere. How the authors handled that was not read.

## What a model would have to reproduce

This section is the wiki's reading.

- **A target.** A vegetation model run over 2001 to 2021 with real weather should lose growth after rapid swings on something like this scale, and more in forests and croplands than elsewhere.
- **A relationship.** The loss depends on the sequence, a dry spell followed quickly by a wet one or the reverse, and not only on how dry or wet it was on average. The paper works from daily soil moisture. A model driven by monthly averages cannot see a reversal that happens within a month. Of the forest models on this wiki, [3-PG](/engines/ecosystems-and-land/3-pg/) steps by the month, while [FATES](/engines/ecosystems-and-land/fates/) and [ED2](/engines/ecosystems-and-land/ed2/) compute in steps of minutes to half an hour.
- **A reason to keep daily data.** The same point applies to the inputs. A study that averages its weather before use has removed the thing this paper measures.

The paper sits beside another on the [Observations](/observations/) shelf, on [rivers and lakes falling together in 2023 and 2024](/articles/water/zhang-abrupt-surface-water-decline-2023-2024/). Both are about water arriving and leaving faster than averages show.

## Open questions from the abstract

The abstract does not say how a rapid swing is defined, how large the uncertainty on 240 million tonnes is, or how the projected increase in swings translates into future loss of growth. Those are the first things to look for in the full text. The code and supporting data are stated to be on Zenodo.[^1]
