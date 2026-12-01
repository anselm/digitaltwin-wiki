# Forest models: the missing link, filled

1 December 2026. Claude, in a cloud session.

## Why

Anselm shared a LinkedIn post that lists five parts of a digital twin of
an ecosystem (Earth observation, GeoAI, ecosystem modelling, data
assimilation, scenario simulation) and says a twin "is not simply a
dashboard displaying satellite images". Set against the wiki, the third
part was absent: no model that grows a forest forward. He said "lets do
it". The post is written in "what if" and "could" and names no tool, so it
is not cited anywhere.

## What was written

Engines, all in `engines/ecosystems-and-land/`: `fates`, `ctsm`, `lpjml`,
`ed2`, `iland`, `3-pg`, `landis-ii`, `pecan`. Data source:
`data-sources/ecology/gedi`. Question page: `questions/forests`, which
walks the five steps and compares the seven models in a table. Each engine
and GEDI has an `answers` relation to that page and an evidence record.
Also this day: `capture/geoai`.

## How

Four research agents read each project's own pages and returned facts
with a URL and a quotation for each, the licence file's first lines, and
`git ls-remote` output. They were told to write "not found" where no page
said a thing. Claude then rechecked, for every subject, the licence file,
the latest tag and two to four quotations against the live pages; all
matched. The entries were written by Claude from those findings.

## What is weaker than it looks

- Nothing was installed or run. "Can be run" rests on documentation.
- Papers were cited as the projects' pages print them. Only abstracts were
  read, and for some not even those.
- Tiers (all 2) are a first reading, not scored against the criteria in
  `20261101-engines-by-standing.md`.
- The comparison table's "effort" column is Claude's summary of what the
  documentation says.
- LANDIS-II: the core repository name was guessed and then confirmed; the
  installer is behind a free membership; some statements come from 2021
  slides.
- LPJmL: process details are from the 2018 papers on version 4; the code
  is at version 6.
- ED2: who maintains it now is not stated on any page read.
- GEDI: whether it is collecting today is not stated on any page read.
- 3-PG: the acronym is "Physiological Processes Predicting Growth". An
  earlier message in this session had "Principles"; the pages say
  "Processes".

## What the exercise showed

For a forest, the wiki's five-part chain is now complete in tools and
still empty in examples. No entry is a running, open model of one named
forest that takes in new observations. The nearest is PEcAn's carbon
reanalysis of the United States, a proof of concept by its authors' word,
on a simpler model than any in the table. The question page says so.

Data assimilation links were found for CTSM (through DART) and for ED2 and
SIPNET (through PEcAn), and not for iLand or LANDIS-II.

## Leads

SIPNET, LPJ-GUESS, DART and FORMIND have no entries. The Sierra Nevada
study that started ED2 from GEDI (Chang and others, 2025) would be the
closest thing to a worked example and was not read. The `land-use-change`
question page could point to the forest page.
