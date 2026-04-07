import { Link } from 'react-router-dom'
import { stats } from '../data/mockData'

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">青朗法治 · 专项赛 Demo</p>
          <h1>用数字化能力，让法治建设可感知、可参与、可衡量</h1>
          <p>
            这是一个面向评审演示的前端原型，覆盖需求发布、成果展示与报名参与三条核心路径。
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/needs">
              查看需求榜单
            </Link>
            <Link className="btn btn--ghost" to="/contact">
              立即报名参与
            </Link>
          </div>
        </div>
        <div className="hero__panel">
          <h2>关键指标</h2>
          <div className="stats-grid">
            {stats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <article>
          <h3>需求精准对接</h3>
          <p>将需求按照领域、紧急度、主管单位结构化，提升资源匹配效率。</p>
        </article>
        <article>
          <h3>过程可追踪</h3>
          <p>通过阶段进度、成果指标和反馈记录，形成完整项目闭环。</p>
        </article>
        <article>
          <h3>成果可传播</h3>
          <p>统一展示典型案例与社会价值，增强公众参与和品牌影响力。</p>
        </article>
      </section>
    </main>
  )
}

export default HomePage
