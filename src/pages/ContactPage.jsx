import { useState } from 'react'

const initialForm = {
  name: '',
  phone: '',
  org: '',
  intent: '',
}

function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate(data) {
    const nextErrors = {}
    if (!data.name.trim()) nextErrors.name = '请填写联系人姓名'
    if (!/^1\d{10}$/.test(data.phone.trim())) nextErrors.phone = '请填写有效的 11 位手机号'
    if (!data.org.trim()) nextErrors.org = '请填写单位名称'
    if (data.intent.trim().length < 10) nextErrors.intent = '请至少填写 10 个字的合作意向'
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
    <main>
      <section className="page-head">
        <h1>联系报名</h1>
        <p>填写基础信息即可完成意向登记，当前为前端模拟提交流程。</p>
      </section>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          联系人姓名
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
          单位名称
          <input value={form.org} onChange={(event) => updateField('org', event.target.value)} />
          {errors.org ? <small>{errors.org}</small> : null}
        </label>

        <label>
          合作意向
          <textarea
            rows={5}
            value={form.intent}
            onChange={(event) => updateField('intent', event.target.value)}
            placeholder="例如：希望参与青少年法治课堂内容共建..."
          />
          {errors.intent ? <small>{errors.intent}</small> : null}
        </label>

        <button className="btn btn--primary" type="submit">
          提交报名
        </button>

        {submitted ? <p className="submit-ok">提交成功，我们会在 3 个工作日内联系你。</p> : null}
      </form>
    </main>
  )
}

export default ContactPage
