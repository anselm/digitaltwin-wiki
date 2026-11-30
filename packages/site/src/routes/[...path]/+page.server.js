import fs from 'node:fs'
import { error } from '@sveltejs/kit'
import { store, html, viewOf, card, domainCards, news } from '$lib/store.server.js'
import { charts, W, H, P } from '$lib/vitals.server.js'

export const prerender = true
export const entries = () => [...store.entities.map((e) => ({ path: e.id })), ...charts().map((v) => ({ path: `vitals/${v.id}` }))]

// What a page offers when it is shared as a link: its own preview card (written by tools/share.js) and its address.
const share = (path, card, alt) => ({ url: `/${path ? path + '/' : ''}`, image: `/cards/${card}.png`, alt })

// Relative time at build time; the site is rebuilt on every deploy.
function ago(d) {
  if (!d) return ''
  const days = Math.round((Date.now() - new Date(d).getTime()) / 864e5)
  if (days < 1) return 'today'
  if (days < 14) return `${days} day${days === 1 ? '' : 's'} ago`
  if (days < 60) return `${Math.round(days / 7)} weeks ago`
  if (days < 365) return `${Math.round(days / 30)} months ago`
  return `${Math.round(days / 365)} years ago`
}
// When an entry was first written and last changed (tools/dates.js, from the git history), and who worked on it.
const dates = fs.existsSync('static/dates.json') ? JSON.parse(fs.readFileSync('static/dates.json', 'utf8')) : {}
const day = (d) => (d ? new Date(`${String(d).slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '')
// provenance.by names the people and models outright; otherwise it follows from the author and the origin.
function workedOn(p = {}) {
  if (p.by) return [].concat(p.by).join(', ')
  if (p.author) return p.author
  if (p.origin === 'agent' || p.origin === 'machine') return 'Claude (AI)'
  if (p.origin === 'survey') return 'Anselm Hook (survey draft), Claude (AI)'
  if (p.origin === 'human') return 'Anselm Hook'
  return ''
}
function stamp(e) {
  const d = dates[e.id] || {}
  const made = String(e.provenance?.created || '').slice(0, 10)
  const created = made && (!d.created || made < d.created) ? made : d.created
  return { by: workedOn(e.provenance), created: day(created), changed: d.changed && d.changed !== created ? day(d.changed) : '' }
}
// The same two dates as ISO days, for the page head (structured data, article:published_time, citation tags).
function isoStamp(e) {
  const d = dates[e.id] || {}
  const made = String(e.provenance?.created || '').slice(0, 10)
  const published = made && (!d.created || made < d.created) ? made : d.created || ''
  return { published, modified: d.changed || published }
}
// A description short enough for a search result or a card: whole sentences up to about 200 characters, else cut at a word.
function brief(text, max = 200) {
  const t = String(text || '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const head = t.slice(0, max + 1)
  const stop = Math.max(head.lastIndexOf('. '), head.lastIndexOf('? '))
  if (stop >= 90) return head.slice(0, stop + 1)
  return head.slice(0, head.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '') + '…'
}
// What the page head says about the page beyond its title: dates, who wrote it, where it sits, and the work it describes if it describes one.
function headOf(e, id, view) {
  // People named on the page are its authors; a page written by a model alone is credited to the wiki.
  const named = e.provenance?.by ? [].concat(e.provenance.by).join(', ').split(/,\s*/) : e.provenance?.origin === 'human' ? [e.provenance.author || 'Anselm Hook'] : []
  const people = named.map((n) => n.trim()).filter((n) => n && !/\(AI\)/.test(n))
  // The trail from the home page: the shelf, then the subfolder if the entry sits in one.
  const parts = id.split('/')
  const trail = parts.slice(0, -1).map((_, i) => store.get(parts.slice(0, i + 1).join('/'))).filter((p) => p?.section).map((p) => ({ label: p.about.label, url: `/${p.id}/` }))
  const a = e.article
  const work = a?.url && !String(a.url).startsWith('/') ? { url: a.url, authors: a.authors || [], published: a.published ? String(a.published).slice(0, 10) : '', publisher: a.publisher || '' } : null
  return { ...isoStamp(e), people, kind: view === 'home' ? 'home' : e.section ? 'shelf' : 'page', trail, work }
}
// What was checked about an entry's claim to exist (devlog/20261015-principles.md, "Real examples"): five questions, each
// answered yes, partly, no or unknown with a sentence, and a verdict. Shown on the page under its openness.
const VERDICTS = { inspectable: 'Can be seen or run, and its code or data can be had', 'running-closed': 'Runs, but its code and data are not public', 'code-only': 'Nothing runs in public, but its code can be read', announced: 'Described by its makers; nothing found that a reader can open', ended: 'Existed and is no longer available', undetermined: 'Could not be determined' }
const ASKED = [['runs', 'Can it be seen or run?'], ['method', 'Is the method written down?'], ['code', 'Is the code public?'], ['data', 'Is the data public?'], ['used', 'Has a result been used?'], ['independent', 'Is there an independent account?']]
function evidenceOf(e) {
  const v = e.evidence
  if (!v) return null
  const rows = ASKED.filter(([k]) => v[k]).map(([k, q]) => { const m = String(v[k]).match(/^(yes|partly|no|unknown)\b[:.,]?\s*(.*)$/is); return { q, answer: m ? m[1].toLowerCase() : '', text: (m ? m[2] : String(v[k])).replace(/^./, (ch) => ch.toUpperCase()) } })
  return { verdict: VERDICTS[v.verdict] || v.verdict || '', key: v.verdict || '', kind: v.kind || '', rows, checked: day(v.checked), note: v.note || '' }
}
const kindLabel = (k) => ({ datasource: 'data source', twin: 'digital twin', video: 'video channel' })[k] || k
const plural = (k) => ({ story: 'stories', 'data source': 'data sources' })[k] || `${k}s`

export function load({ params }) {
  const id = (params.path || '').replace(/\/$/, '')
  const e = store.get(id)
  // One Vitals series on a page of its own, so it can be linked and shared as a card.
  const series = !e && id.match(/^vitals\/([a-z0-9-]+)$/)?.[1]
  if (series) {
    const v = charts([series]).find((c) => c.id === series)
    if (!v) error(404, 'No such series')
    const r = v.preliminary || v.latest
    const description = v.kind === 'thresholds' ? `Global warming is ${r.value} °C; ${r.date} of the tipping elements in Armstrong McKay et al. (2022). Each bar runs from the minimum to the maximum estimated threshold.` : r ? `${r.value} ${v.unit} on ${r.date}${v.preliminary ? ' (preliminary)' : ''}${r.anomaly != null ? `, ${r.anomaly > 0 ? '+' : ''}${r.anomaly} ${v.unit} against ${v.baselineName}` : ''}. ${v.source.split(',')[0]}, refreshed at every deploy.` : v.source
    return { view: 'vitals', id, label: v.title, description, brief: brief(description), content: '', status: 'public', tags: [], single: true, vitals: [v], dims: { W, H, P }, share: share(id, `vitals/${series}`, `${v.title}: a chart of the series with the latest reading`) }
  }
  if (!e) error(404, 'No such entry')
  if (e.redirect) return { view: 'redirect', to: `/${e.redirect.to}` }
  const view = viewOf(e)
  const base = { view, id, label: e.about.label, description: e.about.description || '', brief: brief(e.about.summary || e.about.description), head: headOf(e, id, view), content: html(e.content), status: e.provenance?.status || 'draft', tags: e.about.tags || [], share: share(id, id || 'index', `${e.about.label}: the page's title and summary`) }
  const domains = domainCards()
  const chips = (e) => (e.domains || []).map((d) => domains.find((x) => x.short === d)).filter(Boolean)
  const line = (e) => ({ ...card(e), chips: chips(e), ago: ago(e.provenance?.updated || e.provenance?.created) })

  if (view === 'home') {
    // The figure is an entry of its own; the home only borrows its still and links back to it.
    const b = e.figure && store.get(e.figure.entry)
    const figure = b ? { src: e.figure.src, full: e.figure.full || null, repo: e.figure.repo || null, posters: e.figure.posters || null, credit: e.figure.credit || '', url: card(b).url, label: b.about.label, poster: b.about.depiction ? `/${b.dir ? b.dir + '/' : ''}${b.about.depiction}` : null } : null
    return { ...base, aliases: e.about.aliases || [], figure,
      recent: store.recent(12).filter((r) => r.id && !r.section && !('domain' in r)).slice(0, 8).map(line),
      sections: store.children('').filter((s) => s.section && s.section.nav !== false).sort((a, b) => a.section.order - b.section.order).map((s) => ({ ...card(s), area: s.section.area || 'resources', count: s.about.view === 'recent' ? 0 : s.about.view === 'news' ? news().length : s.about.view === 'tagged' ? store.find({ tag: s.section.tag }).length : store.descendants(s.id).filter((d) => !d.redirect && !d.section).length })),
      areas: [['new', 'New'], ['practice', 'Practice'], ['technologies', 'Technologies'], ['theory', 'Theory'], ['resources', 'Resources']],
      domains: domains.map((d) => ({ ...d, count: store.find({ domain: d.short }).length })) }
  }
  // The working status: computed at build by tools/status.js, plus the project's own todo.md.
  if (view === 'admin') {
    const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null)
    const st = read('static/status.json'), todo = read('../../todo.md')
    return { ...base, status: st ? JSON.parse(st) : null, todo: todo ? html(todo.replace(/^# .*\n/, '')) : '' }
  }
  if (view === 'vitals') return { ...base, vitals: charts(e.vitals?.series || []), dims: { W, H, P } }
  if (view === 'list') {
    // Guides read in stage order; engines are shelved by the task a guest is trying to do (tool.group).
    // A large shelf is split on disk into subfolders, each with a page of its own (an index.md carrying `section`).
    // The shelf still lists every entry beneath it, and names its subfolders above the list.
    const folders = store.children(id).filter((c) => c.section)
    const kids = (folders.length ? store.descendants(id).filter((c) => !c.section) : store.children(id)).filter((c) => !c.redirect)
    const folderOf = (c) => folders.find((f) => c.id.startsWith(f.id + '/'))?.about.label || (folders.length ? 'General' : null)
    base.folders = folders.map((f) => ({ label: f.about.label, url: card(f).url, count: store.descendants(f.id).filter((d) => !d.redirect && !d.section).length }))
    const staged = kids.every((c) => c.guide?.stage !== undefined)
    const mixed = new Set(kids.map((c) => store.kindsOf(c)[0])).size > 1
    const items = (staged ? [...kids].sort((a, b) => a.guide.stage - b.guide.stage) : kids).map((c) => ({ ...card(c), chips: chips(c), checked: c.evidence?.verdict ? (VERDICTS[c.evidence.verdict] || c.evidence.verdict).replace(/^./, (ch) => ch.toLowerCase()) : null, group: c.tool?.group || c.about?.group || folderOf(c) || (mixed ? plural(kindLabel(store.kindsOf(c)[0] || 'entry')).replace(/^./, (ch) => ch.toUpperCase()) : null) }))
    // Articles are shelved by standing (article.tier, set from evidence in devlog/20261104-articles-by-standing.md); within a band, newest first.
    // Anything on the shelf that is not an article (a guide) comes first, under its own kind.
    if (kids.some((c) => c.article?.tier)) {
      const bands = [[1, 'Essential'], [2, 'Solid'], [3, 'Of note'], [4, 'Marginal'], [undefined, 'Not yet scored']]
      const newest = (a, b) => String(kids[items.indexOf(b)].article.published || '').localeCompare(String(kids[items.indexOf(a)].article.published || ''))
      const others = [...new Set(kids.filter((c) => !c.article).map((c) => store.kindsOf(c)[0] || 'entry'))].map((k) => ({ label: plural(kindLabel(k)).replace(/^./, (ch) => ch.toUpperCase()), items: items.filter((_, i) => !kids[i].article && (store.kindsOf(kids[i])[0] || 'entry') === k) }))
      const groups = [...others, ...bands.map(([t, label]) => ({ label, items: items.filter((_, i) => kids[i].article && kids[i].article.tier === t).sort(newest) }))].filter((g) => g.items.length)
      return { ...base, items, groups }
    }
    // News reads newest first, by the date each story was published.
    if (kids.length && kids.every((c) => c.article?.published)) {
      const by = [...kids].sort((a, b) => String(b.article.published).localeCompare(String(a.article.published)))
      return { ...base, items: by.map((c) => items[kids.indexOf(c)]), groups: null }
    }
    // Events split at build time into what is still ahead (soonest first) and what has passed (latest first); ends is the last day or the deadline.
    if (kids.length && kids.every((c) => c.event)) {
      const today = new Date().toISOString().slice(0, 10)
      const when = (c) => String(c.event.ends || c.event.starts || '')
      const pick = (f, dir) => kids.filter(f).sort((a, b) => dir * when(a).localeCompare(when(b))).map((c) => items[kids.indexOf(c)])
      const groups = [{ label: 'Upcoming', items: pick((c) => when(c) >= today, 1) }, { label: 'Past', items: pick((c) => when(c) && when(c) < today, -1) }, { label: 'Undated', items: pick((c) => !when(c), 1) }].filter((g) => g.items.length)
      return { ...base, items, groups }
    }
    // Twins and scenarios are also laid out on two axes: how soon the answer is needed (pace) against the area covered
    // (twin.reach, scenario.scale), with the role of the model as a mark. Set per entry; devlog/20261116-pace-reach-role.md.
    const grid = (block, hypothetical) => {
      const reach = [['community', 'Local'], ['bioregion', 'Bioregional'], ['world', 'Global']], pace = [['slow', 'Slow: seasons to decades'], ['both', 'Slow and fast'], ['fast', 'Fast: hours to weeks']]
      const mark = { operations: '●', argument: '○', both: '◐' }
      const at = (c) => block(c).reach || block(c).scale
      if (!kids.every((c) => block(c)?.pace && reach.some(([r]) => r === at(c)))) return null
      return { cols: reach.map(([, l]) => l), legend: hypothetical ? '● a model here would run something  ○ it would be used to argue a case  ◐ both' : '● used to run something  ○ used to argue a case  ◐ both',
        rows: pace.map(([pk, label]) => ({ label, cells: reach.map(([rk]) => kids.map((c, i) => ({ c, i })).filter(({ c }) => block(c).pace === pk && at(c) === rk).map(({ c, i }) => ({ url: items[i].url, label: items[i].label, mark: mark[block(c).role] || '' }))) })).filter((r) => r.cells.some((x) => x.length)) }
    }
    // Scenarios run along a continuum of scale, so they are shelved world first, then bioregion, then community.
    if (kids.length && kids.every((c) => c.scenario)) {
      const scales = [['world', 'World scale'], ['bioregion', 'Bioregional'], ['community', 'Local community']]
      const groups = [...scales, [undefined, 'Other']].map(([k, label]) => ({ label, items: items.filter((_, i) => (scales.some(([s]) => s === kids[i].scenario.scale) ? kids[i].scenario.scale : undefined) === k) })).filter((g) => g.items.length)
      return { ...base, items, groups, grid: grid((c) => c.scenario, true) }
    }
    // Engines and twins are shelved by standing (tool.tier or twin.tier, set from evidence in devlog/20261101-engines-by-standing.md); within a tier, entries on the same subject sit together.
    const tierOf = (c) => c.tool?.tier || c.twin?.tier
    if (kids.length && kids.every(tierOf)) {
      const tiers = kids.every((c) => c.twin)
        ? [[1, 'Running and relied on'], [2, 'Running'], [3, 'Pilot or prototype'], [4, 'Ended, dormant or other']]
        : [[1, 'Widely used'], [2, 'Specialist'], [3, 'New or unproven'], [4, 'Research, dormant or closed']]
      const order = (i) => String(kids[i].tool?.group || kids[i].twin?.scale || '') + ' ' + items[i].label
      const groups = tiers.map(([t, label]) => ({ label, items: items.filter((_, i) => tierOf(kids[i]) === t).sort((a, b) => order(items.indexOf(a)).localeCompare(order(items.indexOf(b)))) })).filter((g) => g.items.length)
      return { ...base, items, groups, grid: kids.every((c) => c.twin) ? grid((c) => c.twin, false) : null }
    }
    // A shelf groups itself when every entry names a group of its own (tool.group or about.group), or when it is long and most do.
    const own = kids.every((c) => c.tool?.group || c.about?.group)
    const grouped = own || (items.length > 12 && items.filter((i) => i.group).length > items.length / 2)
    const groups = grouped ? [...new Set(items.map((i) => i.group || 'Other'))].sort((a, b) => (a === 'Other') - (b === 'Other') || a.localeCompare(b)).map((g) => ({ label: g, items: items.filter((i) => (i.group || 'Other') === g) })) : null
    return { ...base, items, groups, grid: kids.length && kids.every((c) => c.twin) ? grid((c) => c.twin, false) : null }
  }
  if (view === 'news') {
    const month = (d) => { const [y, m] = String(d).split('-'); return m ? new Date(Date.UTC(+y, +m - 1, 1)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : y }
    const items = news().map((e) => ({ ...line(e), group: month(e.article.published) }))
    const groups = [...new Set(items.map((i) => i.group))].map((g) => ({ label: g, items: items.filter((i) => i.group === g) }))
    return { ...base, items, groups }
  }
  if (view === 'recent') return { ...base, items: store.recent(50).filter((r) => r.id && !r.section && !('domain' in r)).map(line) }
  if (view === 'domains') return { ...base, domains: domains.map((d) => ({ ...d, count: store.find({ domain: d.short }).length })) }
  // A shelf that gathers entries from across the store by one tag, without moving them: section.tag names it.
  if (view === 'tagged') {
    const order = ['term', 'question', 'article', 'tool', 'person']
    const groups = {}
    for (const it of store.find({ tag: e.section.tag }).filter((x) => x.id !== id)) { const k = store.kindsOf(it)[0] || 'entry'; (groups[k] ||= []).push({ ...card(it), chips: chips(it) }) }
    const rank = (k) => (order.indexOf(k) + 1 || order.length + 1)
    // A tagged shelf made up wholly of dated pieces (Observations) reads newest first, by the year each was published.
    const tagged = store.find({ tag: e.section.tag }).filter((x) => x.id !== id)
    if (tagged.length && tagged.every((x) => x.article?.published)) {
      const by = [...tagged].sort((a, b) => String(b.article.published).localeCompare(String(a.article.published)))
      const years = [...new Set(by.map((x) => String(x.article.published).slice(0, 4)))]
      return { ...base, groups: years.map((y) => ({ label: y, items: by.filter((x) => String(x.article.published).slice(0, 4) === y).map((x) => ({ ...card(x), chips: chips(x) })) })) }
    }
    return { ...base, groups: Object.entries(groups).sort(([a], [b]) => rank(a) - rank(b)).map(([k, items]) => ({ label: plural(kindLabel(k)).replace(/^./, (ch) => ch.toUpperCase()), items })) }
  }
  if (view === 'domain') {
    const short = id.split('/').pop()
    const items = store.find({ domain: short })
    const groups = {}
    for (const it of items) { const k = store.kindsOf(it)[0] || 'entry'; (groups[k] ||= []).push({ ...card(it), chips: chips(it) }) }
    return { ...base, colour: e.domain.colour, symbol: e.domain.symbol, credit: e.domain.credit, depiction: `/${e.dir}/${e.about.depiction}`, groups: Object.entries(groups).map(([k, items]) => ({ label: plural(kindLabel(k)), items })) }
  }
  // prose and flow: the entry itself, its kind fields, relations and provenance
  const kinds = store.kindsOf(e).map((k) => ({ label: kindLabel(k), fields: Object.entries(e[k] || {}).filter(([f, v]) => v !== undefined && v !== null && v !== '' && !['steps', 'start', 'end', 'order'].includes(f)).map(([f, v]) => ({ field: f.replace(/_/g, ' '), value: Array.isArray(v) ? v.join(', ') : String(v), url: /^(https?:|\/)/.test(String(v)) ? String(v) : null })) }))  // a root-relative value, such as a file kept beside the entry, links too
  return { ...base, kinds, chips: chips(e), open: e.open || null, evidence: evidenceOf(e), related: store.related(id).map((g) => ({ label: g.label, items: g.items.map((i) => ({ ...card(i.entity), note: i.note })) })),
    stamp: stamp(e), provenance: e.provenance || {}, flow: e.flow || null, depiction: e.about.depiction ? (/^https?:/.test(e.about.depiction) ? e.about.depiction : `/${e.dir ? e.dir + '/' : ''}${e.about.depiction}`) : null, depictionCredit: e.about.depiction_credit || '' }
}
