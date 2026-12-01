---
about:
  label: A forest over time
  description: >-
    If this forest is left alone, burned, logged, dried out or replanted, what
    will it hold in thirty years? The open tools for each step, from measuring
    the forest to running it forward.
  tags:
    - forest
    - carbon
    - wildfire
    - drought
    - restoration
    - data assimilation
question: {}
domains:
  - ecology
  - fire
  - climate
provenance:
  origin: agent
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from the entries linked on this page, each of which carries a record of what was checked about it. Nothing was run. Anselm asked for a page walking the steps for one forest using only tools a reader can obtain.'
  status: draft
---
Someone is responsible for a forest, or has to argue about one, and wants more than a map of what is there now. They want to know how much wood and carbon it will hold, what a fire would leave, whether a dry decade would thin it, and whether planting would bring it back faster than waiting.

## What you are really asking

A picture of the forest from a satellite answers none of this, however current it is. The questions are about the future, and a future needs a model of how trees grow, compete and die. They split by what is being changed:

- **Growth**: how biomass builds up, stand by stand, if nothing interferes.
- **Disturbance**: what fire, wind, insects or logging remove, and what grows back and when.
- **Drought**: how a run of dry years changes growth and death.
- **Restoration**: what planting, thinning or protection does compared with doing nothing.

Each asks for a model that represents the thing being changed. A model with no fire in it cannot say what a fire leaves.

## The five steps, and what exists for each

**1. Measure the forest.** Height and structure come from [GEDI](/data-sources/ecology/gedi/), NASA's laser on the space station, which gives canopy height and estimated biomass in 25 metre footprints between 51.6 degrees north and south. Maps built from it and from imagery include the [high-resolution canopy height](/data-sources/ecology/high-resolution-canopy-height/) data. Forest loss year by year is in [Hansen's global forest change](/data-sources/ecology/hansen-global-forest-change/) record. Nothing replaces a ground inventory where one exists: several of the models below start best from a list of trees.

**2. Turn imagery into layers.** Species groups, cover types and change have to be read out of imagery. [GeoAI](/capture/geoai/) wraps the steps of training and running a classifier, and the [comparison of Earth embeddings](/articles/places/earth-embeddings-compared/) covers the pre-trained models that make it cheaper.

**3. Choose a model that grows the forest.** This is the step that makes it more than monitoring, and the choice turns on scale and on what you want to change.

| Model | Represents | Suits | Effort |
| --- | --- | --- | --- |
| [3-PG](/engines/ecosystems-and-land/3-pg/) | one stand, as totals and averages, month by month | growth and carbon of a plantation or even stand | an R package; runs in seconds |
| [iLand](/engines/ecosystems-and-land/iland/) | every tree, over thousands of hectares | fire, wind, bark beetles and management on one landscape | a desktop program with an example landscape |
| [LANDIS-II](/engines/ecosystems-and-land/landis-ii/) | age classes of each species, over up to millions of hectares | succession, fire and harvest across a region for a century | command line; many parameter files |
| [ED2](/engines/ecosystems-and-land/ed2/) | cohorts by size and type, with energy and water | drought, logging and recovery at a site, starting from an inventory or lidar | Fortran; a container is provided |
| [FATES](/engines/ecosystems-and-land/fates/) | cohorts by size and type, inside a climate model's land component | the same questions where the link to climate matters | needs its host model; clusters are usual |
| [CTSM](/engines/ecosystems-and-land/ctsm/) | vegetation as canopy layers of each plant type | carbon, water and energy of the land surface; hosts FATES | single points run on a workstation |
| [LPJmL](/engines/ecosystems-and-land/lpjml/) | an average plant of each type in a 50 kilometre cell | crops, water and vegetation together, globally | C; no official support |

For one forest and one person, 3-PG or iLand is where to start. The models built for climate science answer wider questions and take a team.

**4. Keep the model honest with new observations.** A model started once and left to run drifts from the forest it describes. Data assimilation corrects it each time a new measurement arrives. [PEcAn](/engines/ecosystems-and-land/pecan/) does this for several ecosystem models, and has been used to pull satellite estimates of biomass and leaf area into a simple carbon model across the United States. CTSM has an interface to a separate assimilation system. For the forest landscape models, iLand and LANDIS-II, no such link was found: they are started from data and then run free.

**5. Run the alternatives.** With a model in hand the scenarios are changes to its inputs: a fire in a given year, a harvest rule, a planting, a drier climate. The wiki's [scenarios](/scenarios/) shelf has worked problems, among them [fire and buildings in the United States to 2060](/scenarios/us-structures-and-fire-to-2060/).

## What is not there yet

No entry on this wiki is a running model of one named forest that takes in new satellite observations as they arrive and is open for others to inspect. The pieces exist and are open. The nearest thing found is PEcAn's reconstruction of carbon across the United States, which its authors call a proof of concept and which uses a far simpler model than those in the table.

Each model's own makers list what it gets wrong: one overestimates biomass, another water stress in the dry season, a third cannot move water across a landscape. Those statements are on the entries. A result from any of them is one model's answer, and where two can be run on the same forest the difference between them is worth more than either alone.

## Without a model

A yield table for the species and site, from the forest service of the country concerned, gives growth without disturbance and is often most of the answer for a managed stand. For fire, the record of what has burned nearby and how it regrew is the evidence any simulation should first be checked against.

## Next

[Choose the kind of model](/guides/choose-the-kind-of-model/), then [build the smallest version](/guides/build-the-smallest-version/): one stand in 3-PG before a landscape in anything.
