import { useState } from 'react'
import Navbar from '../components/Navbar'
import TextDetector from '../components/TextDetector'
import ImageDetector from '../components/ImageDetector'

export default function Detect() {
  const [tab, setTab] = useState('text')

  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.heading}>AI Content Detector</h1>
          <p style={styles.sub}>
            Analyze text or images for AI-generated signatures with full visual breakdown.
          </p>
        </div>

        {/* Tab switcher */}
        <div style={styles.tabBar}>
          <button
            onClick={() => setTab('text')}
            style={{
              ...styles.tab,
              background: tab === 'text' ? 'rgba(79,251,223,0.1)' : 'transparent',
              color: tab === 'text' ? 'var(--accent)' : 'var(--muted)',
              border: tab === 'text'
                ? '1px solid rgba(79,251,223,0.2)'
                : '1px solid transparent',
            }}
          >
            📝 Text Analysis
          </button>
          <button
            onClick={() => setTab('image')}
            style={{
              ...styles.tab,
              background: tab === 'image' ? 'rgba(79,251,223,0.1)' : 'transparent',
              color: tab === 'image' ? 'var(--accent)' : 'var(--muted)',
              border: tab === 'image'
                ? '1px solid rgba(79,251,223,0.2)'
                : '1px solid transparent',
            }}
          >
            🖼️ Image Analysis
          </button>
        </div>

        {/* Detector panel */}
        <div style={styles.panel}>
          {tab === 'text' ? <TextDetector /> : <ImageDetector />}
        </div>
      </main>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
  main: {
    maxWidth: 900, margin: '0 auto',
    padding: '48px 24px',
  },
  header: {
    marginBottom: 32,
    animation: 'fadeUp 0.45s ease both',
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 28, marginBottom: 8,
  },
  sub: { color: 'var(--muted)', fontSize: 14 },
  tabBar: {
    display: 'flex', gap: 8,
    marginBottom: 28,
    animation: 'fadeUp 0.45s 0.08s ease both',
  },
  tab: {
    padding: '10px 22px', borderRadius: 9,
    fontFamily: "'Figtree', sans-serif",
    fontWeight: 500, fontSize: 14,
    cursor: 'pointer', transition: 'all 0.2s',
  },
  panel: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16, padding: '28px',
    animation: 'fadeUp 0.45s 0.16s ease both',
  },
}