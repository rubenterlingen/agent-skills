import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { loadModel } from 'likec4:model'
import {
  createCustomization, customizeComponents, DefaultHandles, ElementActions,
  ElementDetailsButtonWithHandler, ElementNode, elementNode, ElementNodeContainer,
  type ElementNodeProps, type LikeC4DiagramProps, ElementShape, useLikeC4ProjectId,
} from 'likec4/react'

const owners = new Set(['class', 'interface', 'abstract', 'record', 'enum'])
const colors = {
  added: 'var(--colors-likec4-diff-added, #218657)',
  removed: 'var(--colors-likec4-diff-removed, #cf4343)',
  modified: 'var(--colors-likec4-diff-modified, #d58415)',
}
type Owner = ElementNodeProps['nodeModel']['element']
type Member = { id: string; title: string; kind: string }
type Row = Member & { change?: keyof typeof colors; previous?: string }

function members(owner: Owner): Member[] {
  return Array.from(owner.children())
    .filter(child => child.kind === 'property' || child.kind === 'method')
    .map(({ id, title, kind }) => ({ id, title, kind }))
}

// In Changes the diagram provides the proposed children, not the removed ones.
// Read the live baseline even on a direct link that never visited As-is.
function useBaseline(id: string, modified: boolean) {
  const project = useLikeC4ProjectId()
  const [baseline, setBaseline] = useState<Member[]>()
  useEffect(() => {
    if (!modified) return
    setBaseline(undefined)
    let active = true
    let unsubscribe: (() => void) | undefined
    loadModel(project).then(({ $likec4model }) => {
      if (!active) return
      unsubscribe = $likec4model.subscribe(model => {
        const owner = model.findElement(id)
        setBaseline(owner ? members(owner) : undefined)
      })
    }).catch(error => {
      if (active) console.error('Could not load the As-is model', error)
    })
    return () => {
      active = false
      unsubscribe?.()
    }
  }, [project, id, modified])
  return modified ? baseline : undefined
}

function uniqueMethods(rows: Member[]) {
  const methods = new Map<string, { row: Member; returnType: string } | null>()
  for (const row of rows) {
    if (row.kind !== 'method') continue
    const match = /^(.+?\(.*\))\s*:\s*(\S.*)$/.exec(row.title)
    if (!match) continue
    const [, signature, returnType] = match
    // A duplicate on either side makes the pairing ambiguous.
    methods.set(signature, methods.has(signature) ? null : { row, returnType: returnType.trim() })
  }
  return methods
}

function compare(current: Member[], before?: Member[]): Row[] {
  if (!before) return current
  const removed = new Set(before.filter(old => !current.some(row => row.id === old.id)))
  const added = new Set(current.filter(row => !before.some(old => old.id === row.id)))
  const previous = new Map<Member, string>()
  const oldMethods = uniqueMethods([...removed])
  for (const [signature, next] of uniqueMethods([...added])) {
    const old = oldMethods.get(signature)
    if (!old || !next || old.returnType === next.returnType) continue
    removed.delete(old.row)
    previous.set(next.row, old.row.title)
  }
  return [
    ...Array.from(removed, row => ({ ...row, change: 'removed' as const })),
    ...current.map((row): Row => {
      if (!added.has(row)) return row
      const old = previous.get(row)
      return old ? { ...row, change: 'modified', previous: old } : { ...row, change: 'added' }
    }),
  ]
}

