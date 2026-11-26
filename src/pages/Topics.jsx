import { useState } from 'react'

const TOPICS = [
  {
    name: 'Motion',
    formula: 'speed = distance ÷ time',
    idea: 'How fast something moves and how far it goes in a given time.',
    question: 'A car travels 150 m in 10 s. What is its speed?',
    answer: '15 m/s (150 ÷ 10)',
  },
  {
    name: 'Forces',
    formula: 'force = mass × acceleration (F = m × a)',
    idea: 'A bigger push on the same mass makes it speed up more.',
    question: 'A 4 kg cart accelerates at 3 m/s². What net force acts on it?',
    answer: '12 N (4 × 3)',
  },
  {
    name: 'Energy',
    formula: 'kinetic energy = ½ × mass × speed²',
    idea: 'Moving objects carry energy, and faster objects carry much more of it.',
    question: 'A 2 kg ball moves at 5 m/s. What is its kinetic energy?',
    answer: '25 J (½ × 2 × 5²)',
  },
  {
    name: 'Waves',
    formula: 'wave speed = frequency × wavelength',
    idea: 'Waves carry energy from place to place without moving the matter along.',
    question: 'A wave has frequency 5 Hz and wavelength 2 m. What is its speed?',
    answer: '10 m/s (5 × 2)',
  },
  {
    name: 'Electricity',
    formula: 'voltage = current × resistance (V = I × R)',
    idea: 'Voltage pushes current through a resistor, and resistance limits the current.',
    question: 'A 6 V battery is connected to a 3 Ω resistor. What current flows?',
    answer: '2 A (6 ÷ 3)',
  },
]

function TopicCard({ topic }) {
  const [showAnswer, setShowAnswer] = useState(false)

  return (
    <article
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
      }}
    >
      <h2 style={{ margin: '0 0 8px', fontSize: '22px', color: '#1e3a8a' }}>{topic.name}</h2>
      <p style={{ margin: '0 0 12px', color: '#475569', lineHeight: 1.5 }}>{topic.idea}</p>
      <p
        style={{
          margin: '0 0 16px',
          padding: '10px 12px',
          borderRadius: '8px',
          background: '#eff6ff',
          color: '#1e40af',
          fontFamily: 'ui-monospace, monospace',
        }}
      >
        {topic.formula}
      </p>
      <p style={{ margin: '0 0 12px', fontWeight: 600, color: '#0f172a' }}>Practice: {topic.question}</p>
      <button
        type="button"
        onClick={() => setShowAnswer((shown) => !shown)}
        style={{
          padding: '8px 14px',
          borderRadius: '8px',
          border: '1px solid #2563eb',
          background: showAnswer ? '#2563eb' : '#ffffff',
          color: showAnswer ? '#ffffff' : '#2563eb',
          cursor: 'pointer',
          fontWeight: 600,
        }}
      >
        {showAnswer ? 'Hide answer' : 'Show answer'}
      </button>
      {showAnswer && <p style={{ margin: '12px 0 0', color: '#0f172a' }}>Answer: {topic.answer}</p>}
    </article>
  )
}

export default function Topics() {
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
      <h1 style={{ margin: '0 0 8px', fontSize: '32px', color: '#1e3a8a' }}>Topics</h1>
      <p style={{ margin: '0 0 24px', color: '#475569' }}>
        Pick a topic, read the key formula, then try the practice question.
      </p>
      <div style={{ display: 'grid', gap: '16px', maxWidth: '720px' }}>
        {TOPICS.map((topic) => (
          <TopicCard key={topic.name} topic={topic} />
        ))}
      </div>
    </main>
  )
}
