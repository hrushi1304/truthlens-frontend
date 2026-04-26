import { useState, useRef } from 'react'
import { detectText } from '../lib/api'
import TextResult from './TextResult'
import toast from 'react-hot-toast'

export default function TextDetector() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const resultRef = useRef(null)

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const canDetect = wordCount >= 10 && !loading

  const handleDetect = async () => {
    if (!canDetect) return
    setLoading(true)
    setResult(null)
    try {
      const res = await detectText(text)
      setResult(res.data)
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      const msg = err.response?.data?.detail || 'Analysis failed. Check backend is running.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Input area */}
      <div style={styles.inputWrap}>
        <textarea
          value={text}
          onChange={e => { setText(e.target.value); setResult(null) }}
          placeholder="Paste any text here to analyze — article, essay, email, social post...&#10;&#10;Minimum 10 words required for analysis."
          style={styles.textarea}
          disabled={loading}
        />
        {loading && <ScanLine />}
      </div>

      {/* Footer row */}
      <div style={styles.footer}>
        <div style={styles.footerLeft}>
          <span style={{ ...styles.wordCount, color: wordCount < 10 && wordCount > 0 ? '#FF4D6D' : 'var(--muted)' }}>
            {wordCount} words
            {wordCount < 10 && wordCount > 0 && ' — need at least 10'}
          </span>
          {text && (
            <button
              onClick={() => { setText(''); setResult(null) }}
              style={styles.clearBtn}
            >
              Clear
            </button>
          )}
        </div>
        <button
          onClick={handleDetect}
          disabled={!canDetect}
          style={{ ...styles.analyzeBtn, opacity: canDetect ? 1 : 0.45 }}
        >
          {loading ? (
            <><Spinner /> Analyzing…</>
          ) : (
            'Analyze Text →'
          )}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div ref={resultRef} style={styles.resultWrap}>
          <TextResult result={result} />
        </div>
      )}
    </div>
  )
}

function ScanLine() {
  return (
    <div style={styles.scanWrap}>
      <div style={styles.scanLine} />
    </div>
  )
}

function Spinner() {
  return (
    <div style={{
      width: 16, height: 16,
      border: '2px solid rgba(3,4,13,0.25)',
      borderTopColor: '#03040D',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      display: 'inline-block', flexShrink: 0,
    }} />
  )
}

const styles = {
  inputWrap: {
    position: 'relative',
    marginBottom: 14,
  },
  textarea: {
    width: '100%',
    minHeight: 200,
    padding: '16px 18px',
    fontSize: 14,
    lineHeight: 1.75,
    borderRadius: 12,
    resize: 'vertical',
    fontFamily: "'Figtree', sans-serif",
  },
  scanWrap: {
    position: 'absolute', inset: 0,
    borderRadius: 12, overflow: 'hidden',
    pointerEvents: 'none',
  },
  scanLine: {
    position: 'absolute', left: 0, right: 0,
    height: 2,
    background: 'linear-gradient(90deg, transparent, #4FFBDF, transparent)',
    animation: 'scanLine 1.6s linear infinite',
    boxShadow: '0 0 12px #4FFBDF',
  },
  footer: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
  },
  footerLeft: {
    display: 'flex', alignItems: 'center', gap: 14,
  },
  wordCount: {
    fontSize: 13,
  },
  clearBtn: {
    background: 'none', border: 'none',
    color: 'var(--muted)', fontSize: 13,
    cursor: 'pointer', fontFamily: "'Figtree', sans-serif",
    padding: 0,
  },
  analyzeBtn: {
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    border: 'none', borderRadius: 10,
    color: '#03040D', fontFamily: "'Figtree', sans-serif",
    fontWeight: 600, fontSize: 14,
    padding: '11px 26px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', gap: 8,
    transition: 'opacity 0.2s',
  },
  resultWrap: {
    marginTop: 36,
    paddingTop: 36,
    borderTop: '1px solid var(--border)',
    animation: 'fadeUp 0.5s ease both',
  },
}