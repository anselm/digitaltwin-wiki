---
about:
  label: World3
  description: >-
    The world model behind The Limits to Growth (1972): population, industry,
    food, resources and pollution in one set of feedback loops. Open versions
    in Python, Julia and JavaScript run today in under a second.
  aliases:
    - World3-03
    - The Limits to Growth model
  tags:
    - system dynamics
    - world model
    - limits to growth
    - stocks and flows
    - scenarios
    - history
tool:
  tier: 2
  form: system dynamics model of the world, with several open implementations
  group: Agents and system dynamics
  homepage: 'https://github.com/cvanwynsberghe/pyworld3'
  cost: free
open:
  source: open
  data: open
  api: 'yes'
  participation: open
  licence: 'CeCILL 2.1 (the two Python versions); MIT (the Julia and JavaScript versions)'
  note: The original 1972 program was written in a language called DYNAMO. The versions listed are later translations by other people, not the authors' own code.
evidence:
  verdict: 'inspectable'
  kind: 'One model of the whole world as a single region, about 12 stocks in five sectors. It has no map and no countries.'
  runs: 'yes: pyworld3 1.1 was installed from the Python Package Index and its standard run completed here in under a second on 18 December 2026. A JavaScript version answered in a browser address on the same day and was not operated.'
  method: 'yes: the model is described in the 1974 book Dynamics of Growth in a Finite World, which the Python and Julia versions follow. The book was not read.'
  code: 'yes: four repositories answered on 18 December 2026: cvanwynsberghe/pyworld3, TimSchell98/PyWorld3-03, worlddynamics/WorldDynamics.jl and bit-player/limits.'
  data: 'yes: the parameters and table functions ship with the code.'
  used: 'yes: by the original book, its 1992 and 2004 updates, and the comparisons with data listed in the entry.'
  independent: 'yes: three later studies compared the model with world data, two read as abstracts and one by title only. Nordhaus''s 1992 critique was read directly. Three other critiques are cited by title.'
  checked: '2026-12-18'
domains:
  - people
  - food
  - energy
relations:
  - predicate: about
    target: media/the-limits-to-growth
  - predicate: made_by
    target: people/donella-meadows
  - predicate: built_on
    target: media/world-dynamics
provenance:
  origin: agent
  sources:
    - title: 'PyWorld3, a Python implementation of World3 by Charles Vanwynsberghe. README and licence'
      url: 'https://raw.githubusercontent.com/cvanwynsberghe/pyworld3/master/README.md'
    - title: 'PyWorld3-03, the 2004 version of the model in Python. README and licence'
      url: 'https://raw.githubusercontent.com/TimSchell98/PyWorld3-03/main/README.md'
    - title: 'WorldDynamics.jl, a Julia framework that includes World3. README and licence'
      url: 'https://raw.githubusercontent.com/worlddynamics/WorldDynamics.jl/main/README.md'
    - title: 'World3 in JavaScript, by Brian Hayes. README and licence'
      url: 'https://raw.githubusercontent.com/bit-player/limits/master/README.md'
    - title: 'Herrington (2021), Update to limits to growth: Comparing the World3 model with empirical data. Journal of Industrial Ecology 25, 614-626'
      url: 'https://doi.org/10.1111/jiec.13084'
    - title: 'Nebel, Kling, Willamowski and Schell (2023), Recalibration of limits to growth: An update of the World3 model. Journal of Industrial Ecology'
      url: 'https://doi.org/10.1111/jiec.13442'
    - title: 'Turner (2008), A comparison of The Limits to Growth with 30 years of reality. Global Environmental Change 18, 397-411'
      url: 'https://doi.org/10.1016/j.gloenvcha.2008.05.001'
    - title: 'pyworld3 on the Python Package Index'
      url: 'https://pypi.org/project/pyworld3/'
    - title: 'Nordhaus (1992), Lethal Model 2: The Limits to Growth Revisited, with comments by Stavins and Weitzman. Brookings Papers on Economic Activity 1992(2)'
      url: 'https://www.brookings.edu/wp-content/uploads/1992/06/1992b_bpea_nordhaus_stavins_weitzman.pdf'
    - title: 'Nordhaus (1973), World Dynamics: Measurement Without Data. The Economic Journal 83(332), 1156'
      url: 'https://doi.org/10.2307/2230846'
    - title: 'Models of Doom (1973), Open Library record naming Christopher Freeman and Marie Jahoda'
      url: 'https://openlibrary.org/works/OL16457235W'
    - title: 'Castro (2012), Arguments on the Imminence of Global Collapse Are Premature when Based on Simulation Models. GAIA 21(4), 271-273'
      url: 'https://doi.org/10.14512/gaia.21.4.9'
  created: '2026-12-18'
  reviewed: '2026-12-18'
  reviewed_by: 'Claude. The four READMEs and licences were read, pyworld3 was installed and its standard run executed, and the Herrington and Nebel abstracts were read. Turner (2008) is cited by title; its abstract was not available. Of Nordhaus (1992), the introduction and the sections on the model and its critiques were read, about a third of 59 pages; quotations restore word spacing lost in the scanned text. Nordhaus (1973), Models of Doom and Castro (2012) are cited by title only. Neither the 1972 book nor the 1974 technical book was read. Anselm asked whether the model was on the site; before this it appeared only through the book.'
  status: draft
