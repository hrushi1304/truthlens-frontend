export default function ImageResult({ result, imagePreview }) {
  const {
    is_ai, confidence, verdict, explanation,
    ai_score, flagged_patches, total_patches, heatmap,
  } = result

  const color = is_ai ? '#FF4D6D' : '#4FFBDF'

  return (
    <div style={styles.wrap}>

      {/* ── Verdict banner ── */}
      <div style={{
        ...styles.banner,
        background: is_ai ? 'rgba(255,77,109,0.07)' : 'rgba(79,251,223,0.07)',
        border: `1px solid ${is_ai ? 'rgba(255,77,109,0.2)' : 'rgba(79,251,223,0.18)'}`,
      }}>
        <div style={styles.bannerLeft}>
          <span style={{ fontSize: 32 }}>{is_ai ? '⚠️' : '✅'}</span>
          <div>
            <p style={{ ...styles.verdictText, color }}>{verdict}</p>
            <p style={styles.confidenceText}>{confidence}% confidence</p>
          </div>
        </div>
        <ConfidenceRing value={confidence} color={color} />
      </div>

      {/* ── Explanation ── */}
      <div style={styles.explanationBox}>
        <p style={styles.explanationLabel}>📋 Analysis Explanation</p>
        <p style={styles.explanationText}>{explanation}</p>
      </div>

      {/* ── Metrics ── */}
      <div style={styles.metricsRow}>
        <MetricCard
          label="AI Score"
          value={ai_score?.toFixed(4)}
          sub={ai_score > 0.5 ? 'Above 0.5 threshold — AI detected' : 'Below 0.5 — Authentic'}
          alert={ai_score > 0.5}
        />
        <MetricCard
          label="Flagged Patches"
          value={`${flagged_patches} / ${total_patches}`}
          sub="Patches with suspicious AI texture signatures"
          alert={flagged_patches > total_patches * 0.3}
        />
        <MetricCard
          label="Confidence"
          value={`${confidence}%`}
          sub={confidence > 75 ? 'High certainty result' : 'Moderate certainty result'}
          alert={is_ai}
        />
      </div>

      {/* ── Heatmap + image side by side ── */}
      <div style={styles.section}>
        <p style={styles.sectionTitle}>🔥 Patch Heatmap Analysis</p>
        <p style={styles.sectionSub}>
          Image divided into {total_patches} patches. Each patch scored by CLIP ViT-B/32.
          <span style={{ color: '#FF4D6D', fontWeight: 600 }}> Red = AI-generated region. </span>
          <span style={{ color: '#FFCC44', fontWeight: 600 }}>Yellow = suspicious. </span>
          <span style={{ color: '#4FFBDF', fontWeight: 600 }}>Cyan = authentic.</span>
        </p>

        <div style={styles.heatmapRow}>
          {/* Original image */}
          <div style={styles.heatmapImgWrap}>
            <p style={styles.heatmapLabel}>Original Image</p>
            <img
              src={imagePreview}
              alt="original"
              style={styles.heatmapImg}
            />
          </div>

          {/* Heatmap grid */}
          <div style={styles.heatmapGridWrap}>
            <p style={styles.heatmapLabel}>Patch Heatmap</p>
            <div style={styles.heatmapGrid}>
              {heatmap?.map((row, i) =>
                row.map((score, j) => (
                  <div
                    key={`${i}-${j}`}
                    title={`Patch (${i},${j}) — AI score: ${score}`}
                    style={{
                      ...styles.patch,
                      background: getPatchColor(score),
                      boxShadow: score > 0.7
                        ? `0 0 6px rgba(255,77,109,${score - 0.3})`
                        : 'none',
                    }}
                  />
                ))
              )}
            </div>
            {/* Color legend */}
            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <div style={{ ...styles.legendDot, background: '#FF4D6D' }} />
                <span>AI &gt; 0.7</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{ ...styles.legendDot, background: '#FFAA33' }} />
                <span>Suspicious 0.5–0.7</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{ ...styles.legendDot, background: 'rgba(79,251,223,0.3)' }} />
                <span>Authentic &lt; 0.5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Score distribution ── */}
      <div style={styles.section}>
        <p style={styles.sectionTitle}>📊 Patch Score Distribution</p>
        <p style={styles.sectionSub}>
          Shows how many patches fall into each AI probability range.
        </p>
        <PatchDistribution heatmap={heatmap} />
      </div>
    </div>
  )
}

// ── Color mapping for heatmap patches ────────────────────────────────────────
function getPatchColor(score) {
  if (score > 0.75) return `rgba(255,77,109,${0.5 + score * 0.4})`
  if (score > 0.6)  return `rgba(255,160,60,${0.4 + score * 0.4})`
  if (score > 0.45) return `rgba(255,220,80,${0.3 + score * 0.3})`
  return `rgba(79,251,223,${0.05 + score * 0.2})`
}

