import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Topics from './pages/Topics.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  return (
    <HashRouter>
      <nav
        style={{
          display: 'flex',
          gap: '20px',
          padding: '16px 24px',
          fontFamily: 'system-ui, sans-serif',
          borderBottom: '1px solid #e2e8f0',
          background: '#ffffff',
        }}
      >
        <strong style={{ color: '#1e3a8a', marginRight: 'auto' }}>Physics Helper</strong>
        <Link to="/" style={{ color: '#2563eb', textDecoration: 'none' }}>Home</Link>
        <Link to="/topics" style={{ color: '#2563eb', textDecoration: 'none' }}>Topics</Link>
        <Link to="/dashboard" style={{ color: '#2563eb', textDecoration: 'none' }}>Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topics" element={<Topics />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </HashRouter>
  )
}
