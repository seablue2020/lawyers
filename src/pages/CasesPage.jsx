import { cases } from '../data/mockData'

function CasesPage() {
  return (
    <main>
      <section className="page-head">
        <h1>案例成果</h1>
        <p>聚焦可复制、可推广的实践经验，用数据与故事共同说明价值。</p>
      </section>

      <section className="case-grid">
        {cases.map((item) => (
          <article key={item.id} className="case-card">
            <h2>{item.name}</h2>
            <p>{item.summary}</p>
            <strong>{item.impact}</strong>
          </article>
        ))}
      </section>
    </main>
  )
}

export default CasesPage
