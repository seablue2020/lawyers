import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import {
  auditLitigationMaterials,
  getLitigationSteps,
  queryLitigationProgress,
  submitLitigationApplication,
} from '../services/platformService'

const initialForm = {
  name: '',
  phone: '',
  company: '',
  claim: '',
}

function ContactPage() {
  const { data: litigationSteps, loading } = useServiceData(getLitigationSteps, [])
  const [form, setForm] = useState(initialForm)
  const [evidence, setEvidence] = useState({
    identity: false,
    laborRelation: false,
    wageProof: false,
    projectInfo: false,
  })
  const [errors, setErrors] = useState({})
  const [submission, setSubmission] = useState(null)
  const [auditResult, setAuditResult] = useState(null)
  const [queryNo, setQueryNo] = useState('SQ-2026-302')
  const [progressResult, setProgressResult] = useState(null)

  function validate(data) {
    const nextErrors = {}
    if (!data.name.trim()) nextErrors.name = '请填写联系人姓名'
    if (!/^1\d{10}$/.test(data.phone.trim())) nextErrors.phone = '请填写有效的 11 位手机号'
    if (!data.company.trim()) nextErrors.company = '请填写被申请单位/项目名称'
    if (data.claim.trim().length < 10) nextErrors.claim = '请至少填写 10 个字的欠薪事实'
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    submitLitigationApplication(form).then((result) => {
      setSubmission(result)
      setQueryNo(result.caseNo)
    })
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function toggleEvidence(field) {
    setEvidence((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  function runAudit() {
    auditLitigationMaterials({ evidence }).then(setAuditResult)
  }

  function queryProgress() {
    queryLitigationProgress(queryNo).then(setProgressResult)
  }

  return (
    <>
      <PageHeader
        title="支持起诉在线申请"
        description="按照提交、审核、审查、反馈四步流转，形成标准化线上办理流程。"
      />

      <section className="case-grid">
        {(loading ? [] : litigationSteps).map((item) => (
          <article key={item.id} className="case-card">
            <h2>{item.stage}</h2>
            <p>{item.detail}</p>
          </article>
        ))}
        {loading ? (
          <article className="empty-state">
            <h2>流程加载中</h2>
            <p>正在加载支持起诉办理流程...</p>
          </article>
        ) : null}
      </section>

      <section className="dual-grid">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>1. 在线申请提交</h2>
          <label>
            申请人姓名
            <input value={form.name} onChange={(event) => updateField('name', event.target.value)} />
            {errors.name ? <small>{errors.name}</small> : null}
          </label>

          <label>
            手机号
            <input
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="11 位手机号"
            />
            {errors.phone ? <small>{errors.phone}</small> : null}
          </label>

          <label>
            被申请单位/项目
            <input value={form.company} onChange={(event) => updateField('company', event.target.value)} />
            {errors.company ? <small>{errors.company}</small> : null}
          </label>

          <label>
            欠薪事实描述
            <textarea
              rows={5}
              value={form.claim}
              onChange={(event) => updateField('claim', event.target.value)}
              placeholder="例如：2026年2月至3月在XX工地务工，累计欠薪2.3万元..."
            />
            {errors.claim ? <small>{errors.claim}</small> : null}
          </label>

          <button className="btn btn--primary" type="submit">
            提交支持起诉申请
          </button>

          {submission ? <p className="submit-ok">{submission.summary} 申请编号：{submission.caseNo}</p> : null}
        </form>

        <article className="case-card">
          <h2>2. 材料智能审核</h2>
          <div className="evidence-grid">
            <label><input type="checkbox" checked={evidence.identity} onChange={() => toggleEvidence('identity')} />身份证明</label>
            <label><input type="checkbox" checked={evidence.laborRelation} onChange={() => toggleEvidence('laborRelation')} />劳动关系证明</label>
            <label><input type="checkbox" checked={evidence.wageProof} onChange={() => toggleEvidence('wageProof')} />工资欠付证明</label>
            <label><input type="checkbox" checked={evidence.projectInfo} onChange={() => toggleEvidence('projectInfo')} />项目信息材料</label>
          </div>
          <button type="button" className="btn btn--primary" onClick={runAudit}>运行智能审核</button>
          {auditResult ? (
            <div className="ai-report">
              <p>审核结果：{auditResult.passed ? '通过' : '需补正'}</p>
              <p>{auditResult.advice}</p>
              {!auditResult.passed ? (
                <div className="hotline-list">
                  {auditResult.missing.map((item) => (
                    <div key={item} className="hotline-item"><span>{item}</span></div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </article>
      </section>

      <section className="dual-grid">
        <article className="case-card">
          <h2>3. 进度实时查询</h2>
          <div className="filters">
            <label>
              申请编号
              <input value={queryNo} onChange={(event) => setQueryNo(event.target.value)} />
            </label>
            <button type="button" className="btn btn--primary" onClick={queryProgress}>查询进度</button>
          </div>
          {progressResult ? (
            <div className="timeline-list">
              {progressResult.timeline.map((item) => (
                <div key={item.step} className="timeline-item">
                  <strong>{item.step}</strong>
                  <span>{item.status}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          ) : null}
        </article>

        <article className="case-card">
          <h2>4. 结果在线反馈</h2>
          {progressResult ? (
            <div className="ai-report">
              <p>案件编号：{progressResult.caseNo}</p>
              <p>{progressResult.feedback}</p>
              <strong>系统已同步推送办理节点与后续诉讼指导。</strong>
            </div>
          ) : (
            <p>请先查询申请进度后查看在线反馈结果。</p>
          )}
        </article>
      </section>
    </>
  )
}

export default ContactPage
