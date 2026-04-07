import PropTypes from 'prop-types'

function levelClass(level) {
  if (level === '高') return 'is-high'
  if (level === '中') return 'is-mid'
  return 'is-low'
}

function edgeKey(edge) {
  return `${edge.from}->${edge.to}`
}

function ClueNetworkGraph({
  graph,
  activeNodeId,
  onSelectNode,
  highlightedNodeIds,
  highlightedEdgeKeys,
}) {
  const nodes = graph?.nodes ?? []
  const edges = graph?.edges ?? []
  const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]))

  return (
    <section className="network-card">
      <div className="network-card__head">
        <h2>线索图谱网络追踪</h2>
        <p>自动串联企业、项目、投诉、工资专户和社保异常，识别类案监督线索。</p>
      </div>
      <svg viewBox="0 0 700 280" className="graph-svg" role="img" aria-label="线索图谱网络">
        {edges.map((edge, idx) => {
          const from = nodeMap[edge.from]
          const to = nodeMap[edge.to]
          if (!from || !to) return null
          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                className={`graph-edge ${highlightedEdgeKeys.has(edgeKey(edge)) ? 'is-highlight' : ''}`}
              />
              <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 4} className="graph-edge-label">
                {edge.relation}
              </text>
            </g>
          )
        })}

        {nodes.map((node) => (
          <g
            key={node.id}
            className={`graph-node ${levelClass(node.risk)} ${activeNodeId === node.id ? 'active' : ''} ${highlightedNodeIds.has(node.id) ? 'is-highlight' : ''}`}
            onClick={() => onSelectNode(node.id)}
          >
            <circle cx={node.x} cy={node.y} r="24" />
            <text x={node.x} y={node.y - 2} textAnchor="middle" className="graph-node-label">
              {node.type}
            </text>
            <text x={node.x} y={node.y + 36} textAnchor="middle" className="graph-node-sub">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </section>
  )
}

ClueNetworkGraph.propTypes = {
  graph: PropTypes.shape({
    nodes: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        risk: PropTypes.string.isRequired,
        x: PropTypes.number.isRequired,
        y: PropTypes.number.isRequired,
      }),
    ),
    edges: PropTypes.arrayOf(
      PropTypes.shape({
        from: PropTypes.string.isRequired,
        to: PropTypes.string.isRequired,
        relation: PropTypes.string.isRequired,
      }),
    ),
  }).isRequired,
  activeNodeId: PropTypes.string,
  onSelectNode: PropTypes.func.isRequired,
  highlightedNodeIds: PropTypes.instanceOf(Set),
  highlightedEdgeKeys: PropTypes.instanceOf(Set),
}

ClueNetworkGraph.defaultProps = {
  activeNodeId: '',
  highlightedNodeIds: new Set(),
  highlightedEdgeKeys: new Set(),
}

export default ClueNetworkGraph
