---
about:
  depiction: engines/ecosystems-and-land/invest.jpg
  label: InVEST
  description: >-
    Free, open-source models that map what a landscape provides (water,
    carbon, soil, cooling, habitat) and how that changes when the land
    does. Simple by design; tests against measurements are mixed.
  aliases:
    - Integrated Valuation of Ecosystem Services and Tradeoffs
  tags:
    - ecosystem services
    - natural capital
    - conservation
    - land use change
    - water yield
    - carbon
    - ecosystem accounting
tool:
  tier: 1
  form: Open ecosystem-service models
  group: Ecosystems and land
  homepage: 'https://naturalcapitalalliance.stanford.edu/software'
open:
  source: open
  data: open
  api: 'yes'
  participation: open
  licence: Apache License 2.0
  note: The desktop Workbench records non-personal data each time a model is run, by the download page's own statement.
evidence:
  verdict: 'inspectable'
  kind: 'A suite of about 25 separate models, each turning maps of land cover, terrain and climate into a map of one service.'
  runs: 'yes: version 3.21.0 was released on 18 November 2026 as a desktop application for Windows and Mac and as the Python package natcap.invest. It was not installed or run for this entry.'
  method: 'yes: the user guide gives each model''s equations and a section on its limitations.'
  code: 'yes: github.com/natcap/invest answered on 8 December 2026, under the Apache License 2.0, with tags up to 3.21.1.'
  data: 'yes: sample data and a Data Hub of global layers are offered. Neither was downloaded.'
  used: 'yes: the US Geological Survey used four of the models for Rwanda''s ecosystem accounts and others for conservation programmes in the Prairie Pothole Region. A Guatemalan university used two for 62 river basins.'
  independent: 'yes: six studies that tested models against measurements were read as abstracts. Two are favourable, three mixed and one unfavourable. Two of the six have authors from the maker.'
  checked: '2026-12-08'
domains:
  - ecology
  - water
  - food
relations:
  - predicate: answers
    target: questions/land-use-change
  - predicate: answers
    target: questions/forests
provenance:
  origin: agent
  sources:
    - title: 'InVEST Software & Data, Natural Capital Alliance'
      url: 'https://naturalcapitalalliance.stanford.edu/software'
    - title: 'natcap/invest, source repository: licence, release history and citation file'
      url: 'https://raw.githubusercontent.com/natcap/invest/main/HISTORY.rst'
    - title: 'InVEST User Guide, latest version'
      url: 'https://storage.googleapis.com/releases.naturalcapitalproject.org/invest-userguide/latest/en/index.html'
    - title: 'About, Natural Capital Alliance'
      url: 'https://naturalcapitalalliance.stanford.edu/about'
    - title: 'InVEST downloads, Natural Capital Alliance'
      url: 'https://naturalcapitalalliance.stanford.edu/invest/downloads'
    - title: 'natcap.invest on the Python Package Index'
      url: 'https://pypi.org/project/natcap.invest/'
    - title: 'Bagstad and others (2020), Towards ecosystem accounts for Rwanda. People and Nature. US Geological Survey record'
      url: 'https://pubs.usgs.gov/publication/70208802'
    - title: 'Mushet and Scherff (2016), The Integrated Landscape Modeling partnership. US Geological Survey Open-File Report 2016-1006'
      url: 'https://pubs.usgs.gov/publication/ofr20161006'
    - title: 'Pinillos and others (2025), Frontiers in Environmental Science'
      url: 'https://doi.org/10.3389/fenvs.2025.1459828'
    - title: 'UN Statistics Division (2022), Guidelines on Biophysical Modelling for Ecosystem Accounting'
      url: 'https://seea.un.org/sites/seea.un.org/files/publications/guidancebiomodelling_v36_30032022_web.pdf'
    - title: 'Redhead and others (2016), Empirical validation of the InVEST water yield ecosystem service model at a national scale. Science of the Total Environment'
      url: 'https://pubmed.ncbi.nlm.nih.gov/27395076/'
    - title: 'Redhead and others (2018), National scale evaluation of the InVEST nutrient retention model in the United Kingdom. Science of the Total Environment'
      url: 'https://pubmed.ncbi.nlm.nih.gov/28826113/'
    - title: 'Scordo and others (2018), Modeling Water Yield. Water 10(11):1496'
      url: 'https://doi.org/10.3390/w10111496'
    - title: 'Hooftman and others (2025), Validation of the InVEST nutrient retention model across Europe. Environmental Modelling & Software'
      url: 'https://doi.org/10.1016/j.envsoft.2025.106657'
    - title: 'Hamel and others (2024), Calibrating and validating the InVEST urban cooling model. Geoscientific Model Development'
      url: 'https://doi.org/10.5194/gmd-17-4755-2024'
    - title: 'Valladares-Castellanos and others (2024), Science of the Total Environment 949:175111'
      url: 'https://doi.org/10.1016/j.scitotenv.2024.175111'
  reviewed: '2026-12-08'
  reviewed_by: 'Claude. The repository, licence, release history, citation file, package index, four user-guide chapters, the maker''s About page and the abstracts of the two Redhead papers were read directly; the rest was gathered by a research agent and spot-checked. Studies were read as abstracts only. The software was not installed or run. Anselm asked for more on the tool.'
  status: proposed
