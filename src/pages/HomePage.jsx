import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { getPlatformStats } from '../services/platformService'

function HomePage() {
  const { data: stats, loading } = useServiceData(getPlatformStats, [])

  return (
    <>
      <PageHeader
        title="欠薪治理平台总览"
        description="围绕线索收集、智能咨询、支持起诉、风险预警四大能力构建欠薪治理闭环。"
      />
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">治理目标</p>
          <h1>以“线索收集 + AI法援 + 支持起诉 + 风险预警”破解农民工欠薪难题</h1>
          <p>
            方案聚焦大纲中的核心痛点：资金链条传导、转包挂靠、尾款拖欠与隐蔽式欠薪，
            通过数据联动与分级干预实现“早识别、早处置”。
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/clues">
              进入线索收集
            </Link>
            <Link className="btn btn--ghost" to="/risk">
              查看风险预警
            </Link>
          </div>
        </div>
        <div className="hero__panel">
          <h2>平台运行指标</h2>
          <div className="stats-grid">
            {loading
              ? '指标加载中...'
              : stats.map((item) => (
                  <article key={item.label} className="stat-card">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <article>
          <h3>线索收集模块</h3>
          <p>支持农民工自主填报、12345 接口归集和多部门数据共享，形成全链路线索池。</p>
        </article>
        <article>
          <h3>智能法律咨询与文书</h3>
          <p>基于大模型提供 7×24 问答，自动生成仲裁申请书、起诉状、证据目录等文书。</p>
        </article>
        <article>
          <h3>支持起诉与风险预警</h3>
          <p>实现在线申请、智能审核、进度查询，并将企业风险分级推送到监管端。</p>
        </article>
      </section>
    </>
  )
}

export default HomePage
