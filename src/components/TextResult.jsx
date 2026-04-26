import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine
} from 'recharts'

export default function TextResult({ result }) {
  const {
    is_ai, confidence, verdict, explanation,
    avg_perplexity, burstiness,
    ai_sentence_count, human_sentence_count, total_sentences,
    sentences, perplexity_chart, keywords,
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
            <p style={{ ...styles.verdictText, color }}>
              {verdict}
            </p>
            <p style={styles.confidenceText}>
              {confidence}% confidence
            </p>
          </div>
        </div>
        <ConfidenceRing value={confidence} color={color} />
      </div>

      {/* ── Explanation ── */}
      <div style={styles.explanationBox}>
        <p style={styles.explanationLabel}>📋 Analysis Explanation</p>
        <p style={styles.explanationText}>{explanation}</p>
      </div>

      {/* ── Key metrics ── */}
      <div style={styles.metricsRow}>
        <MetricCard
          label="Avg Perplexity"
          value={avg_perplexity?.toLocaleString()}
          sub={avg_perplexity < 20000 ? 'Below threshold — AI-like' : 'Above threshold — Human-like'}
          alert={avg_perplexity < 20000}
        />
        <MetricCard
          label="Burstiness"
          value={burstiness?.toFixed(4)}
          sub={burstiness < 0.5 ? 'Low — uniform sentence lengths' : 'High — varied sentence lengths'}
          alert={burstiness < 0.5}
        />
        <MetricCard
          label="AI Sentences"
          value={`${ai_sentence_count} / ${total_sentences}`}
          sub={`${human_sentence_count} sentences appear human-written`}
          alert={ai_sentence_count > human_sentence_count}
        />
      </div>

      {/* ── Sentence highlighting ── */}
      <div style={styles.section}>
        <p style={styles.sectionTitle}>🔍 Sentence-Level Analysis</p>
        <p style={styles.sectionSub}>
          Each sentence is scored individually.
          <span style={styles.legendAI}> Red = AI-generated</span>
          <span style={styles.legendHuman}> Green = Human-written</span>
        </p>
        <div style={styles.sentenceList}>
          {sentences?.map((s, i) => (
            <div
              key={i}
              style={{
                ...styles.sentenceRow,
                background: s.label === 'ai'
                  ? 'rgba(255,77,109,0.07)'
                  : 'rgba(79,251,223,0.05)',
                borderLeft: `3px solid ${s.label === 'ai' ? '#FF4D6D' : '#4FFBDF'}`,
              }}
            >
              <p style={styles.sentenceText}>{s.sentence}</p>
              <div style={styles.sentenceMeta}>
                <span style={{
                  ...styles.sentenceTag,
                  background: s.label === 'ai' ? 'rgba(255,77,109,0.15)' : 'rgba(79,251,223,0.12)',
                  color: s.label === 'ai' ? '#FF4D6D' : '#4FFBDF',
                }}>
                  {s.label === 'ai' ? '⚠ AI' : '✓ Human'}
                </span>
                <span style={styles.perplexityTag}>
                  perplexity: {s.perplexity?.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Perplexity chart ── */}
      {perplexity_chart?.length > 0 && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>📈 Perplexity per Sentence</p>
          <p style={styles.sectionSub}>
            Bars below the red line (20,000) are flagged as AI-generated.
          </p>
          <div style={styles.chartWrap}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={perplexity_chart}
                margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
              >
                <XAxis
                  dataKey="sentence"
                  tick={{ fill: '#5E6280', fontSize: 11 }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#5E6280', fontSize: 10 }}
                  axisLine={false} tickLine={false}
                  tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0D0E20',
                    border: '1px solid rgba(90,100,180,0.2)',
                    borderRadius: 8,
                    fontFamily: "'Figtree', sans-serif",
                    fontSize: 12,
                  }}
                  formatter={(val, name) => [val?.toLocaleString(), 'Perplexity']}
                  labelStyle={{ color: '#EDF0FF', marginBottom: 4 }}
                />
                <ReferenceLine
                  y={20000}
                  stroke="#FF4D6D"
                  strokeDasharray="4 3"
                  label={{
                    value: 'AI threshold (20k)',
                    fill: '#FF4D6D',
                    fontSize: 10,
                    position: 'insideTopRight',
                  }}
                />
                <Bar dataKey="perplexity" radius={[4, 4, 0, 0]}>
                  {perplexity_chart.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.label === 'ai' ? '#FF4D6D' : '#4FFBDF'}
                      opacity={0.85}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Burstiness visual ── */}
      <div style={styles.section}>
        <p style={styles.sectionTitle}>📊 Burstiness Score</p>
        <p style={styles.sectionSub}>
          Measures sentence length variation. Below 0.5 = uniform = AI-like.
        </p>
        <div style={styles.burstWrap}>
          <div style={styles.burstBarBg}>
            <div style={{
              ...styles.burstBarFill,
              width: `${burstiness * 100}%`,
              background: burstiness < 0.5
                ? 'linear-gradient(90deg, #FF4D6D, #FF9466)'
                : 'linear-gradient(90deg, #4FFBDF, #7C6FFF)',
            }} />
            {/* Threshold marker */}
            <div style={styles.burstThreshold} />
          </div>
          <div style={styles.burstLabels}>
            <span style={{ fontSize: 11, color: '#FF4D6D' }}>0 — AI-like</span>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>
              Score: <strong style={{ color: burstiness < 0.5 ? '#FF4D6D' : '#4FFBDF' }}>
                {burstiness?.toFixed(4)}
              </strong>
            </span>
            <span style={{ fontSize: 11, color: '#4FFBDF' }}>1 — Human-like</span>
          </div>
        </div>
      </div>

      {/* ── Keywords ── */}
      {keywords?.length > 0 && (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>🔑 Top Keywords</p>
          <p style={styles.sectionSub}>Most frequent meaningful words in the text.</p>
          <div style={styles.keywordList}>
            {keywords.map(({ word, count }, i) => (
              <div key={word} style={styles.keywordRow}>
                <span style={styles.keywordRank}>#{i + 1}</span>
                <span style={styles.keywordWord}>{word}</span>
                <div style={styles.keywordBarBg}>
                  <div style={{
                    ...styles.keywordBarFill,
                    width: `${(count / keywords[0].count) * 100}%`,
                  }} />
                </div>
                <span style={styles.keywordCount}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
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
      <p style={{ ...styles.metricValue, color: alert ? '#FF4D6D' : '#4FFBDF' }}>
        {value}
      </p>
      <p style={styles.metricSub}>{sub}</p>
    </div>
  )
}

const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 28 },

  // Verdict banner
  banner: {
    borderRadius: 14, padding: '22px 24px',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: 16,
    flexWrap: 'wrap',
  },
  bannerLeft: {
    display: 'flex', alignItems: 'center', gap: 16,
  },
  verdictText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 22, marginBottom: 4,
  },
  confidenceText: {
    color: 'var(--muted)', fontSize: 14,
  },

  // Explanation
  explanationBox: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border)',
    borderRadius: 12, padding: '18px 20px',
  },
  explanationLabel: {
    fontSize: 12, fontWeight: 600,
    color: 'var(--muted)', marginBottom: 8,
    letterSpacing: 0.5,
  },
  explanationText: {
    fontSize: 14, color: 'var(--text)',
    lineHeight: 1.75,
  },

  // Metrics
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

  // Sections
  section: {},
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 15, marginBottom: 6,
  },
  sectionSub: {
    fontSize: 12, color: 'var(--muted)',
    marginBottom: 14, lineHeight: 1.6,
  },
  legendAI: { color: '#FF4D6D', fontWeight: 600 },
  legendHuman: { color: '#4FFBDF', fontWeight: 600 },

  // Sentence list
  sentenceList: {
    display: 'flex', flexDirection: 'column', gap: 8,
  },
  sentenceRow: {
    borderRadius: 9, padding: '12px 14px',
  },
  sentenceText: {
    fontSize: 13, color: 'var(--text)',
    lineHeight: 1.65, marginBottom: 6,
  },
  sentenceMeta: {
    display: 'flex', alignItems: 'center', gap: 10,
  },
  sentenceTag: {
    fontSize: 10, fontWeight: 600,
    padding: '2px 8px', borderRadius: 20,
    letterSpacing: 0.3,
  },
  perplexityTag: {
    fontSize: 11, color: 'var(--muted)',
  },

  // Chart
  chartWrap: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border)',
    borderRadius: 12, padding: '16px 8px',
  },

  // Burstiness
  burstWrap: { display: 'flex', flexDirection: 'column', gap: 8 },
  burstBarBg: {
    height: 12, background: 'rgba(255,255,255,0.05)',
    borderRadius: 6, overflow: 'hidden', position: 'relative',
  },
  burstBarFill: {
    height: '100%', borderRadius: 6,
    transition: 'width 1.2s cubic-bezier(.22,.61,.36,1)',
  },
  burstThreshold: {
    position: 'absolute', left: '50%', top: 0, bottom: 0,
    width: 2, background: 'rgba(255,255,255,0.2)',
  },
  burstLabels: {
    display: 'flex', justifyContent: 'space-between',
  },

  // Keywords
  keywordList: { display: 'flex', flexDirection: 'column', gap: 8 },
  keywordRow: {
    display: 'flex', alignItems: 'center', gap: 10,
  },
  keywordRank: { fontSize: 11, color: 'var(--muted2)', width: 22, flexShrink: 0 },
  keywordWord: {
    fontSize: 13, fontWeight: 500, color: 'var(--text)',
    width: 110, flexShrink: 0,
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  },
  keywordBarBg: {
    flex: 1, height: 6, background: 'rgba(255,255,255,0.05)',
    borderRadius: 3, overflow: 'hidden',
  },
  keywordBarFill: {
    height: '100%', borderRadius: 3,
    background: 'linear-gradient(90deg, #4FFBDF, #7C6FFF)',
    transition: 'width 1s ease',
  },
  keywordCount: { fontSize: 12, color: 'var(--muted)', width: 20, textAlign: 'right' },
}