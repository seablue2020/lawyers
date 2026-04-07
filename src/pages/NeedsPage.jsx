import { useMemo, useState } from 'react'
import { needs } from '../data/mockData'

const categories = ['全部', ...new Set(needs.map((item) => item.category))]

function NeedsPage() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('全部')

  const filteredNeeds = useMemo(() => {
    return needs.filter((item) => {
      const hitCategory = category === '全部' || item.category === category
      const query = keyword.trim().toLowerCase()
      const hitKeyword = !query || `${item.title}${item.description}${item.owner}`.toLowerCase().includes(query)
      return hitCategory && hitKeyword
    })
  }, [category, keyword])

  return (
    <main>
      <section className="page-head">
        <h1>需求榜单</h1>
        <p>支持按领域筛选和关键词检索，帮助团队快速识别可切入项目。</p>
      </section>

      <section className="filters">
        <label>
          关键词
          <input
            type="search"
            placeholder="输入需求标题/描述/主管单位"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </label>
        <label>
          领域分类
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
        {filteredNeeds.length === 0 ? (
          <article className="empty-state">
            <h2>暂无匹配结果</h2>
            <p>请尝试更换关键词或重置分类筛选。</p>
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
                <span>紧急度：{item.urgency}</span>
                <span>主管单位：{item.owner}</span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  )
}

export default NeedsPage
