---
about:
  label: What has changed
  description: 'A dated record of the site, newest first.'
provenance:
  origin: agent
  sources:
    - title: 'The repository''s dated devlog'
      url: 'https://github.com/anselm/digitaltwin-wiki/tree/main/devlog'
    - title: 'The repository''s commit history'
      url: 'https://github.com/anselm/digitaltwin-wiki/commits/main'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the devlog and the git history; not yet read by Anselm'
  status: public
---
A short record of how the site has changed, newest first. The full reasoning behind each step is in the repository's dated devlog.

## 2026

**20 December.** A long list from an AI search engine, checked item by item. By a rough count, about a third was not what the summary said. Kept: [Willamette Water 2100](/twins/willamette-water-2100/), a model of an Oregon river basin with water law in its code, and [Envision](/engines/land-use-and-housing/envision/), the framework under it; [Atlantis](/engines/wildlife-and-oceans/atlantis/) for marine ecosystems; a [Yellow River Basin model](/engines/agents-and-system-dynamics/chans-sd-yrb/); [Systems Change Lab](/data-sources/climate/systems-change-lab/), which tracks world progress against targets; the 1999 book [Bioregional Assessments](/media/bioregional-assessments/); three meetings ([DTRUE](/events/dtrue-2026/), [iEMSs](/events/iemss-2026/), [SEAtwins](/events/seatwins-symposium-2026/)). And a page on [participatory twins](/articles/people/participatory-twins-built-and-tested/): which have been built, which are plans, and what is known about whether they work.

**18 December.** [World3](/engines/agents-and-system-dynamics/world3/), the model behind The Limits to Growth, now has its own entry: four open versions that run today, one of which we ran, and three studies that compared its scenarios with what happened.

**10 December.** [The Psychological Foundations of Climate Solutions](/articles/people/psychological-foundations-of-climate-solutions/), an open-access book on why people accept or resist climate action, read for what three of its chapters say to anyone designing how a model is shown to people.

**8 December, later.** [InVEST](/engines/ecosystems-and-land/invest/) rewritten from its repository, its user guide and six studies that tested it against measurements, with mixed results. A [reading page on valuing ecosystems](/articles/ecology/valuing-ecosystems-reading/), free documents first. A preprint on [how Hamar villages in Ethiopia take their shape](/articles/people/vadavalli-hamar-settlement-organization/) from household choices.

**8 December.** Putting a money value on what ecosystems provide. [Earth Economics](/organizations/earth-economics/) does it for clients and keeps its data to itself. The [Ecosystem Services Valuation Database](/data-sources/ecology/esvd/) holds 12,905 published values, free for non-commercial use. A [2014 paper](/articles/ecology/costanza-global-value-of-ecosystem-services-2014/) is where the figure of 125 trillion dollars a year comes from.

**5 December.** Two models of places from before computers. [The Bay Model](/twins/bay-model/) is San Francisco Bay built in concrete with real tides, made in 1957 to test a plan to dam the bay, which it helped to end. ["My City"](/articles/my-city-pasadena-1916/) was a 1916 exhibit in Pasadena that asked residents to picture their city's future.

**5 December.** New entry for the [Global Carbon Budget 2026](/articles/climate/global-carbon-budget-2026/), the yearly account of carbon dioxide emitted and where it went, with what it does and does not say about the land and ocean sinks.

**4 December.** A new [observation](/observations/): a paper finding that [rapid swings between dry and wet soil](/articles/ecology/yang-zhao-soil-moisture-swings/) cut the world's plant growth by about 240 million tonnes of carbon a year, with what is measured kept apart from what is projected.

**3 December.** Two new tools, each tried before it was written up. [ClimateSET](/engines/weather-and-climate/climateset/), released by Copernicus and the European Investment Bank on 30 November, flags which climate hazards are projected to change at a place over a project's life; its data are open and its software is not. [CloudFerro's similarity search](/capture/cloudferro-similarity-search/) finds look-alike places across 40 million satellite patches from a few words; it works, and does not say what model is behind it.

**3 December.** New entry for [Analemma](/articles/places/analemma-temporal-benchmark/), a benchmark that tests satellite models on a whole year of imagery. A plain model trained from nothing on monthly images beat most of the foundation models, and choices that earlier papers left unstated moved scores by more than the gaps between models.

**2 December.** New entry for [DataONE](/data-sources/ecology/dataone/), one open search across some seventy environmental data repositories, with a live count of its records and where they come from.