---
InVEST is a set of free models for mapping what a landscape provides to people and how that changes when the land changes.[^1] Each model takes maps, mainly land cover, terrain and climate, and returns a map of one service. The name stands for Integrated Valuation of Ecosystem Services and Tradeoffs.[^7]

## What is in it

The release history names 25 models.[^2] By subject they are:

- **Water:** annual water yield, seasonal water yield, nutrient delivery, sediment delivery, urban flood risk, urban stormwater retention.
- **Carbon:** carbon storage and sequestration, coastal blue carbon, forest carbon edge effect.
- **Habitat and farming:** habitat quality, habitat risk assessment, crop pollination, crop production.
- **Coast and sea:** coastal vulnerability, wave energy, wind energy.
- **Cities and people:** urban cooling, urban nature access, urban mental health, scenic quality, recreation and tourism.
- **Helpers:** tools to delineate watersheds, route water over terrain and generate land-use scenarios.

Some models end in physical units, such as tonnes of sediment or cubic metres of water. Some can add a money value.

## How to get it

Version 3.21.0 came out on 18 November 2026.[^2]

- **Desktop.** The Workbench is a downloadable application for Windows and Mac.[^5] It records non-personal data each time a model is run.[^5]
- **Python.** The package `natcap.invest` is on the Python Package Index and needs Python 3.10 or later.[^6]
- **Source.** The code is at github.com/natcap/invest under the Apache License 2.0.[^2]

A user guide gives each model's equations, data needs and limits.[^3] Community plugins and a Data Hub of global layers extend it.[^1] Support is through a forum, tutorials and an online course.[^1]

## Who makes it

The Natural Capital Alliance, based at Stanford University. It was the Natural Capital Project until January 2026.[^4] The Alliance says the software has been downloaded in more than 185 countries and used in more than 1,000 peer-reviewed publications.[^4] That is its own count.

## Who has used it

- **Rwanda.** The US Geological Survey, working with the World Bank's accounting partnership, applied the carbon, sediment, annual water and seasonal water models to map change across the country from 1990 to 2015.[^7]
- **Prairie Pothole Region, United States.** A partnership of the Geological Survey and the Department of Agriculture uses it to estimate carbon, amphibian habitat, plant diversity and pollination under conservation programmes.[^8]
- **Guatemala.** Researchers at Universidad Rafael Landívar modelled water provision and sediment for 62 river basins to propose areas for ecosystem accounts.[^9]

The United Nations' guidelines on modelling for ecosystem accounts call it "the most widely used ecosystem service modelling tool globally".[^10]

## How well it holds up

The models are simple on purpose, so that they run on data most places have. The same UN guidelines say that models such as InVEST "may be overly simplified to ensure applicability under a wide range of conditions".[^10]

The user guide says as much, model by model.[^3]

- Annual water yield "is not intended for devising detailed water plans" and is "based on annual averages, which neglect extremes".
- The carbon model assumes no land-cover type is "gaining or losing carbon over time". Land that keeps its cover shows no change.
- The sediment model is "very sensitive" to two parameters "which are not physically based".
- The nutrient model captures "no in-stream processes".

Six studies tested models against measurements. We read their abstracts.

| Model, place | Result |
|---|---|
| Annual water yield, 42 UK catchments | With national data most catchments were within 10% of gauged flow. With global data the fit was "only moderately" good.[^11] |
| Nutrients, 36 UK catchments | Ranked catchments well. Absolute values were often far off: the best median difference was 64% for nitrogen and 44% for phosphorus.[^12] |
| Seasonal water yield, 749 North American watersheds | "Relatively poor": 92% of fits had an r² under 0.5.[^13] |
| Nutrients, 2,251 river sites in Europe | Modelled export "matched well to empirical measurements".[^14] |
| Urban cooling, Paris and Minneapolis–St Paul | High performance for night air temperature, low for daytime air temperature.[^15] |
| Nutrients, 20 watersheds in Puerto Rico | After calibration, explained 62.7% of the variance in nitrogen and 79.3% in phosphorus.[^16] |

The second and fifth studies have authors who worked at the maker.[^12,15]

Three things follow for a user. Local input data matters more than the model.[^11] The results are safer for comparing places or scenarios than as absolute numbers.[^12] A model should be calibrated against local measurements where they exist. We found no test of the carbon, pollination or coastal models against measurements, which does not mean none exists.

## Where it fits

InVEST models the services. For published money values per hectare, see the [Ecosystem Services Valuation Database](/data-sources/ecology/esvd/). For models of how a forest itself grows and changes, which InVEST does not do, see [the forest models](/questions/forests/).
