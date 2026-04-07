import { NavLink, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NeedsPage from './pages/NeedsPage'
import CasesPage from './pages/CasesPage'
import ContactPage from './pages/ContactPage'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/needs', label: '需求榜单' },
  { to: '/cases', label: '案例成果' },
  { to: '/contact', label: '联系报名' },
]

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand__badge">DEMO</span>
          <div>
            <strong>青朗法治平台</strong>
            <p>法治建设专项赛网站原型</p>
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/needs" element={<NeedsPage />} />
        <Route path="/cases" element={<CasesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <footer className="site-footer">
        <p>2026 青朗法治专项赛 Demo · 前端演示版本</p>
      </footer>
    </div>
  )
}

export default App