// Format only the display; keep the original signature for matching and hover.
function umlMethod(title: string) {
  const match = /^([^(]+)\((.*?)\)(?:\s*:\s*(.*))?$/.exec(title)
  if (!match || /[='"]/.test(match[2])) return null
  const parameters: string[] = []
  let depth = 0
  let start = 0
  const args = match[2]
  for (let i = 0; i <= args.length; i++) {
    if (i === args.length || (args[i] === ',' && depth === 0)) {
      const param = args.slice(start, i).trim()
      if (param) {
        const named = /^(.+)\s+(@?[\p{L}_][\p{L}\p{N}_]*)$/u.exec(param)
        parameters.push(named && !param.includes(':') ? `${named[2]}: ${named[1]}` : param)
      }
      start = i + 1
    } else if ('<(['.includes(args[i])) depth++
    else if ('>)]'.includes(args[i])) depth--
  }
  return { name: match[1], parameters, result: match[3] }
}

function MethodSignature({ title, previous }: { title: string; previous?: string }) {
  const line = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLSpanElement>(null)
  const [wrap, setWrap] = useState(false)
  const method = umlMethod(title)
  const old = previous && umlMethod(previous)
  useEffect(() => {
    const container = line.current
    const sample = measure.current
    if (!container || !sample) return
    const observer = new ResizeObserver(() => setWrap(sample.offsetWidth > container.clientWidth))
    observer.observe(container)
    observer.observe(sample)
    return () => observer.disconnect()
  }, [title, previous])
  if (!method || (previous && !old)) return signature(title, previous)
  const { name, parameters, result } = method
  const prefix = <><strong>{name}</strong>(</>
  const suffix = old
    ? <>):{' '}<del>{old.result}</del>{' → '}<strong>{result}</strong></>
    : result ? `): ${result}` : ')'
  const inline = <>{prefix}{parameters.join(', ')}{suffix}</>
  return (
    <div ref={line} style={{ position: 'relative' }}>
      <span aria-hidden style={{ position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap', right: 0 }} ref={measure}>
        {inline}
      </span>
      {wrap && parameters.length ? <>
        {prefix}
        {parameters.map((param, i) => (
          <div key={i} title={param} style={{
            paddingLeft: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{param}{i < parameters.length - 1 && ','}</div>
        ))}
        {suffix}
      </> : inline}
    </div>
  )
}

function signature(title: string, previous?: string) {
  const name = /[\p{L}_][\p{L}\p{N}_]*/u.exec(title)
  function syntax(from: number, to: number) {
    if (!name || name.index < from || name.index >= to) return title.slice(from, to)
    const end = Math.min(to, name.index + name[0].length)
    return <>{title.slice(from, name.index)}<strong>{title.slice(name.index, end)}</strong>{title.slice(end, to)}</>
  }
  if (!previous) return syntax(0, title.length)
  const result = title.indexOf(':', title.indexOf(')'))
  if (result > 0 && previous.startsWith(title.slice(0, result + 1))) {
    return <>
      {syntax(0, result + 1)}
      <div style={{ paddingLeft: 12 }}>
        <del>{previous.slice(result + 1).trim()}</del>{' → '}
        <strong>{title.slice(result + 1).trim()}</strong>
      </div>
    </>
  }
  let start = 0
  let end = title.length
  let oldEnd = previous.length
  while (start < end && title[start] === previous[start]) start++
  while (end > start && oldEnd > start && title[end - 1] === previous[oldEnd - 1]) {
    end--
    oldEnd--
  }
  const changed = title.slice(start, end)
  return <>
    {syntax(0, start)}
    <span style={{ background: `color-mix(in srgb, ${colors.modified} 35%, transparent)`, fontWeight: 700 }}>
      {changed || <del>{previous.slice(start, oldEnd)}</del>}
    </span>
    {syntax(end, title.length)}
  </>
}

const reportHeight = createContext<(id: string, height: number) => void>(() => {})

// Reserve space below each growing row in the original layout coordinates.
// Always start from the supplied view, so switching diff modes can shrink cards too.
function fitCards(view: LikeC4DiagramProps['view'], heights: Map<string, number>) {
  const gaps = new Map<number, number>()
  const growth = new Map<string, number>()
  for (const node of view.nodes) {
    const extra = (heights.get(node.id) ?? 0) - node.height
    if (extra <= 0) continue
    const bottom = node.y + node.height
    gaps.set(bottom, Math.max(gaps.get(bottom) ?? 0, extra))
    growth.set(node.id, extra)
  }
  const shift = (y: number) => {
    let offset = 0
    for (const [bottom, extra] of gaps) if (y >= bottom) offset += extra
    return offset
  }
  const moveBox = <T extends { y: number },>(box: T) => ({ ...box, y: box.y + shift(box.y) })
  const nodes = view.nodes.map(node => ({
    ...moveBox(node),
    height: node.height + (growth.get(node.id) ?? 0),
    labelBBox: node.labelBBox && moveBox(node.labelBBox),
  }))
  const byId = new Map(nodes.map(node => [node.id, node]))
  const edges = view.edges.map(edge => {
    const from = byId.get(edge.source)
    const to = byId.get(edge.target)
    if (!from || !to || from === to) return edge
    const x = from.x + from.width / 2
    const y = from.y + from.height / 2
    const dx = to.x + to.width / 2 - x
    const dy = to.y + to.height / 2 - y
    const length = Math.hypot(dx, dy)
    if (!length) return edge
    // Clip the center line to the resized cards, leaving room for the arrowhead.
    const boundary = (node: typeof from) =>
      0.5 / Math.max(Math.abs(dx) / node.width, Math.abs(dy) / node.height)
    const start = boundary(from)
    const end = 1 - boundary(to) - 10 / length
    if (end <= start) return edge
    const point = (t: number): [number, number] => [x + dx * t, y + dy * t]
    const [cx, cy] = point((start + end) / 2)
    const label = edge.labelBBox
    return {
      ...edge,
      controlPoints: null,
      // LikeC4 consumes cubic paths. Collinear controls yield a straight segment.
      points: [0, 1 / 3, 2 / 3, 1].map(t => point(start + (end - start) * t)),
      labelBBox: label && { ...label, x: cx - label.width / 2, y: cy - label.height / 2 },
    }
  })
  const bounds = { ...view.bounds, height: view.bounds.height + shift(Infinity) }
  return { ...view, nodes, edges, bounds } as typeof view
}

function Card({ nodeModel, nodeProps }: ElementNodeProps) {
  const content = useRef<HTMLDivElement>(null)
  const report = useContext(reportHeight)
  const id = nodeModel.$node.id
  useEffect(() => {
    const element = content.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      // Measure the intrinsic content, independent of viewport zoom and card height.
      report(id, element.offsetHeight + 32)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [id, report])
  const owner = nodeModel.element
  const status = nodeModel.$node.diffStatus
  const before = useBaseline(owner.id, status === 'modified')
  const rows = compare(members(owner), before).map(row => ({
    ...row,
    title: row.title.replace(/^\+\s*/, ''),
    previous: row.previous?.replace(/^\+\s*/, ''),
  }))
  const changes = rows.filter(row => row.change)
  const unchanged = rows.filter(row => !row.change)
  const visible = [...changes, ...unchanged.slice(0, Math.max(0, 4 - changes.length))]
  const omitted = rows.length - visible.length + Number(owner.getMetadata('c4Omitted') ?? 0)

  return (
    <ElementNodeContainer nodeProps={nodeProps}>
      <ElementShape {...nodeProps} />
      <div data-c4-card={owner.id} className="nowheel" style={{
        position: 'absolute', inset: '10px 10px 22px', color: 'white',
        display: 'flex', flexDirection: 'column', justifyContent: 'safe center', overflowY: 'auto',
        fontFamily: 'var(--fonts-likec4-element, inherit)', fontSize: 16, lineHeight: 1.25, overflowWrap: 'anywhere',
      }}>
        <div ref={content} style={{ flexShrink: 0, display: 'flow-root' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 17, opacity: 0.9, marginBottom: 4 }}>«{owner.kind}»</div>
          <div style={{ fontSize: 24, fontWeight: 600, textWrap: 'balance' }}>{owner.title}</div>
          {status === 'modified' && !before && <small>As-is members unavailable</small>}
        </div>
        {['property', 'method'].map(kind => {
          const group = visible.filter(row => row.kind === kind)
          return group.length > 0 && (
            <div key={kind} style={{
              marginTop: 8, paddingTop: 6, borderTop: '1px solid #ffffff59',
              fontSize: 19, lineHeight: 1.2,
            }}>
              {group.map(({ id, title, change, previous }) => (
                <div key={id} title={previous ? `Before: ${previous}\nAfter: ${title}` : title} style={{
                  marginTop: 4, paddingLeft: 8,
                  borderLeft: `4px solid ${change ? colors[change] : 'transparent'}`,
                  textDecoration: change === 'removed' ? 'line-through' : undefined,
                }}>{kind === 'method'
                  ? <MethodSignature title={title} previous={previous} />
                  : signature(title, previous)}</div>
              ))}
            </div>
          )
        })}
        {omitted > 0 && <small style={{ marginTop: 6 }}>… {omitted} omitted</small>}
        </div>
      </div>
      <ElementActions {...nodeProps} />
      <ElementDetailsButtonWithHandler {...nodeProps} />
      <DefaultHandles direction={nodeProps.data.viewLayoutDir} />
    </ElementNodeContainer>
  )
}

const classNodes = {
  element: elementNode(props => owners.has(props.nodeModel.element.kind)
    ? <Card {...props} /> : <ElementNode {...props.nodeProps} />),
}

const roles = new Set(['controller', 'service', 'handler', 'connector', 'repository'])

const componentNodes = {
  element: elementNode(({ nodeModel, nodeProps }) => {
    const { kind } = nodeModel.element
    if (!roles.has(kind)) return <ElementNode {...nodeProps} />

    const role = kind.charAt(0).toUpperCase() + kind.slice(1)
    const title = nodeModel.$node.title ?? nodeModel.element.title
    const name = title.replace(new RegExp(`\\s+${kind}\\s*$`, 'i'), '')
    return (
      <ElementNodeContainer nodeProps={nodeProps}>
        <ElementShape {...nodeProps} />
        <div style={{
          position: 'absolute', inset: 6, containerType: 'size', pointerEvents: 'none',
          display: 'grid', placeItems: 'center', paddingBottom: 12, textAlign: 'center', color: 'white',
        }}>
          <div style={{ font: '600 min(20px, 9cqw, 26cqh)/1.12 system-ui', textWrap: 'balance' }}>
            <div style={{ fontSize: '0.72em', fontWeight: 400, opacity: 0.75, marginBottom: '0.25em' }}>
              «{role}»
            </div>
            {name}
          </div>
        </div>
        <ElementActions {...nodeProps} />
        <ElementDetailsButtonWithHandler {...nodeProps} />
        <DefaultHandles direction={nodeProps.data.viewLayoutDir} />
      </ElementNodeContainer>
    )
  }),
}

export default createCustomization({
  components: customizeComponents(({ wrap }) => ({
    LikeC4Diagram: wrap(({ Original, ...props }) => {
      const [heights, setHeights] = useState(() => new Map<string, number>())
      const report = useCallback((id: string, height: number) => {
        setHeights(current => current.get(id) === height ? current : new Map(current).set(id, height))
      }, [])
      const classes = props.view.id.startsWith('classes-')
      const view = useMemo(() => classes ? fitCards(props.view, heights) : props.view,
        [classes, props.view, heights])
      if (!classes) return <Original {...props} renderNodes={componentNodes} />
      return (
        <reportHeight.Provider value={report}>
          <Original {...props} view={view} renderNodes={classNodes} />
        </reportHeight.Provider>
      )
    }),
  })),
})
