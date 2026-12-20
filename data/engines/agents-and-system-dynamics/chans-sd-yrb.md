---
about:
  label: CHANS-SD-YRB
  description: >-
    A system dynamics model of China's Yellow River Basin that links five
    human sectors and five natural ones, run by the year to 2100. Model and
    data are public; running it needs the paid Vensim program.
  aliases:
    - 'CHANS-SD-YRB v1.0'
    - Yellow River Basin coupled human and natural systems model
  tags:
    - system dynamics
    - river basin
    - coupled human-natural system
    - water
    - Yellow River
    - Vensim
tool:
  tier: 3
  form: system dynamics model of one river basin, built in Vensim
  group: Agents and system dynamics
  homepage: 'https://github.com/sangshan-ss/CHANS_SD_YRB'
  cost: free model; needs commercial software to run
open:
  source: open
  data: open
  api: 'no'
  participation: unknown
  licence: 'CC BY 4.0 on the Zenodo archive'
  note: The model files are public, and the program that runs them, Vensim, is commercial. A reader can inspect every equation and still be unable to run it without a licence.
evidence:
  verdict: 'inspectable'
  kind: 'A stock-and-flow model of one basin, split into provinces and three sub-basins, stepping by the year. It has no map grid.'
  runs: 'unknown: not run here; it needs Vensim.'
  method: 'yes: described in an open-access paper in Geoscientific Model Development, 2026.'
  code: 'yes: github.com/sangshan-ss/CHANS_SD_YRB answered on 20 December 2026, and a copy is archived on Zenodo.'
  data: 'yes: archived with the model on Zenodo.'
  used: 'unknown: no use in a planning decision was found.'
  independent: 'no: the only test found is the authors'' own comparison with the historical record.'
  checked: '2026-12-20'
domains:
  - water
  - people
  - food
relations:
  - predicate: alternative_to
    target: twins/willamette-water-2100
provenance:
  origin: agent
  sources:
    - title: 'Sang and others, CHANS-SD-YRB v1.0 (Geoscientific Model Development 19, 2039-2058, 2026)'
      url: 'https://gmd.copernicus.org/articles/19/2039/2026/'
    - title: 'CHANS_SD_YRB repository (sangshan-ss)'
      url: 'https://github.com/sangshan-ss/CHANS_SD_YRB'
    - title: 'CHANS-SD-YRB model and data archive (Zenodo)'
      url: 'https://doi.org/10.5281/zenodo.17568962'
  created: '2026-12-20'
  reviewed: '2026-12-20'
  reviewed_by: 'Claude, from the paper''s web page. The periods, the fit figures and the Vensim requirement were reported by a research agent from the paper and not rechecked. The tier is Claude''s reading.'
  status: draft
---
CHANS-SD-YRB is a model of the Yellow River Basin in China as one coupled system. CHANS stands for coupled human and natural systems, and SD for system dynamics: the basin is described as stocks such as population, water in reservoirs and cropland, with flows and feedbacks between them.[^1]

It has ten sectors, five human and five natural, and steps by the year.[^1] Space is coarse: provinces and three sub-basins. The authors fit it to 1981 to 2020 and project 2021 to 2100.

## How well it fits

The authors report a correlation above 0.95 between model and record for the human sectors and above 0.7 for the natural ones. This is a fit to the same history the model was tuned on. A high correlation over a period of steady growth is easy to reach and says little about how the model behaves once trends bend. No test by another group was found.

## Why it is listed

It is a recent, fully published example of the system dynamics approach applied to a whole river basin, and a useful contrast with [Willamette Water 2100](/twins/willamette-water-2100/). The Oregon model has 164,892 polygons, daily hydrology and water law in its code. This one has a few dozen regions and yearly steps, and can be read in an afternoon. The same family of method is behind [World3](/engines/agents-and-system-dynamics/world3/).

## The catch

The equations and data are public on GitHub and Zenodo.[^2][^3] The model is a Vensim file, and Vensim is a commercial program. Open versions of World3 exist because people translated it out of its original language. No one has done that for this model yet.
