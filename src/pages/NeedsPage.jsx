import { useEffect, useMemo, useState } from 'react'
import ClueNetworkGraph from '../components/ui/ClueNetworkGraph'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import {
  getClueGraph,
  getClueReports,
  getClueSourceMetrics,
  getHotlineRecords,
} from '../services/platformService'

function NeedsPage() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('全部')
  const [activeNodeId, setActiveNodeId] = useState('')
  const [companyFilter, setCompanyFilter] = useState('全部企业')
  const [projectFilter, setProjectFilter] = useState('全部项目')
  const [regionFilter, setRegionFilter] = useState('全部地区')
  const [submitted, setSubmitted] = useState(false)
  const [quickForm, setQuickForm] = useState({
    employer: '',
    site: '',
    debtAmount: '',
    workHours: '',
  })

  const { data: clueReports, loading } = useServiceData(getClueReports, [])
  const { data: sourceMetrics } = useServiceData(getClueSourceMetrics, [])
  const { data: hotlineRecords } = useServiceData(getHotlineRecords, [])
  const { data: clueGraph } = useServiceData(getClueGraph, { nodes: [], edges: [] })

  const categories = useMemo(
    () => ['全部', ...new Set(clueReports.map((item) => item.category))],
    [clueReports],
  )

  const filteredNeeds = useMemo(() => {
    return clueReports.filter((item) => {
      const hitCategory = category === '全部' || item.category === category
      const query = keyword.trim().toLowerCase()
      const hitKeyword = !query || `${item.title}${item.description}${item.owner}`.toLowerCase().includes(query)
      return hitCategory && hitKeyword
    })
  }, [category, keyword, clueReports])

  const companyOptions = useMemo(
    () => ['全部企业', ...new Set(clueGraph.nodes.map((node) => node.company))],
    [clueGraph],
  )
  const projectOptions = useMemo(
    () => ['全部项目', ...new Set(clueGraph.nodes.map((node) => node.project))],
    [clueGraph],
  )
  const regionOptions = useMemo(
    () => ['全部地区', ...new Set(clueGraph.nodes.map((node) => node.region))],
    [clueGraph],
  )

  const filteredGraph = useMemo(() => {
    const nodes = clueGraph.nodes.filter((node) => {
      const hitCompany = companyFilter === '全部企业' || node.company === companyFilter
      const hitProject = projectFilter === '全部项目' || node.project === projectFilter
      const hitRegion = regionFilter === '全部地区' || node.region === regionFilter
      return hitCompany && hitProject && hitRegion
    })
    const nodeIds = new Set(nodes.map((item) => item.id))
    const edges = clueGraph.edges.filter((edge) => nodeIds.has(edge.from) && nodeIds.has(edge.to))
    return { nodes, edges }
  }, [clueGraph, companyFilter, projectFilter, regionFilter])

  const activeNode = useMemo(
    () => filteredGraph.nodes?.find((node) => node.id === activeNodeId),
    [activeNodeId, filteredGraph],
  )

  useEffect(() => {
    if (filteredGraph.nodes.length === 0) {
      setActiveNodeId('')
      return
    }
    const exists = filteredGraph.nodes.some((node) => node.id === activeNodeId)
    if (!exists) {
      setActiveNodeId(filteredGraph.nodes[0].id)
    }
  }, [filteredGraph, activeNodeId])

  const traceResult = useMemo(() => {
    if (!activeNodeId) {
      return { nodeIds: new Set(), edgeKeys: new Set() }
    }
    const adjacency = new Map()
    filteredGraph.edges.forEach((edge) => {
      if (!adjacency.has(edge.from)) {
        adjacency.set(edge.from, [])
      }
      adjacency.get(edge.from).push(edge)
    })

    const nodeIds = new Set([activeNodeId])
    const edgeKeys = new Set()
    const queue = [activeNodeId]

    while (queue.length > 0) {
      const current = queue.shift()
      const outgoing = adjacency.get(current) ?? []
      outgoing.forEach((edge) => {
        const key = `${edge.from}->${edge.to}`
        edgeKeys.add(key)
        if (!nodeIds.has(edge.to)) {
          nodeIds.add(edge.to)
          queue.push(edge.to)
        }
      })
    }

    return { nodeIds, edgeKeys }
  }, [filteredGraph, activeNodeId])

  function updateQuickForm(field, value) {
    setQuickForm((prev) => ({ ...prev, [field]: value }))
  }

  function submitQuickForm(event) {
    event.preventDefault()
    if (!quickForm.employer || !quickForm.site || !quickForm.debtAmount || !quickForm.workHours) {
      setSubmitted(false)
      return
    }
    setSubmitted(true)
    setQuickForm({ employer: '', site: '', debtAmount: '', workHours: '' })
  }

  return (
    <>
      <PageHeader
        title="线索收集与归集"
        description="打通社保、银行与行业主管部门数据，汇聚人员、合同、工资、社保等全链条线索。"
      />

      <section className="feature-grid">
        {sourceMetrics.map((item) => (
          <article key={item.source}>
            <h3>{item.source}</h3>
            <p>{item.description}</p>
            <strong>累计线索：{item.total} 条</strong>
            <p>关键字段：{item.fields.join(' / ')}</p>
          </article>
        ))}
      </section>

      <section className="dual-grid">
        <article className="contact-form">
          <h2>农民工自主填报（手机端模拟）</h2>
          <form onSubmit={submitQuickForm} className="quick-form-grid">
            <label>
              用工单位
              <input
                value={quickForm.employer}
                onChange={(event) => updateQuickForm('employer', event.target.value)}
                placeholder="例如：华城建设集团"
              />
            </label>
            <label>
              工作地点
              <input
                value={quickForm.site}
                onChange={(event) => updateQuickForm('site', event.target.value)}
                placeholder="例如：江北一号工地"
              />
            </label>
            <label>
              欠薪金额（元）
              <input
                value={quickForm.debtAmount}
                onChange={(event) => updateQuickForm('debtAmount', event.target.value)}
                placeholder="例如：23000"
              />
            </label>
            <label>
              工作时长（小时）
              <input
                value={quickForm.workHours}
                onChange={(event) => updateQuickForm('workHours', event.target.value)}
                placeholder="例如：196"
              />
            </label>
            <button className="btn btn--primary" type="submit">
              提交线索
            </button>
            {submitted ? <p className="submit-ok">线索提交成功，系统已自动进入智能研判流程。</p> : null}
          </form>
        </article>

        <article className="case-card">
          <h2>12345 政务服务整合</h2>
          <p>自动归集投诉并实时标注主管单位、风险等级，以下为近 24 小时聚合结果。</p>
          <div className="hotline-list">
            {hotlineRecords.map((item) => (
              <div key={item.id} className="hotline-item">
                <strong>{item.company}</strong>
                <span>地区：{item.district}</span>
                <span>投诉频次：{item.frequency} 次</span>
                <span>风险：{item.level} | 责任条线：{item.owner}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="filters">
        <label>
          关键词
          <input
            type="search"
            placeholder="输入线索标题/描述/主管单位"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </label>
        <label>
          线索来源
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="filters filters--three">
        <label>
          企业筛选
          <select value={companyFilter} onChange={(event) => setCompanyFilter(event.target.value)}>
            {companyOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          项目筛选
          <select value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)}>
            {projectOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          地区筛选
          <select value={regionFilter} onChange={(event) => setRegionFilter(event.target.value)}>
            {regionOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </section>

      <ClueNetworkGraph
        graph={filteredGraph}
        activeNodeId={activeNodeId}
        onSelectNode={setActiveNodeId}
        highlightedNodeIds={traceResult.nodeIds}
        highlightedEdgeKeys={traceResult.edgeKeys}
      />

      {activeNode ? (
        <article className="case-card">
          <h2>当前追踪节点：{activeNode.label}</h2>
          <p>节点类型：{activeNode.type}</p>
          <p>企业/项目/地区：{activeNode.company} / {activeNode.project} / {activeNode.region}</p>
          <p>动态风险等级：{activeNode.risk}</p>
          <p>上游到下游高亮路径已展开：从当前节点沿有向边自动追踪关联投诉、专户与跨区类案线索。</p>
        </article>
      ) : null}

      <section className="needs-list">
        {loading ? (
          <article className="empty-state">
            <h2>线索加载中</h2>
            <p>正在获取最新线索数据...</p>
          </article>
        ) : filteredNeeds.length === 0 ? (
          <article className="empty-state">
            <h2>暂无匹配结果</h2>
            <p>请尝试更换关键词或来源分类。</p>
          </article>
        ) : (
          filteredNeeds.map((item) => (
            <article key={item.id} className="need-card">
              <div>
                <p className="pill">{item.category}</p>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="need-meta">
                <span>风险等级：{item.urgency}</span>
                <span>责任条线：{item.owner}</span>
              </div>
            </article>
          ))
        )}
      </section>
    </>
  )
}

export default NeedsPage
