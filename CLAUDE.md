# digitaltwin-wiki (folder: twin-compendium)

Project-specific orientation only. House policy (devlog, git, UX, writing,
deploy) comes from the harness and is not repeated here.

## What this is

A free, open reference for people who build digital twins of places (cities,
watersheds, regions): a catalogue of tools and techniques, a playbook for
building one, worked cases and reusable material, readable by people and by
their LLMs. Intended as a civic good for practitioners, not a sales site.
Seeded from Anselm's survey draft at
https://digital-twins-survey.anselm52491.chatgpt.site. Staging at
https://digitaltwins.wiki; the plan of record is `devlog/20261015-do-over-plan.md`.

Three things Anselm said on 2026-10-18 that shape every choice here:

1. It is an evergreen site of real resources real people can use to build
   models of their own issues; some readers are not technical. It showcases
   best practices and illuminates the space; it does not try to cover every
   mention.
2. The space is too big for a person to track, so external news (the
   scanner, the inbox) is fuel for the wiki, not the product.
3. "Digital twin" is his shorthand for models and simulations of places in
   general. Do not fixate on the phrase in web copy, labels or searches.

## Where things are

- Code: this folder. Repo: `anselm/digitaltwin-wiki` (renamed from twin-compendium on 2026-10-18; the local folder keeps the old name).
- Principles, the bar an entry must clear, and how to write one:
  `devlog/20261015-principles.md`. Who the site is for, as stories:
  `devlog/20261018-patrons.md`. The data model:
  `devlog/20261015-data-design.md`. Read them before writing or promoting
  anything. There is no `meta/` folder; thinking goes in dated devlog
  entries, revised in place.
- Devlog: `devlog/` (dated entries; read the tail first).
- Deploy: see `project.toml`.

## Voice

Writing guidance is not set in this project. It comes from the harness
writing skill (`~/projects/2026/harness/claude/skills/writing-style/SKILL.md`),
which is the one place for it (Anselm, 2026-11-12).

The site's voice: a reference written by people who use the tools. Entries
describe and take no side. The few position pages on the About shelf state
the site's view once, give evidence, and concede what is true in the opposing
case.

`data/about/style.md` (/about/style/) is a short public description of that
voice and holds no rules (reduced 2026-11-12). `tools/tells.js` was written
before the guidance was consolidated and is not the standard. It still runs
inside `npm run after` and the status page as a census, and its voice rows
flag sentences the current guidance allows. Anselm will revisit it.

## Tools, and when to run them

Policy (Anselm, 2026-10-23): the site keeps a set of rerunnable tools, and
anyone changing it, person or agent, uses them rather than doing the chore
by hand. After changing or adding entries, run `npm run after` (the corpus
check, then a count of prose tells in each changed entry and how it will
look as a shared card) and fix what the corpus check and the card raise
before committing. The tell count is a census, not a gate. Every tool is in
`tools/` with its usage in the first lines:

- `npm run check`: the corpus check (frontmatter, relations, links that go nowhere).
- `npm run after [files]`: the after-edit pass above.
- `node tools/tells.js [--file f]`: a census of machine-prose tells, site-wide or for one entry. Not the standard for prose; see Voice above.
- `npm run share`: preview cards for every page and Vitals series, sitemap.xml, robots.txt; reports pages that will share poorly (`SHARE_REPORT=1` lists them). The build runs it.
- `npm run vitals`: refetch the Vitals series. The deploy runs it.
- `node tools/dates.js`: when each entry was first written and last changed, from the git history; every page shows them under its title with who worked on it. The build and the deploy run it. Who worked on a page follows from `provenance.origin` and `provenance.author`, or is named outright in `provenance.by`.
- `node tools/fetch-depictions.js`: a picture for entries without one, from the maker's own page.
- `node tools/coverage.js`: someone else's list against our entries.
- `node tools/evidence.js`: for every engine and twin, whether it cites a source repository and whether that repository exists. The bar it serves (Anselm, 2026-11-30: real examples, backed by real repositories; sober, concrete) is in the principles entry under "Real examples".
- `node tools/scan.js`: new items from known sources into `inbox/`.
- `deploy/pages-build.sh`: what the publish workflow runs; `deploy/deploy.sh` is the old rsync to the exe.dev VM, kept until the VM is stopped.

Status and priorities are shown at `/todo/` (in the New group of the
navigation, kept out of search); open items live in `todo.md`, which
that page also shows.

## Project-specific facts

- No redirects (Anselm, 2026-10-24: "its ok to hard switch over still -
  lets get it right before it is popular"). When an entry or shelf moves,
  move it and rewrite the links; do not leave a stub at the old address.
- The site is non-commercial forever (Anselm, 2026-10-26: "digitaltwins.wiki is non commercial forever - we can use images"). Non-commercial licences such as CC BY-NC are fine for pictures and data; carry the attribution in `about.depiction_credit`, which renders under the picture.
- The Sensory landscape domain (`sensory`) is what people sense in a place:
  sound, noise, light, air. It is not sensors, machine vision, 3D capture
  or scene formats; those are `places` (or the domain of what they look at).
  The 2026-10-17 LinkedIn import read it as "sensing" and misfiled sixteen
  entries, corrected 2026-10-24.

(APIs, credentials locations, quirks, anything a fresh session must know that
is not derivable from the code)

## In a cloud session (since 2026-11-21)

This repo is worked on in Claude Code cloud sessions, where the harness at
`~/projects/2026/harness` does not exist. The house skills are installed into
`.claude/skills/` at session start by the environment's setup script from the
public repo github.com/anselm/house-skills (gitignored here; the harness stays
the source). Start sessions in the cloud environment named `digitaltwin-wiki` (made 2026-11-24: open network, skills and `npm ci` in its setup script); a push to main publishes the site: `.github/workflows/publish.yml` builds it and uploads it to Cloudflare Pages, which has served digitaltwins.wiki since 2026-11-26, so no ssh is needed anywhere. Durable thinking goes in dated `devlog/` entries. Never invent a
fact, date, URL or title; say "I guessed" when you guessed. Commit often; a
push is a deploy on several of Anselm's sites, so push only when he says.
Keys are not in the repo: in the cloud they are network secrets on the
environment; on the production VM they are in its own .env.
