import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main
      style={{
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
        fontFamily: 'system-ui, sans-serif',
        background: '#f8fafc',
        color: '#0f172a',
      }}
    >
      <h1 style={{ fontSize: '40px', margin: '0 0 12px', color: '#1e3a8a' }}>Physics Helper</h1>
      <p style={{ maxWidth: '520px', fontSize: '18px', lineHeight: 1.5, color: '#475569' }}>
        Your study companion for physics class. Look up the key formulas for each topic and test
        yourself with a quick practice question.
      </p>
      <Link
        to="/topics"
        style={{
          marginTop: '20px',
          padding: '12px 24px',
          borderRadius: '8px',
          background: '#2563eb',
          color: '#ffffff',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        Browse topics
      </Link>
    </main>
  )
}
