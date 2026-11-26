const STATS = [
  { label: 'Topics studied', value: '5', note: 'of 5 topics' },
  { label: 'Questions answered', value: '42', note: 'this week' },
  { label: 'Average score', value: '78%', note: 'last 10 answers' },
  { label: 'Study streak', value: '6 days', note: 'keep it going' },
]

const DAILY = [
  { day: 'Mon', count: 5 },
  { day: 'Tue', count: 8 },
  { day: 'Wed', count: 4 },
  { day: 'Thu', count: 9 },
  { day: 'Fri', count: 6 },
  { day: 'Sat', count: 7 },
  { day: 'Sun', count: 3 },
]

const PROGRESS = [
  { name: 'Motion', percent: 80 },
  { name: 'Forces', percent: 65 },
  { name: 'Energy', percent: 45 },
  { name: 'Waves', percent: 30 },
  { name: 'Electricity', percent: 55 },
]

const cardStyle = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
}

export default function Dashboard() {
  const maxCount = Math.max(...DAILY.map((item) => item.count))

  return (
    <main
      style={{
        minHeight: 'calc(100vh - 60px)',
        padding: '32px 24px',
        fontFamily: 'system-ui, sans-serif',
        background: '#f8fafc',
        color: '#0f172a',
      }}
    >
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', margin: '0 0 4px', color: '#1e3a8a' }}>Dashboard</h1>
        <p style={{ margin: '0 0 24px', color: '#64748b' }}>Sample numbers, for layout only.</p>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          {STATS.map((stat) => (
            <article key={stat.label} style={cardStyle}>
              <p style={{ margin: '0 0 8px', color: '#475569' }}>{stat.label}</p>
              <p style={{ margin: '0 0 4px', fontSize: '30px', fontWeight: 700, color: '#1e3a8a' }}>
                {stat.value}
              </p>
              <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>{stat.note}</p>
            </article>
          ))}
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '16px',
          }}
        >
          <article style={cardStyle}>
            <h2 style={{ margin: '0 0 16px', fontSize: '20px', color: '#1e3a8a' }}>
              Questions answered this week
            </h2>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '12px',
                height: '200px',
                borderBottom: '1px solid #cbd5e1',
              }}
            >
              {DAILY.map((item) => (
                <div
                  key={item.day}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    height: '100%',
                  }}
                >
                  <span style={{ marginBottom: '4px', fontSize: '13px', color: '#475569' }}>
                    {item.count}
                  </span>
                  <div
                    title={`${item.day}: ${item.count} questions`}
                    style={{
                      width: '100%',
                      height: `${(item.count / maxCount) * 80}%`,
                      borderRadius: '6px 6px 0 0',
                      background: '#2563eb',
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              {DAILY.map((item) => (
                <span
                  key={item.day}
                  style={{ flex: 1, textAlign: 'center', fontSize: '13px', color: '#64748b' }}
                >
                  {item.day}
                </span>
              ))}
            </div>
          </article>

          <article style={cardStyle}>
            <h2 style={{ margin: '0 0 16px', fontSize: '20px', color: '#1e3a8a' }}>
              Progress by topic
            </h2>
            {PROGRESS.map((topic) => (
              <div key={topic.name} style={{ marginBottom: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                    fontSize: '14px',
                    color: '#334155',
                  }}
                >
                  <span>{topic.name}</span>
                  <span>{topic.percent}%</span>
                </div>
                <div style={{ height: '10px', borderRadius: '5px', background: '#e2e8f0' }}>
                  <div
                    title={`${topic.name}: ${topic.percent}%`}
                    style={{
                      width: `${topic.percent}%`,
                      height: '100%',
                      borderRadius: '5px',
                      background: '#2563eb',
                    }}
                  />
                </div>
              </div>
            ))}
          </article>
        </section>
      </div>
    </main>
  )
}
