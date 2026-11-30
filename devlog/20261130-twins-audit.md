# The Twins shelf, checked entry by entry

30 November 2026. Claude, in a cloud session.

Anselm, after the first census: "That's probably the most important thing
we can do - try to assess if claims are real. It's so critical that our
wiki is a real resource - not a resource simply mirroring fake statements
on the net."

## Method

Four research agents each took seven twins. For each entry they read the
file, opened its homepage and sources, looked for a viewer, documentation,
code and data, and answered five questions with a URL and a short
quotation for every answer: can it be seen or run; is the method written
down; is the code public; is the data public; has a result been used for
a decision. They were told that "not found" was a good answer and to use
nothing from memory. Bay Area UrbanSim was checked by Claude directly.
`twins/bay-layers`, Anselm's own, was not checked.

Before any finding was written into an entry, Claude confirmed that each
repository reported exists (`git ls-remote`) and matched a sample of five
or six quotations per batch against the live pages. All sampled
quotations matched. The remaining quotations were not rechecked.

No page could be watched rendering: "the viewer answers" means the server
returned the application, not that a scene was seen.

## Where the result lives

Each entry has an `evidence` block in its frontmatter (verdict, kind,
runs, method, code, data, used, independent, checked, note), shown on its
page as "What we could check" and on the shelf list as a line under each
card. `node tools/evidence.js` prints the tally.

## Result, 29 entries

| Verdict | Count | Entries |
| --- | ---: | --- |
| Can be seen or run, and code or data can be had | 14 | 3D Amsterdam, 3D Rotterdam, Boston, Zürich, NSW, Helsinki and Bologna (Helsinki only), Chesapeake CAST, eReefs, Dangermond, Crane Radar, Valdrada (New York), BioDT, Destination Earth, EDITO |
| Code can be read, nothing runs in public | 2 | DT-GEO, Bay Area UrbanSim |
| Runs, closed | 2 | CReDO, Tees Valley |
| Described by its makers only | 9 | Virtual Singapore, Digital Reefs, Moorea IDEA, WANSEC, COBALT, Rancho Cordova, Gran Chaco drone trial, Tuvalu, EU TerraTwin |
| Could not be determined | 2 | Iliad, UrbanAIR |

## What it showed

- Five city entries are 3D datasets with viewers. Nothing found simulates
  the city forward. They are real and open and are not models.
- The entries that are forward models a reader can inspect are few:
  Chesapeake CAST, eReefs, Crane Radar, Valdrada, BioDT's prototypes,
  Destination Earth behind an application. A named decision by someone
  other than the maker was found for CAST alone (the EPA's evaluation of
  Maryland), and the EPA is a partner in that programme.
- eReefs stopped its daily runs in January 2024. The entry said
  operational.
- The Tees Valley saving of 13.7 per cent is the twin's own estimate of
  the counterfactual, by the vendor's wording. The entry reported it as a
  result.
- Digital Reefs presents itself as public infrastructure; its report to
  its funder lists patents, a commercial licence and a start-up.
- WANSEC and the Gran Chaco trial are field projects from the October
  import and are not models.
- Two finished European projects (DT-GEO, Iliad) were described in the
  present tense.

## Corrected in entry text

eReefs (status and the sentence on current conditions), Tees Valley (the
14 per cent), Rancho Cordova (description and status), Virtual Singapore
(status), Zürich (licence is CC0), Moorea (description says planned),
Valdrada (version and size), and the shelf's own introduction and
description.

## Not yet done

- Other contradictions listed in the evidence notes: DT-GEO and Iliad
  tense and end dates, TerraTwin's new site and pilots, BioDT's licences,
  CReDO's public 2022 code and its changed name, Bologna's partners and
  date, Dangermond's layer count, Tuvalu's lidar date.
- `helsinki-bologna` should be two entries.
- `open.source` still says unknown on entries where the audit found code.
- Engines: 23 say open and cite no repository.
- Data sources, platforms and capture tools have not been looked at.

## For Anselm to decide

1. The nine described by their makers only: remove, or keep on a labelled
   list of things announced.
2. The five 3D city datasets: stay on this shelf with their label, or move
   to Data sources.
3. WANSEC and the Gran Chaco trial: remove or refile.
4. Whether the shelf should be renamed, since "Notable twins" now holds
   things that are neither notable nor twins.
