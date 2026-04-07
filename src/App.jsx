import { Route, Routes } from 'react-router-dom'
import PlatformLayout from './components/layout/PlatformLayout'
import HomePage from './pages/HomePage'
import NeedsPage from './pages/NeedsPage'
import CasesPage from './pages/CasesPage'
import ContactPage from './pages/ContactPage'
import AssistantPage from './pages/AssistantPage'
import NotFoundPage from './pages/system/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<PlatformLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/clues" element={<NeedsPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/litigation" element={<ContactPage />} />
        <Route path="/risk" element={<CasesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
