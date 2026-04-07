import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { getDocumentTemplates, getLegalQAs } from '../services/platformService'

function AssistantPage() {
  const [query, setQuery] = useState('')
  const { data: documentTemplates, loading: loadingTemplates } = useServiceData(getDocumentTemplates, [])
  const { data: legalQAs, loading: loadingQAs } = useServiceData(getLegalQAs, [])
  const [template, setTemplate] = useState('劳动仲裁申请书')

  const matched = useMemo(() => {
    const key = query.trim()
    if (!key) return legalQAs
    return legalQAs.filter((item) => `${item.question}${item.answer}`.includes(key))
  }, [query, legalQAs])

  return (
    <>
      <PageHeader
        title="智能法律咨询与文书生成"
        description="提供 7×24 法律问答与文书模板辅助，支持后续接入大模型服务。"
      />

      <section className="filters">
        <label>
          咨询关键词
          <input
            type="search"
            value={query}
            placeholder="例如：劳动合同、证据、仲裁时效"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          文书模板
          <select value={template} onChange={(event) => setTemplate(event.target.value)}>
            {documentTemplates.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="case-grid">
        <article className="case-card">
          <h2>已选择模板</h2>
          <p>{loadingTemplates ? '模板加载中...' : template}</p>
          <strong>下一步：上传事实经过与证据材料，系统自动生成草稿。</strong>
        </article>
        {(loadingQAs ? [] : matched).map((item) => (
          <article key={item.id} className="case-card">
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </article>
        ))}
        {loadingQAs ? (
          <article className="empty-state">
            <h2>问答加载中</h2>
            <p>正在同步法律咨询知识库...</p>
          </article>
        ) : null}
      </section>
    </>
  )
}

export default AssistantPage
