// Is there a there there? For every engine and twin, find the source repositories the entry cites
// (GitHub, GitLab, Codeberg, Bitbucket) and ask each one whether it exists, with `git ls-remote`.
// Reports, per entry: backed (says open source and cites a repository that answers), unbacked (says
// open or partly open and cites no repository), broken (cites a repository that does not answer),
// or not claimed (closed, unknown or unstated, and no repository). A census for a person to act on;
// it changes no entry. The rule it serves is in devlog/20261015-principles.md, "Real examples".
// Usage: node tools/evidence.js [--only shelf,shelf] [--json] [--list backed|unbacked|broken|none]
// Needs git and network access. Takes a minute or two.
import fs from 'node:fs'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { openStore } from '../packages/knowledge/index.js'

const args = process.argv.slice(2)
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null }
const only = (flag('--only') || 'engines,twins').split(',')
const store = await openStore('data')
const entries = store.entities.filter((e) => only.includes(e.id.split('/')[0]) && !e.section && (e.tool || e.twin))

const HOSTS = /https?:\/\/(?:www\.)?(github\.com|raw\.githubusercontent\.com|gitlab\.com|codeberg\.org|bitbucket\.org)\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/g
const NOT_REPOS = new Set(['wiki', 'orgs', 'sponsors', 'topics', 'features', 'about', 'search', 'collections'])
const reposOf = (e) => {
  const text = fs.readFileSync(path.join('data', e.file), 'utf8')
  const found = new Set()
  for (const m of text.matchAll(HOSTS)) if (!NOT_REPOS.has(m[2])) found.add(`https://${m[1] === 'raw.githubusercontent.com' ? 'github.com' : m[1]}/${m[2]}/${m[3].replace(/\.git$/, '').replace(/[.)]+$/, '')}`)
  return [...found]
}
const probe = (url) => new Promise((done) => execFile('git', ['ls-remote', url, 'HEAD'], { timeout: 20000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }, (err, out) => done(!err && /\bHEAD\b/.test(out))))

const urls = [...new Set(entries.flatMap(reposOf))]
const alive = new Map()
for (let i = 0; i < urls.length; i += 8) await Promise.all(urls.slice(i, i + 8).map(async (u) => alive.set(u, await probe(u))))

const rows = entries.map((e) => {
  const repos = reposOf(e), ok = repos.filter((u) => alive.get(u)), dead = repos.filter((u) => !alive.get(u))
  const says = String(e.open?.source ?? 'unstated')
  const claims = /^(open|partly|partial|yes)$/.test(says)
  const verdict = ok.length ? (claims ? 'backed' : 'cited') : dead.length ? 'broken' : claims ? 'unbacked' : 'none'
  return { id: e.id, label: e.about.label, says, verdict, ok, dead }
})
if (args.includes('--json')) { console.log(JSON.stringify(rows, null, 1)); process.exit(0) }
const of = (v) => rows.filter((r) => r.verdict === v)
console.log(`evidence: ${rows.length} engines and twins, ${urls.length} repositories cited, ${[...alive.values()].filter(Boolean).length} answer`)
console.log(`  backed    ${String(of('backed').length).padStart(3)}  says open or partly open, and cites a repository that answers`)
console.log(`  cited     ${String(of('cited').length).padStart(3)}  cites a repository that answers, without saying it is open`)
console.log(`  unbacked  ${String(of('unbacked').length).padStart(3)}  says open or partly open, and cites no repository`)
console.log(`  broken    ${String(of('broken').length).padStart(3)}  every repository it cites fails to answer`)
console.log(`  none      ${String(of('none').length).padStart(3)}  closed, unknown or unstated, and no repository`)
const verdicts = {}
for (const e of entries) if (e.evidence?.verdict) verdicts[e.evidence.verdict] = (verdicts[e.evidence.verdict] || 0) + 1
const audited = entries.filter((e) => e.evidence).length
console.log(`\nchecked by a reader against the five questions: ${audited} of ${rows.length}` + (audited ? '  (' + Object.entries(verdicts).map(([k, n]) => `${k} ${n}`).join(', ') + ')' : ''))
const list = flag('--list')
for (const v of list ? [list] : ['unbacked', 'broken']) {
  console.log(`\n${v}:`)
  for (const r of of(v)) console.log(`  ${r.id}  (source: ${r.says})${r.dead.length ? '  ' + r.dead.join(' ') : ''}`)
}
const partDead = rows.filter((r) => r.ok.length && r.dead.length)
if (partDead.length && !list) { console.log('\nsome cited repositories fail to answer:'); for (const r of partDead) console.log(`  ${r.id}  ${r.dead.join(' ')}`) }
