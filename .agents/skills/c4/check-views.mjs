import { readFileSync } from 'node:fs'
import { isDeepStrictEqual as equal } from 'node:util'

const [base, current, ...changes] = process.argv.slice(2)
if (!current || changes.some(arg => !/^[+-].+/.test(arg))) {
  console.error('Usage: node check-views.mjs before.json after.json [+newView] [-removedView]')
  process.exit(2)
}

function load(path) {
  const model = JSON.parse(readFileSync(path, 'utf8'))
  if (!model.views || !model.relations || !model.manualLayouts) {
    throw new Error(`Expected a LikeC4 layouted JSON export: ${path}`)
  }
  return model
}

const before = load(base)
const after = load(current)
if (before.projectId !== after.projectId) throw new Error('Different LikeC4 projects')
function flag(message) {
  console.error(message)
  process.exitCode = 1
}

const expected = new Set(Object.keys(before.views))
for (const change of changes) {
  const id = change.slice(1)
  if (change.startsWith('+')) expected.add(id)
  else expected.delete(id)
}
for (const id of expected) {
  if (!Object.hasOwn(after.views, id)) flag(`${id}: missing view`)
}
for (const [id, view] of Object.entries(after.views)) {
  if (!expected.has(id)) flag(`${id}: unexpected view`)
  for (const edge of view.edges) {
    for (const ref of edge.relations ?? []) {
      if (!Object.hasOwn(after.relations, ref)) flag(`${id}/${edge.id}: unknown relationship ${ref}`)
    }
  }
  if (before.manualLayouts[id] && !after.manualLayouts[id]) flag(`${id}: lost manual layout`)
}

const byId = items => new Map(items.map(item => [item.id, item]))
const geometry = {
  nodes: ['x', 'y', 'width', 'height'],
  edges: ['points', 'controlPoints', 'labelBBox']
}
for (const [id, saved] of Object.entries(after.manualLayouts)) {
  const view = after.views[id]
  if (!view) {
    flag(`${id}: orphaned layout`)
    continue
  }
  for (const [kind, fields] of Object.entries(geometry)) {
    const live = byId(view[kind])
    const previous = byId(before.manualLayouts[id]?.[kind] ?? [])
    for (const item of saved[kind]) {
      const key = `${id}/${item.id}`
      const actual = live.get(item.id)
      if (!actual) {
        flag(`${key}: stale layout entry`)
        continue
      }
      live.delete(item.id)
      if (kind === 'edges' && (item.source !== actual.source || item.target !== actual.target ||
          !equal([...(item.relations ?? [])].sort(), [...(actual.relations ?? [])].sort()))) {
        flag(`${key}: stale relationship mapping`)
      }
      const old = previous.get(item.id)
      if (old && fields.some(field => !equal(item[field], old[field]))) flag(`${key}: manual geometry changed`)
    }
    for (const key of live.keys()) flag(`${id}/${key}: missing layout entry`)
  }
}
if (!process.exitCode) console.log(`Checked ${expected.size} views and ${Object.keys(after.manualLayouts).length} saved layouts.`)