// ── Patch distribution bar chart ─────────────────────────────────────────────
function PatchDistribution({ heatmap }) {
  if (!heatmap) return null
  const flat = heatmap.flat()
  const bins = [
    { label: '0–0.25', range: [0, 0.25], color: '#4FFBDF' },
    { label: '0.25–0.5', range: [0.25, 0.5], color: '#7C6FFF' },
    { label: '0.5–0.75', range: [0.5, 0.75], color: '#FFAA33' },
    { label: '0.75–1.0', range: [0.75, 1.0], color: '#FF4D6D' },
  ]
  const counts = bins.map(b => ({
    ...b,
    count: flat.filter(s => s >= b.range[0] && s < b.range[1]).length,
  }))
  const max = Math.max(...counts.map(b => b.count), 1)

  return (
    <div style={styles.distWrap}>
      {counts.map(({ label, count, color }) => (
        <div key={label} style={styles.distRow}>
          <span style={styles.distLabel}>{label}</span>
          <div style={styles.distBarBg}>
            <div style={{
              ...styles.distBarFill,
              width: `${(count / max) * 100}%`,
              background: color,
            }} />
          </div>
          <span style={styles.distCount}>{count} patches</span>
        </div>
      ))}
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────
function ConfidenceRing({ value, color }) {
  const r = 44
  const circ = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: 110, height: 110, flexShrink: 0 }}>
      <svg width={110} height={110} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={55} cy={55} r={r} fill="none"
          stroke="rgba(255,255,255,0.05)" strokeWidth={8} />
        <circle cx={55} cy={55} r={r} fill="none"
          stroke={color} strokeWidth={8}
          strokeDasharray={`${(value / 100) * circ} ${circ}`}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dasharray 1.2s cubic-bezier(.22,.61,.36,1)',
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700, fontSize: 22, color, lineHeight: 1,
        }}>{value}%</span>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: 1.5, marginTop: 2 }}>
          CONF.
        </span>
      </div>
    </div>
  )
}

function MetricCard({ label, value, sub, alert }) {
  return (
    <div style={styles.metricCard}>
      <p style={styles.metricLabel}>{label}</p>
      <p style={{ ...styles.metricValue, color: alert ? '#FF4D6D' : '#4FFBDF' }}>{value}</p>
      <p style={styles.metricSub}>{sub}</p>
    </div>
  )
}

const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 28 },
  banner: {
    borderRadius: 14, padding: '22px 24px',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
  },
  bannerLeft: { display: 'flex', alignItems: 'center', gap: 16 },
  verdictText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 22, marginBottom: 4,
  },
  confidenceText: { color: 'var(--muted)', fontSize: 14 },
  explanationBox: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border)',
    borderRadius: 12, padding: '18px 20px',
  },
  explanationLabel: {
    fontSize: 12, fontWeight: 600,
    color: 'var(--muted)', marginBottom: 8, letterSpacing: 0.5,
  },
  explanationText: { fontSize: 14, color: 'var(--text)', lineHeight: 1.75 },
  metricsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: 12,
  },
  metricCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--border)',
    borderRadius: 10, padding: '14px 16px',
  },
  metricLabel: {
    fontSize: 10, color: 'var(--muted)',
    letterSpacing: 1.2, marginBottom: 6, fontWeight: 600,
  },
  metricValue: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 20, marginBottom: 4,
  },
  metricSub: { fontSize: 11, color: 'var(--muted)', lineHeight: 1.4 },
  section: {},
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 15, marginBottom: 6,
  },
  sectionSub: { fontSize: 12, color: 'var(--muted)', marginBottom: 14, lineHeight: 1.6 },
  heatmapRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 20,
  },
  heatmapImgWrap: {},
  heatmapLabel: {
    fontSize: 11, color: 'var(--muted)',
    letterSpacing: 1, marginBottom: 10, fontWeight: 600,
  },
  heatmapImg: {
    width: '100%', borderRadius: 10,
    objectFit: 'contain', maxHeight: 280,
    background: 'rgba(0,0,0,0.3)', display: 'block',
  },
  heatmapGridWrap: {},
  heatmapGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)',
    gap: 3, aspectRatio: '1',
    background: 'rgba(0,0,0,0.3)',
    borderRadius: 10, padding: 8,
  },
  patch: {
    borderRadius: 3, transition: 'background 0.3s',
  },
  legend: {
    display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap',
  },
  legendItem: {
    display: 'flex', alignItems: 'center', gap: 6,
    fontSize: 11, color: 'var(--muted)',
  },
  legendDot: {
    width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
  },
  distWrap: { display: 'flex', flexDirection: 'column', gap: 10 },
  distRow: {
    display: 'flex', alignItems: 'center', gap: 12,
  },
  distLabel: {
    fontSize: 12, color: 'var(--muted)',
    width: 70, flexShrink: 0,
  },
  distBarBg: {
    flex: 1, height: 8,
    background: 'rgba(255,255,255,0.05)',
    borderRadius: 4, overflow: 'hidden',
  },
  distBarFill: {
    height: '100%', borderRadius: 4,
    transition: 'width 1s ease',
  },
  distCount: {
    fontSize: 12, color: 'var(--muted)',
    width: 70, textAlign: 'right', flexShrink: 0,
  },
}