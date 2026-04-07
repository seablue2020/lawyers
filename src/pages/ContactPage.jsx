import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import { useServiceData } from '../hooks/useServiceData'
import { getLitigationSteps } from '../services/platformService'

const initialForm = {
  name: '',
  phone: '',
  company: '',
  claim: '',
}

function ContactPage() {
  const { data: litigationSteps, loading } = useServiceData(getLitigationSteps, [])
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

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
      setSubmitted(false)
      return
    }
    setSubmitted(true)
    setForm(initialForm)
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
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

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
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

        {submitted ? <p className="submit-ok">提交成功，系统已生成申请编号（demo）：SQ-2026-041。 </p> : null}
      </form>
    </>
  )
}

export default ContactPage
