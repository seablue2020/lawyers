import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { exportDraftAsDocx, exportDraftAsPdf, exportDraftAsTxt } from '../utils/documentExport'
import {
  generateLegalDocumentDraft,
  getDocumentTemplates,
  getLegalQAs,
  getUserProfiles,
  runDeepSeekLegalAssistant,
} from '../services/platformService'

const CHAT_MEMORY_KEY = 'legal-assistant-chat-history-v1'

function AssistantPage() {
  const [query, setQuery] = useState('')
  const [profileId, setProfileId] = useState('worker')
  const [aiResult, setAiResult] = useState(null)
  const [asking, setAsking] = useState(false)
  const [draft, setDraft] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [form, setForm] = useState({ applicant: '', respondent: '', facts: '', claims: '' })
  const [chatHistory, setChatHistory] = useState(() => {
    try {
      const saved = sessionStorage.getItem(CHAT_MEMORY_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const { data: documentTemplates, loading: loadingTemplates } = useServiceData(getDocumentTemplates, [])
  const { data: legalQAs, loading: loadingQAs } = useServiceData(getLegalQAs, [])
  const { data: profiles } = useServiceData(getUserProfiles, [])
  const [template, setTemplate] = useState('劳动仲裁申请书')

  const matched = useMemo(() => {
    const key = query.trim()
    if (!key) return legalQAs
    return legalQAs.filter((item) => `${item.question}${item.answer}`.includes(key))
  }, [query, legalQAs])

  useEffect(() => {
    sessionStorage.setItem(CHAT_MEMORY_KEY, JSON.stringify(chatHistory))
  }, [chatHistory])

  async function askAi() {
    if (!query.trim()) return

    const userTurn = {
      role: 'user',
      content: query.trim(),
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    }
    const nextHistory = [...chatHistory, userTurn]
    setChatHistory(nextHistory)
    setAsking(true)
    const result = await runDeepSeekLegalAssistant({ profileId, question: query, history: nextHistory })
    setAiResult(result)
    setChatHistory((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: result.answer,
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      },
    ])
    setQuery('')
    setAsking(false)
  }

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function createDraft() {
    setGenerating(true)
    const result = await generateLegalDocumentDraft({ template, ...form })
    setDraft(result)
    setGenerating(false)
  }

  function clearChatHistory() {
    setChatHistory([])
    sessionStorage.removeItem(CHAT_MEMORY_KEY)
  }

  return (
    <>
      <PageHeader
        title="智能法律咨询与文书生成"
        description="基于 DeepSeek 模拟实现 7×24 智能问答、个性化方案匹配与文书一键草拟。"
      />

      <section className="filters filters--three">
        <label>
          用户身份
          <select value={profileId} onChange={(event) => setProfileId(event.target.value)}>
            {profiles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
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
        <button type="button" className="btn btn--primary" onClick={askAi}>
          {asking ? '研判中...' : '运行 DeepSeek 智能问答'}
        </button>
      </section>

      <section className="dual-grid">
        <article className="case-card">
          <h2>智能问答与个性化服务</h2>
          <div className="chat-toolbar">
            <strong>多轮会话记录（上下文记忆）</strong>
            <button type="button" className="btn btn--ghost" onClick={clearChatHistory}>
              清空记录
            </button>
          </div>
          <div className="chat-thread">
            {chatHistory.length === 0 ? (
              <p>暂无对话记录。输入问题后将自动保存本次会话上下文。</p>
            ) : (
              chatHistory.map((item, index) => (
                <article key={`${item.time}-${index}`} className={`chat-item chat-item--${item.role}`}>
                  <strong>{item.role === 'user' ? '你' : 'DeepSeek法律助手'} · {item.time}</strong>
                  <p>{item.content}</p>
                </article>
              ))
            )}
          </div>

          {aiResult ? (
            <div className="ai-report">
              <p>模型：{aiResult.model}</p>
              <p>上下文：{aiResult.contextHint}</p>
              <p>答复：{aiResult.answer}</p>
              <p>争议焦点：{aiResult.disputeFocus.join(' / ')}</p>
              <p>法律要点：{aiResult.legalPoints.join(' / ')}</p>
              <p>办事引导：{aiResult.guides.join(' / ')}</p>
              <div className="hotline-list">
                {aiResult.plan.map((item) => (
                  <div key={item} className="hotline-item">
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="hotline-list">
                {aiResult.matchedCases.map((item) => (
                  <div key={item.id} className="hotline-item">
                    <strong>{item.title}</strong>
                    <span>建议：{item.solution}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p>输入问题并运行智能问答后，这里将显示个性化办案建议。</p>
          )}
        </article>

        <article className="contact-form">
          <h2>法律文书一键生成</h2>
          <p>{loadingTemplates ? '模板加载中...' : `当前模板：${template}`}</p>
          <label>
            申请人
            <input value={form.applicant} onChange={(event) => updateForm('applicant', event.target.value)} />
          </label>
          <label>
            被申请人
            <input value={form.respondent} onChange={(event) => updateForm('respondent', event.target.value)} />
          </label>
          <label>
            事实经过
            <textarea rows={4} value={form.facts} onChange={(event) => updateForm('facts', event.target.value)} />
          </label>
          <label>
            请求事项
            <textarea rows={3} value={form.claims} onChange={(event) => updateForm('claims', event.target.value)} />
          </label>
          <button type="button" className="btn btn--primary" onClick={createDraft}>
            {generating ? '生成中...' : '生成文书草稿'}
          </button>

          {draft ? (
            <div className="ai-report">
              <strong>{draft.title}</strong>
              <pre className="doc-preview">{draft.content}</pre>
              <div className="export-actions">
                <button type="button" className="btn btn--ghost" onClick={() => exportDraftAsTxt(draft)}>
                  下载 TXT
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => exportDraftAsDocx(draft)}>
                  下载 DOCX
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => exportDraftAsPdf(draft)}>
                  下载 PDF
                </button>
              </div>
              <p>证据清单指引：</p>
              <div className="hotline-list">
                {draft.evidenceChecklist.map((item) => (
                  <div key={item} className="hotline-item">
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </section>

      <section className="case-grid">
        {(loadingQAs ? [] : matched).map((item) => (
          <article key={item.id} className="case-card">
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </article>
        ))}
      </section>
    </>
  )
}

export default AssistantPage
