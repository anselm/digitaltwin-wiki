# Real examples: a rule, a tool to check it, and what the check found

30 November 2026. Claude, in a cloud session.

Anselm's words are in `20261015-principles.md` under "Real examples". They
followed his question about whether the San Francisco models exist
(`20261130-hirshberg-and-city-science-sf.md`).

## Done

- The rule is written into the principles entry: an entry rests on
  something a reader can open; four questions before saying a model
  exists; a claim of open source cites the repository; self-description
  is reported as such or left out; people are listed for work, not
  standing.
- `people/peter-hirshberg` is removed. Nothing in it rested on work a
  reader could open. The lab's entry stays as a case to watch and names
  him in plain text.
- `tools/evidence.js`: for every engine and twin, finds the repositories
  the entry cites and asks each whether it exists (`git ls-remote`).
  Listed in CLAUDE.md.

## What it found, 30 November

142 engines and twins. 72 repositories cited, and all 72 exist.

| | Count | Meaning |
| --- | ---: | --- |
| backed | 60 | says open or partly open, cites a repository that exists |
| cited | 2 | cites a repository without saying it is open |
| unbacked | 23 | says open or partly open, cites no repository |
| none | 57 | closed, unknown or unstated, no repository |

Reading it:

- **The 23 unbacked** are mostly well-known open projects whose entry
  never linked the code: SUMO, MATSim, PyPSA, OpenFOAM, InVEST, GCAM,
  PALM, CliMA, HELICS, UrbanSim. The repair is to find each repository and
  cite it. A few may turn out not to be open in the sense claimed
  (Google Flood Hub, WeatherNext and Earth-2, AlphaEarth, the Boston 3D
  model are marked "partly").
- **Engines with none** (34) are in the main commercial products marked
  closed, which is an honest state. Seven are marked unknown and need a
  look: DSSAT, MethaNet, En-ROADS, GRAL, Delft3D, the National Water
  Model, Laxmi, GNOME.
- **Twins are the weak shelf.** 23 of 28 cite no repository, and 20 of
  those say "unknown" about their source. The shelf's own claim is that
  these models exist. For most, the wiki cannot at present point a reader
  to anything they could run or inspect. Each needs the four questions
  answered, and some may not survive them.

## Limits of the tool

- It checks that a repository exists, not that it holds what the entry
  says, is maintained, or can be run.
- It only looks at engines and twins. Data sources, platforms and capture
  tools make similar claims.
- It reads `open.source`. Twenty-five entries elsewhere carry a stray
  value there from the October import ("openai-linkedin-scrape"), which
  is a data fault to clear.
- An open thing with no public git repository (a download page, a
  package index) counts as unbacked.

## Next, in order

1. Twins: answer the four questions for each of the 23, from its own
   pages. Mark each as running and inspectable, running and closed, or
   announced only. Move the last kind off the shelf or label it.
2. Cite repositories for the 23 unbacked engines.
3. Extend the tool to data sources and platforms, and show its counts on
   the status page.
