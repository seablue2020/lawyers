import { NavLink, Outlet } from 'react-router-dom'
import { governancePanels, navModules, platformMeta } from '../../config/platformConfig'

function PlatformLayout() {
  return (
    <div className="gov-shell">
      <header className="gov-header">
        <div className="gov-brand">
          <span className="gov-badge">政务 DEMO</span>
          <div>
            <strong>{platformMeta.fullName}</strong>
            <p>{platformMeta.subtitle}</p>
          </div>
        </div>
      </header>

      <div className="gov-frame">
        <aside className="gov-side">
          <nav className="module-nav" aria-label="系统模块导航">
            {navModules.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.exact} className="module-nav__item">
                <span>{item.label}</span>
                <small>{item.brief}</small>
              </NavLink>
            ))}
          </nav>

          <section className="status-panel" aria-label="平台运行状态">
            {governancePanels.map((panel) => (
              <article key={panel.title} className={`status-card status-card--${panel.tone}`}>
                <p>{panel.title}</p>
                <strong>{panel.value}</strong>
              </article>
            ))}
          </section>
        </aside>

        <main className="gov-content" aria-live="polite">
          <Outlet />
        </main>
      </div>

      <footer className="gov-footer">
        <p>{platformMeta.footerText}</p>
      </footer>
    </div>
  )
}

export default PlatformLayout
