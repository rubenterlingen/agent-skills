import { useEffect, useState } from 'react'
import { loadModel } from 'likec4:model'
import {
  createCustomization, customizeComponents, DefaultHandles, ElementActions,
  ElementDetailsButtonWithHandler, ElementNode, elementNode, ElementNodeContainer,
  type ElementNodeProps, ElementShape, useLikeC4ProjectId,
} from 'likec4/react'

const owners = new Set(['class', 'interface', 'abstract', 'record', 'enum'])
const colors = { added: '#218657', removed: '#cf4343', modified: '#d58415' }
type Owner = ElementNodeProps['nodeModel']['element']
type Member = { id: string; title: string; kind: string }
type Row = Member & { change?: 'added' | 'removed' }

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

function compare(current: Member[], before?: Member[]): Row[] {
  if (!before) return current
  const removed = before.filter(old => !current.some(row => row.id === old.id))
  return [
    ...removed.map(row => ({ ...row, change: 'removed' as const })),
    ...current.map(row => before.some(old => old.id === row.id)
      ? row : { ...row, change: 'added' as const }),
  ]
}

function Card({ nodeModel, nodeProps }: ElementNodeProps) {
  const owner = nodeModel.element
  const status = nodeModel.$node.diffStatus
  const before = useBaseline(owner.id, status === 'modified')
  const rows = compare(members(owner), before)
  const changes = rows.filter(row => row.change)
  const unchanged = rows.filter(row => !row.change)
  const visible = [...changes, ...unchanged.slice(0, Math.max(0, 4 - changes.length))]
  const omitted = rows.length - visible.length + Number(owner.getMetadata('c4Omitted') ?? 0)
  const accent = status && status !== 'orphan' ? colors[status] : undefined

  return (
    <ElementNodeContainer nodeProps={nodeProps}>
      <ElementShape {...nodeProps} />
      <div data-c4-card={owner.id} className="nowheel" style={{
        position: 'absolute', inset: 6, background: 'Canvas', color: 'CanvasText',
        borderRadius: 7, padding: '6px 12px', border: accent && `4px solid ${accent}`,
        display: 'flex', flexDirection: 'column', justifyContent: 'safe center', overflowY: 'auto',
        font: '15.5px/1.2 ui-monospace, monospace', overflowWrap: 'anywhere',
      }}>
        <div style={{ textAlign: 'center', font: '16px/1.3 system-ui' }}>
          «{owner.kind}»{accent && ` · ${status}`}
          <div style={{ fontSize: 21, fontWeight: 650 }}>{owner.title}</div>
          {status === 'modified' && !before && <small>As-is members unavailable</small>}
        </div>
        {['property', 'method'].map(kind => {
          const group = visible.filter(row => row.kind === kind)
          return group.length > 0 && (
            <div key={kind} style={{ marginTop: 8, paddingTop: 6, borderTop: '1px solid #8888' }}>
              {group.map(({ id, title, change }) => (
                <div key={id} style={{
                  marginTop: 4, paddingLeft: 8,
                  borderLeft: `4px solid ${change ? colors[change] : 'transparent'}`,
                  textDecoration: change === 'removed' ? 'line-through' : undefined,
                }}>{title}</div>
              ))}
            </div>
          )
        })}
        {omitted > 0 && <small style={{ marginTop: 6 }}>… {omitted} omitted</small>}
      </div>
      <ElementActions {...nodeProps} />
      <ElementDetailsButtonWithHandler {...nodeProps} />
      <DefaultHandles direction={nodeProps.data.viewLayoutDir} />
    </ElementNodeContainer>
  )
}

const renderNodes = {
  element: elementNode(props => owners.has(props.nodeModel.element.kind)
    ? <Card {...props} /> : <ElementNode {...props.nodeProps} />),
}

export default createCustomization({
  components: customizeComponents(({ wrap }) => ({
    LikeC4Diagram: wrap(({ Original, ...props }) => (
      <Original {...props} renderNodes={props.view.id.startsWith('classes-') ? renderNodes : props.renderNodes} />
    )),
  })),
})
