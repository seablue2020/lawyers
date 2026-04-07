import PropTypes from 'prop-types'

function levelClass(level) {
  if (level === '高') return 'is-high'
  if (level === '中') return 'is-mid'
  return 'is-low'
}

function RiskMapPanel({ regions }) {
  return (
    <section className="map-card">
      <div className="map-card__head">
        <h2>风险地图展示</h2>
        <p>按区域展示高风险企业分布与预警数量，支持监管部门快速定位重点区域。</p>
      </div>
      <div className="risk-map-grid">
        {regions.map((item) => (
          <article key={item.region} className={`risk-cell ${levelClass(item.level)}`}>
            <p>{item.region}</p>
            <strong>{item.level}风险</strong>
            <span>涉事企业：{item.companyCount} 家</span>
            <span>预警中：{item.activeWarnings} 条</span>
          </article>
        ))}
      </div>
    </section>
  )
}

RiskMapPanel.propTypes = {
  regions: PropTypes.arrayOf(
    PropTypes.shape({
      region: PropTypes.string.isRequired,
      level: PropTypes.string.isRequired,
      companyCount: PropTypes.number.isRequired,
      activeWarnings: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default RiskMapPanel
