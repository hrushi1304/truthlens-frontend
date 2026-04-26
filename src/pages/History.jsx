import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/Navbar'

export default function History() {
  const { user } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    setLoading(true)

    try {
      const session = JSON.parse(
        localStorage.getItem(
          Object.keys(localStorage).find(k => k.startsWith("sb-"))
        )
      )

      const token = session?.access_token

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/history/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()

      setRecords(data.records || [])

    } catch (err) {
      console.error("History fetch error:", err)
      setRecords([])
    }

    setLoading(false)
  }

  const formatTime = (ts) => {
    const d = new Date(ts)
    return d.toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Detection History</h1>
            <p style={styles.sub}>All your past analyses, saved automatically</p>
          </div>
          <button onClick={fetchHistory} style={styles.refreshBtn}>
            ↻ Refresh
          </button>
        </div>

        {loading ? (
          <div style={styles.centered}>
            <div style={styles.spinner} />
          </div>
        ) : records.length === 0 ? (
          <div style={styles.emptyBox}>
            <p style={styles.emptyIcon}>📭</p>
            <p style={styles.emptyTitle}>No analyses yet</p>
            <p style={styles.emptyDesc}>
              Go to the Detector page and analyze some text or images.
              Your results will appear here automatically.
            </p>
          </div>
        ) : (
          <div style={styles.table}>
            {/* Table header */}
            <div style={styles.tableHead}>
              <span style={styles.th}>Type</span>
              <span style={styles.th}>Verdict</span>
              <span style={styles.th}>Confidence</span>
              <span style={styles.th}>Preview</span>
              <span style={styles.th}>Date</span>
            </div>

            {/* Rows */}
            {records.map((row) => {
              const isAI = row.label?.toLowerCase().includes('ai')
              return (
                <div key={row.id} style={styles.tableRow}>
                  {/* Type */}
                  <span style={styles.typeTag}>
                    {row.type === 'text' ? '📝 Text' : '🖼️ Image'}
                  </span>

                  {/* Verdict */}
                  <span style={{
                    ...styles.verdictTag,
                    background: isAI ? 'rgba(255,77,109,0.12)' : 'rgba(79,251,223,0.1)',
                    color: isAI ? '#FF4D6D' : '#4FFBDF',
                    border: `1px solid ${isAI ? 'rgba(255,77,109,0.2)' : 'rgba(79,251,223,0.18)'}`,
                  }}>
                    {isAI ? '⚠ AI Generated' : '✓ Human'}
                  </span>

                  {/* Confidence bar */}
                  <div style={styles.confWrap}>
                    <div style={styles.confBarBg}>
                      <div style={{
                        ...styles.confBarFill,
                        width: `${row.confidence}%`,
                        background: isAI
                          ? 'linear-gradient(90deg, #FF4D6D, #FF6B9D)'
                          : 'linear-gradient(90deg, #4FFBDF, #7C6FFF)',
                      }} />
                    </div>
                    <span style={styles.confNum}>{row.confidence}%</span>
                  </div>

                  {/* Preview */}
                  <span style={styles.preview}>{row.preview}</span>

                  {/* Date */}
                  <span style={styles.date}>{formatTime(row.created_at)}</span>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
  },
  main: {
    maxWidth: 1100, margin: '0 auto',
    padding: '48px 24px',
    animation: 'fadeUp 0.45s ease both',
  },
  header: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 16,
    marginBottom: 36,
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 28,
    marginBottom: 6,
  },
  sub: { color: 'var(--muted)', fontSize: 14 },
  refreshBtn: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--border)',
    color: 'var(--muted)', borderRadius: 8,
    padding: '8px 18px', fontSize: 13,
    cursor: 'pointer',
    fontFamily: "'Figtree', sans-serif",
    transition: 'all 0.2s',
  },
  centered: {
    display: 'flex', justifyContent: 'center',
    paddingTop: 80,
  },
  spinner: {
    width: 36, height: 36,
    border: '3px solid rgba(79,251,223,0.15)',
    borderTopColor: '#4FFBDF',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  emptyBox: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: '64px 24px',
    textAlign: 'center',
  },
  emptyIcon: { fontSize: 44, marginBottom: 16 },
  emptyTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 20, marginBottom: 10,
  },
  emptyDesc: {
    color: 'var(--muted)', fontSize: 14,
    lineHeight: 1.7, maxWidth: 380, margin: '0 auto',
  },
  table: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16, overflow: 'hidden',
  },
  tableHead: {
    display: 'grid',
    gridTemplateColumns: '100px 140px 180px 1fr 160px',
    gap: 12, padding: '14px 22px',
    borderBottom: '1px solid var(--border)',
    background: 'rgba(255,255,255,0.02)',
  },
  th: {
    fontSize: 11, color: 'var(--muted)',
    letterSpacing: 1.2, fontWeight: 600,
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '100px 140px 180px 1fr 160px',
    gap: 12, padding: '16px 22px',
    borderBottom: '1px solid var(--border)',
    alignItems: 'center',
    transition: 'background 0.15s',
  },
  typeTag: {
    fontSize: 12, color: 'var(--muted)',
    background: 'rgba(255,255,255,0.04)',
    borderRadius: 6, padding: '3px 8px',
    display: 'inline-block',
  },
  verdictTag: {
    fontSize: 11, fontWeight: 600,
    borderRadius: 20, padding: '4px 12px',
    display: 'inline-block', whiteSpace: 'nowrap',
  },
  confWrap: {
    display: 'flex', alignItems: 'center', gap: 8,
  },
  confBarBg: {
    flex: 1, height: 5,
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 3, overflow: 'hidden',
  },
  confBarFill: {
    height: '100%', borderRadius: 3,
    transition: 'width 0.8s ease',
  },
  confNum: {
    fontSize: 12, color: 'var(--muted)',
    flexShrink: 0, width: 32,
  },
  preview: {
    fontSize: 12, color: 'var(--muted)',
    overflow: 'hidden', textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  date: { fontSize: 11, color: 'var(--muted2)' },
}