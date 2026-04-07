import { lazy, Suspense, useEffect, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import {
  getAlertPushLogs,
  getRiskMapData,
  getRiskRecords,
  getWarningEngineCases,
  runDeepSeekRiskSimulation,
} from '../services/platformService'

const RiskGeoMap = lazy(() => import('../components/ui/RiskGeoMap'))

function CasesPage() {
  const { data: riskSeed, loading } = useServiceData(getRiskRecords, [])
  const { data: mapSeed, loading: mapLoading } = useServiceData(getRiskMapData, [])
  const { data: alertSeed, loading: alertLoading } = useServiceData(getAlertPushLogs, [])
  const { data: warningCases } = useServiceData(getWarningEngineCases, [])

  const [riskRecords, setRiskRecords] = useState([])
  const [riskMap, setRiskMap] = useState([])
  const [alerts, setAlerts] = useState([])
  const [selectedCaseId, setSelectedCaseId] = useState('')
  const [aiReport, setAiReport] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)

  useEffect(() => setRiskRecords(riskSeed), [riskSeed])
  useEffect(() => setRiskMap(mapSeed), [mapSeed])
  useEffect(() => setAlerts(alertSeed), [alertSeed])
  useEffect(() => {
    if (!selectedCaseId && warningCases.length > 0) {
      setSelectedCaseId(warningCases[0].id)
    }
  }, [warningCases, selectedCaseId])

  function simulateRiskUpdate() {
    setRiskMap((prev) =>
      prev.map((item) =>
        item.region === '浙江省'
          ? {
              ...item,
              level: '高',
              activeWarnings: item.activeWarnings + 2,
            }
          : item,
      ),
    )

    setRiskRecords((prev) => {
      if (!prev[1]) return prev
      const next = [...prev]
      next[1] = {
        ...next[1],
        level: '高',
        signals: `${next[1].signals} + 12345 异常聚集`,
        action: '立即推送检察机关并启动联合研判',
      }
      return next
    })

    setAlerts((prev) => [
      {
        id: `A-${Date.now()}`,
        time: '刚刚',
        level: '高',
        target: '住建局 + 人社局 + 检察机关',
        message: '浙江省重点区域风险等级升高，触发跨部门联动处置',
      },
      ...prev,
    ])
  }

  async function runAiAssessment() {
    const picked = warningCases.find((item) => item.id === selectedCaseId)
    if (!picked) return
    setAiLoading(true)
    const result = await runDeepSeekRiskSimulation(picked)
    setAiReport({
      ...result,
      caseTitle: `${picked.company} - ${picked.project}`,
      region: picked.region,
    })
    setAiLoading(false)
  }

  return (
    <>
      <PageHeader
        title="风险监督与预警"
        description="展示风险地图、动态等级更新与预警推送，实现从发现到处置的闭环。"
      />

      <section className="filters">
        <label>
          预警引擎状态
          <input value="在线运行（社保+银行+行业主管部门）" readOnly />
        </label>
        <button type="button" className="btn btn--primary" onClick={simulateRiskUpdate}>
          模拟新增线索并动态更新
        </button>
      </section>

      <section className="case-card">
        <h2>ECharts 地理底图（GIS呈现）</h2>
        <p>基于中国地图底图展示风险点位，支持缩放漫游与区域态势查看。</p>
        <Suspense fallback={<p>地图组件加载中...</p>}>
          <RiskGeoMap regions={mapLoading ? [] : riskMap} />
        </Suspense>
      </section>

      <section className="case-card">
        <h2>DeepSeek 线索交叉验证研判（模拟）</h2>
        <p>围绕“第一阶段银行流水预警 + 第二阶段外部数据交叉验证”自动评分与分级干预。</p>
        <div className="filters filters--three">
          <label>
            研判对象
            <select value={selectedCaseId} onChange={(event) => setSelectedCaseId(event.target.value)}>
              {warningCases.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.company} / {item.project} / {item.region}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="btn btn--primary" onClick={runAiAssessment}>
            运行 DeepSeek 模拟研判
          </button>
        </div>

        {aiLoading ? <p>模型研判中...</p> : null}

        {aiReport ? (
          <div className="ai-report">
            <p>模型：{aiReport.model}</p>
            <p>对象：{aiReport.caseTitle}（{aiReport.region}）</p>
            <p>综合评分：{aiReport.score}</p>
            <p>风险等级：{aiReport.level}</p>
            <p>{aiReport.stage1.title}：{aiReport.stage1.summary}</p>
            <p>{aiReport.stage2.title}：{aiReport.stage2.summary}</p>
            <div className="hotline-list">
              {aiReport.reasons.map((item) => (
                <div key={item} className="hotline-item">
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <strong>分级干预建议：{aiReport.action}</strong>
          </div>
        ) : null}
      </section>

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

      <section className="case-card">
        <h2>预警信息推送</h2>
        <p>高风险企业预警将实时推送至监管部门与检察机关，实现快速响应。</p>
        <div className="alert-list">
          {(alertLoading ? [] : alerts).map((item) => (
            <article key={item.id} className="alert-item">
              <strong>{item.time} · {item.level}风险</strong>
              <p>{item.message}</p>
              <span>推送对象：{item.target}</span>
            </article>
          ))}
          {alertLoading ? <p>预警推送日志加载中...</p> : null}
        </div>
      </section>
    </>
  )
}

export default CasesPage
