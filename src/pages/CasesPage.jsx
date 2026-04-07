import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { getRiskRecords } from '../services/platformService'

function CasesPage() {
  const { data: riskRecords, loading } = useServiceData(getRiskRecords, [])

  return (
    <>
      <PageHeader
        title="风险监督与预警"
        description="围绕断流、倒挂、主体异动、集中投诉建立企业风险画像，支撑分级干预。"
      />

      <section className="case-grid">
        {(loading ? [] : riskRecords).map((item) => (
          <article key={item.id} className="case-card">
            <h2>{item.company}</h2>
            <p>风险信号：{item.signals}</p>
            <p>建议处置：{item.action}</p>
            <strong>风险等级：{item.level}</strong>
          </article>
        ))}
        {loading ? (
          <article className="empty-state">
            <h2>预警数据加载中</h2>
            <p>正在同步企业风险记录...</p>
          </article>
        ) : null}
      </section>
    </>
  )
}

export default CasesPage