**2 December.** New entry on the [Geoengineering](/geoengineering/) shelf: a paper that [costs the use of stratospheric aerosol to mask methane's warming](/articles/climate/andreoni-keith-sai-offset-methane/) and finds the cost far less uncertain than for carbon dioxide, with what the analysis leaves out.

**1 December.** The wiki could describe how to observe a forest and not how to simulate one. It now has seven open models that grow a forest forward in time, from [3-PG](/engines/ecosystems-and-land/3-pg/), which runs one stand in seconds, to [iLand](/engines/ecosystems-and-land/iland/), which follows every tree across a landscape through fire and wind; the toolbox [PEcAn](/engines/ecosystems-and-land/pecan/) for correcting such a model with new observations; and [GEDI](/data-sources/ecology/gedi/), the satellite laser that measures forest height. A new page, [A forest over time](/questions/forests/), walks the steps from measuring a forest to running it forward. Each entry shows what was checked about it.

**1 December.** New entry for [GeoAI](/capture/geoai/), an open Python package that wraps the steps of applying machine learning to satellite and aerial imagery, with its repository, licence and release record checked.

**1 December.** A history entry for the [Living Earth Simulator](/articles/living-earth-simulator/), a 2010 plan to simulate the planet's societies and economies that bid for a billion euros of European funding and was never built, with what was said for and against it at the time.

**30 November.** Every entry on the [Notable twins](/twins/) shelf was checked for what a reader can actually open. Each now shows whether it can be seen or run, whether its method, code and data are public, and whether a result has been used for a decision. Of 29 checked, 14 can be seen or run and have code or data to be had; nine are described by their makers and offer nothing a reader can open. Several city entries turn out to be 3D datasets with viewers that simulate nothing, and now say so. The wiki's rule from here on is that an entry rests on something a reader can check.

**30 November.** Two entries on modelling the future of San Francisco and its region. [Bay Area UrbanSim](/twins/bay-area-urbansim/) is the land use forecast the regional agency runs, with public code. The [City Science Lab @ San Francisco](/organizations/city-science-lab-san-francisco/), in development with MIT, has shown a demonstration and published no model. The wiki now checks whether each engine and twin cites a source repository that exists.

**27 November.** The three largest shelves are split into subfolders, and addresses moved with them. [Engines](/engines/) are filed by subject, such as [weather and climate](/engines/weather-and-climate/); [Data sources](/data-sources/) and [Articles](/articles/) by domain, such as [water](/data-sources/water/). Each subfolder has a page of its own and the shelf page still lists everything. Old addresses for these entries no longer work.

**27 November.** A new shelf, [Observations](/observations/), gathers findings that something in the world has changed by a measured amount, newest first: twelve so far, among them a [worldwide fall in rivers and lakes](/articles/water/zhang-abrupt-surface-water-decline-2023-2024/) in 2023 and 2024. Each is kept for what a model can do with it: a number to reproduce, a relationship to carry, or a threshold.

**26 November.** Every page now tells search engines and reference managers what it is: when it was written and last changed, who wrote it, where it sits in the wiki and, where it describes a paper, which paper. The site moved to a new host and is rebuilt whenever its source changes.

**21 to 26 November.** New entries from papers sent in: a review of [urban growth, land cover and heat](/articles/places/almulhim-urbanization-land-cover-climate/); [artificial upwelling](/articles/climate/owusu-artificial-upwelling-microbial-doc/) as carbon removal, where the result depends on whether plankton or bacteria win the nutrients; a simulation of [a billion people](/articles/people/guan-light-society-one-billion-agents/) and what the billion consists of; [early warnings](/articles/people/falmagne-early-warnings-r-place/) learned from an online game; and the [technical report](/articles/places/clay-v1-5-technical-report/) for the Clay satellite model. A [Geoengineering](/geoengineering/) shelf gathers the entries on reflecting sunlight and removing carbon.

**12 November.** The twenty-one rules of prose adopted the day before are withdrawn. Pages written to them came out shorter and harder to follow: sentences that told the reader why a paragraph was there had been cut as announcements, and contrasts that carried the point had been flattened. [How this site is written](/about/style/) is now a short description of the wiki's voice. The [objections](/about/objections/) page is rewritten, with its objections grouped under five headings and with arguments restored that the earlier pass had removed. The other 73 pages changed on 11 November were read again, edit by edit; about half of those edits were kept, and in 50 pages the earlier wording was put back where the cut had cost the reader something. No source was opened and no fact changed.

**12 November.** The [objections](/about/objections/) page and the [questions](/about/faq/) page each answer whether any of this is new. Whole-system models date from 1969. No running model of one named place with its water, living things, buildings and people in one loop was found on the site's shelves.

**11 November.** The site has a written style: [How this site is written](/about/style/) sets out the voice and twenty-one rules, each with the source it was taken from. The page of [objections](/about/objections/), added the day before, was revised to those rules. Sentences that announced or graded what came next were cut, and the facts, links and sources were kept. Three claims with no source behind them were removed from that page. The same pass then went through the other pages with long prose: the rest of the About shelf, the shelf introductions, the guides, the use cases, the everyday questions, the terms, the scenarios and the two essays, and catalogue entries where the site's prose checker had a hit. About eighty pages changed. Statements that looked doubtful on the way were not changed, because no source was opened in this pass, and are listed on the [to-do page](/todo/).

**21 October.** Every entry written by a machine was rewritten for plain reading: the status lines, the notes about what a page did not say and the shelf labels at the end of entries are gone, long sentences are broken up, and technical terms are explained where they first appear. Each rewrite was checked against the original so that no fact was lost or added. Four entries on US federal work, each read from the agency's own pages: the National Academies report on research gaps in digital twins, NASA's Earth System Digital Twins, NOAA's National Water Model, and SAWGraph, a knowledge graph of PFAS in water, soil and farms. Two drafts from the pages that Mike Liebhold's survey of Niantic Spatial pointed to: the Rancho Cordova city twin, a drone model of four square kilometres used for traffic simulation, and SPZ, the open file format for Gaussian splats. The Forests 2030 report now links to its published home. Domain descriptions are plain lists.

**20 October.** Primary forests: a term entry on [ecosystem integrity](/terms/ecosystem-integrity/), the report [Forests 2030](/articles/ecology/forests-2030/) from Wild Heritage and Griffith University with a copy of the PDF, the US forest maturity map, the FAO review of primary forest definitions and data, and a Columbia Insight report on why the federal old-growth inventory cannot find a stand. From Destination Earth's own pages, a fuller entry on the programme and new entries for UrbanAIR, BioDT and DT-GEO. The [Contributors](/about/contributors/) page names its first three.

**20 October.** Pictures on the shelves: eighty-six engines, data sources, twins, organizations and channels now show a picture from the maker's own page beside their entry, and every entry has a domain, so the rest show their domain's symbol. The domain pages describe what each domain covers. The Pinned list is gone from the home page; the pieces about the site itself, including the visual grammar, now live under [About](/about/), with a new [Contributors](/about/contributors/) page.

**20 October.** An article, [Twelve places with a question for a model](/articles/water/places-with-a-question/): twelve recent reports, from a Kentucky creek to the Strait of Hormuz, each read for the question someone there would put to a model and the kind of model that answers it, sorted by the size of the place.

**19 October.** Thirty entries from a reading list: four papers and standards on the Ontologies shelf, seven engines, two viewers, five data sources, the Global Biodiversity Framework as a mandate, and ten papers and explainers, each written from its own page and checked against it by a second reader.

**19 October.** Technologies is arranged as a stack, in order: Data, Ontologies, Engines, Presentation. Ontologies and Presentation are new shelves; a term entry on ontology and an article, The parts of a digital twin, say why. A review of Jessica Talisman's book Ontology Pipeline joins the Ontologies shelf.

**18 October.** Books become Media, with the podcasts and video channels beside them. A Mandates section begins, with the 30 by 30 target as its first entry. Every engine, twin and data source gains an open block on source, data, API and participation. Eleven notable twins written from their own pages, among them eReefs, the European Digital Twin of the Ocean, Moorea IDEA, the NSW Spatial Digital Twin, Rotterdam, Zürich and Boston. The sidebar is arranged in areas: new, practice, technologies, theory, resources. Questions become use cases and sit after the guides; engines are shelved by the task a guest is trying to do. The ten use-case pages and nine guides are written. Thirty-six entries carried over from the survey are rewritten from their makers' pages. The survey's diagrams and credited images are placed on entries. A written statement of who the site is for and the bar an entry must clear. Sources widen beyond the phrase "digital twin" to a shared vocabulary of models and simulations of places; video and podcast sources join the scanner. Six planetary vital signs, refreshed at every deploy. The repository is renamed digitaltwin-wiki.

**17 October.** The repository goes public. digitaltwins.wiki points at the site. Bay Layers, a layered scene of San Francisco Bay, becomes the home page figure. Eighty-one entries are imported as drafts from a catalogue mined from LinkedIn posts, and a scanner begins polling papers, code, news and communities into an inbox for editors.

**15 October.** The site is rebuilt from scratch on a small, generic knowledge store: every entry a markdown file whose frontmatter keys are its components, with a validator, a query API and machine exports. The first build is archived.

**2 October.** The project begins. A September survey of the field, [Digital Twins: A Survey](https://digital-twins-survey.anselm52491.chatgpt.site/), is split into its first entries; the ten domains and their visual vocabulary are adopted from it; the audience is stated as ordinary people with a real question about a place; a first static site goes to staging.
