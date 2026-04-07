import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { getClueReports } from '../services/platformService'

function NeedsPage() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('全部')
  const { data: clueReports, loading } = useServiceData(getClueReports, [])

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

  return (
    <>
      <PageHeader
        title="线索收集与归集"
        description="统一承接农民工填报、12345 诉求和部门共享数据，形成可追踪线索池。"
      />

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