---
World3 is the computer model behind [The Limits to Growth](/media/the-limits-to-growth/), the 1972 report to the Club of Rome. It treats the whole world as one system and asks what happens when population and industry grow on a finite planet. It is fifty years old, small, fully published, and runs today on a laptop.

## What is in it

The model has five sectors: population, capital, agriculture, persistent pollution and non-renewable resources.[^1] It is a set of differential equations with 12 state variables, and delays inside it raise the problem to the 29th order.[^1] Each sector feeds the others. More industry means more food and more pollution, more pollution and less food shorten lives, and so on round the loops.

The world is one region. There are no countries, no map and no prices. A scenario is a set of assumptions, such as how large the resource base is or when policies change, and the model is run from 1900 to 2100.

## Versions that run

The original was written in a language called DYNAMO.[^4] Others have since translated it.

- **PyWorld3** (Python, CeCILL 2.1). Follows the 1974 technical book, *Dynamics of Growth in a Finite World*, which its author notes "slightly differs" from the version in the 1972 report.[^1] Installed with `pip install pyworld3`.[^1] Version 1.1 dates from 2021.[^8]
- **PyWorld3-03** (Python, CeCILL 2.1). The 2004 version of the model, from the 30-year update of the book. Its README says it "has been verified with the original simulation" and that "not all functionalities have been implemented".[^2]
- **WorldDynamics.jl** (Julia, MIT). A framework for world models of this kind that includes World3 and reproduces figures from the 1974 book. It is described in a 2024 paper in the Journal of Open Source Software.[^3]
- **World3 in JavaScript** (MIT), by Brian Hayes, written in 2012 and run in a web browser with no installation.[^4]

We installed PyWorld3 and ran its standard scenario. It finished in under a second. In that run world population peaks at 7.06 billion in 2027 and industrial output peaks in 2015. These are the outputs of the 1974 parameters, left as they were. They are one scenario from an old model and were never offered as a forecast of dates.

## How it has held up

Three studies have set the model's scenarios against what happened.

- **Turner (2008)** compared the 1972 scenarios with thirty years of world data.[^7] We could not read its abstract. A later paper says Turner's comparisons "showed closest alignment with a scenario that ended in collapse".[^5]
- **Herrington (2021)** compared four scenarios with data on ten variables. The two closest "indicate a halt in welfare, food, and industrial production over the next decade or so".[^5] Only one of those two shows a collapse. The scenario closest in Turner's work was not among the two closest here. The paper adds that "absolute differences were often not yet large", because the scenarios diverge mostly after 2020.[^5]
- **Nebel and colleagues (2023)** refitted the 2004 model's parameters to world data. The refitted model "shows the same overshoot and collapse mode in the coming decade", with peaks higher and a few years later.[^6]

These comparisons have a limit their authors state: up to now the scenarios have run close together, so agreement with data so far does not tell them apart well.[^5]

## The critiques

Economists rejected the model when it appeared. The fullest statement we could read is William Nordhaus's 1992 paper for the Brookings Institution, written when the authors published their first update. He found the update "virtually identical to the 1972 vintage" and listed four shortcomings of both.[^9]

- **The equations were not estimated from data.** They "seem to have been invented de novo instead of building on existing scientific knowledge", with "no attempt" to estimate the behavioural equations statistically, though some were calibrated to data.[^9]
- **Nothing can stand in for a scarce input.** There is "no substitution between abundant inputs and limited factors", such as land.[^9]
- **Technology stops.** Both versions "rule out ongoing technological change", which he calls inconsistent with economic history.[^9]
- **It is too complicated to understand.** The model's behaviour "was not fully understood (or even understandable) by anyone, either authors or critics".[^9]

His central argument is that the collapse is built into those assumptions. He reproduces it with a small growth model, then reverses it by adding technological change of a quarter of one percent a year. On the report's test runs, which doubled resources or removed pollution limits and still ended in collapse, he writes that "dead rabbits are pulled out of the hat when nothing but dead bunnies have been put in".[^9]

He also grants the other side two things. The model "was extremely carefully documented", unlike most. And "critics would have gone too far had they claimed that the postulated pessimistic scenario could not hold": the question "is ultimately an empirical matter", turning on how fast technology improves and how far one input can replace another.[^9] A price system "can signal absolute scarcity but cannot prevent it".[^9]

Earlier critiques exist that we cite by title only, not having read them. Nordhaus's 1973 article "World Dynamics: Measurement Without Data" was about Forrester's earlier model, which World3 grew from.[^10] *Models of Doom* (1973) is a book-length critique whose library record names Christopher Freeman and Marie Jahoda.[^11] A 2012 article by Rui Castro argues that claims of imminent collapse "are premature when based on simulation models".[^12]

The comparisons with data above and these critiques do not meet head on. The comparisons show the world has so far tracked the model's early decades. The critics' claim is about what happens next, when the model says limits bind and the critics say prices and invention respond.

## What it is good for

World3 will not answer a question about a place. It has no geography.

It is useful as a worked example. It is the best-known whole-system model, small enough to read in full, and anyone can change an assumption and see the result in a second. It shows the method that later models use: stocks, flows, delays and feedback. The same method, applied to a watershed or a city, is what tools such as [PySD](/engines/agents-and-system-dynamics/pysd/) and [Vensim](/engines/agents-and-system-dynamics/vensim/) are for.

Its history is also a lesson in how a model's output is read. The report's runs were scenarios and were widely taken as predictions. For a model used with the public in the same spirit today, see [En-ROADS](/communication/en-roads/).
