import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom"
import Navbar from '../components/Navbar'

export default function Landing() {
  const navigate = useNavigate()

  const isLoggedIn = Object.keys(localStorage).some(key =>
    key.includes("auth-token")
  )
  return (
    <div style={styles.page}>
      <Navbar />

      {/* Background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.badge}>
          <span style={styles.badgeDot} />
          <span style={styles.badgeText}>
            Statistical & Behavioral AI Analysis
          </span>
        </div>

        <h1 style={styles.h1}>
          Detect AI.<br />
          <span className="shimmer-text">Defend Truth.</span>
        </h1>

        <p style={styles.heroSub}>
          Unified detection of AI-generated text and images using
          GPT-2 perplexity, NLTK burstiness scoring, and
          CLIP ViT patch forensics — with full visual explanations.
        </p>

        <div style={styles.heroBtns}>
          <button
            style={styles.primaryBtn}
            onClick={() => {
              if (isLoggedIn) {
                navigate("/detect")
              } else {
                navigate("/signup")
              }
            }}
          >
            Start Detecting Free
          </button>
          {!isLoggedIn && (
            <Link to="/login" style={styles.ghostBtn}>
              Sign in →
            </Link>
          )}
        </div>

        <p style={styles.heroNote}>
          Free to use · Email verification required · Results saved to your account
        </p>
      </section>

      {/* Stats bar */}
      <section style={styles.statsBar}>
        {[
          { val: '≥99%', label: 'Text Detection Accuracy', sub: 'GPT-2 Perplexity + Burstiness' },
          { val: '≥98%', label: 'Image Detection AP', sub: 'CLIP ViT + PatchShuffle' },
          { val: '<3s', label: 'Real-time Analysis', sub: 'Avg. response time' },
          { val: '2-in-1', label: 'Unified Pipeline', sub: 'Text + Image detection' },
        ].map(({ val, label, sub }) => (
          <div key={val} style={styles.stat}>
            <p style={styles.statVal}>{val}</p>
            <p style={styles.statLabel}>{label}</p>
            <p style={styles.statSub}>{sub}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section style={styles.section}>
        <p style={styles.sectionEyebrow}>HOW IT WORKS</p>
        <h2 style={styles.sectionTitle}>
          From input to verdict in{' '}
          <span className="grad">seconds</span>
        </h2>

        <div style={styles.stepsGrid}>
          {[
            {
              n: '01', icon: '📥',
              title: 'Upload Content',
              desc: 'Paste text or drag & drop an image after logging in. The system automatically detects your input type and routes it correctly.',
            },
            {
              n: '02', icon: '⚙️',
              title: 'Feature Extraction',
              desc: 'Text: GPT-2 computes perplexity per sentence. NLTK measures burstiness. Image: CLIP ViT-B/32 extracts patch embeddings via PatchShuffle.',
            },
            {
              n: '03', icon: '🔬',
              title: 'Classification',
              desc: 'Rule-based thresholds for text (Perplexity ≤20K + Burstiness ≤0.25 = AI). Ensemble FC classifiers for image patch embeddings.',
            },
            {
              n: '04', icon: '📊',
              title: 'Visual Explanation',
              desc: 'Sentence-level highlighting, perplexity chart per sentence, burstiness score, keyword frequency — or patch heatmap overlaid on your image.',
            },
          ].map(({ n, icon, title, desc }) => (
            <div key={n} style={styles.stepCard}>
              <span style={styles.stepN}>{n}</span>
              <div style={styles.stepIcon}>{icon}</div>
              <h3 style={styles.stepTitle}>{title}</h3>
              <p style={styles.stepDesc}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What you get section */}
      <section style={styles.section}>
        <p style={styles.sectionEyebrow}>RESULTS</p>
        <h2 style={styles.sectionTitle}>
          Not just a score —{' '}
          <span className="grad">full analysis</span>
        </h2>

        <div style={styles.resultsGrid}>
          {/* Text result preview */}
          <div style={styles.resultCard}>
            <p style={styles.resultCardLabel}>📝 Text Analysis</p>
            <div style={styles.resultCardInner}>
              <div style={styles.sentencePreview}>
                <div style={styles.sentenceAI}>
                  The quantum entanglement phenomenon suggests a fundamental interconnectedness of particles.
                  <span style={styles.aiTag}>AI • perplexity: 8,420</span>
                </div>
                <div style={styles.sentenceHuman}>
                  I remember the first time I tried to understand this — my professor drew it on a napkin.
                  <span style={styles.humanTag}>Human • perplexity: 34,210</span>
                </div>
                <div style={styles.sentenceAI}>
                  Statistical models confirm the non-local correlation between entangled quantum states.
                  <span style={styles.aiTag}>AI • perplexity: 9,880</span>
                </div>
              </div>
              <div style={styles.metricsRow}>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>PERPLEXITY</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D' }}>12,564</p>
                  <p style={styles.metricSub}>Low — AI-like</p>
                </div>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>BURSTINESS</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D' }}>0.17</p>
                  <p style={styles.metricSub}>Uniform — AI-like</p>
                </div>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>VERDICT</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D', fontSize: 13 }}>AI GEN</p>
                  <p style={styles.metricSub}>91% confidence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image result preview */}
          <div style={styles.resultCard}>
            <p style={styles.resultCardLabel}>🖼️ Image Analysis</p>
            <div style={styles.resultCardInner}>
              <div style={styles.patchGridWrap}>
                <p style={styles.patchLabel}>PATCH HEATMAP — suspicious regions highlighted</p>
                <div style={styles.patchGrid}>
                  {Array.from({ length: 64 }, (_, i) => {
                    const hot = [2,3,9,10,11,17,18,19,25,26,33,34,41,42].includes(i)
                    const warm = [4,16,20,27,28,35,40,43].includes(i)
                    return (
                      <div key={i} style={{
                        borderRadius: 3,
                        background: hot
                          ? 'rgba(255,77,109,0.75)'
                          : warm
                            ? 'rgba(255,200,60,0.5)'
                            : 'rgba(79,251,223,0.08)',
                      }} />
                    )
                  })}
                </div>
              </div>
              <div style={styles.metricsRow}>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>AI SCORE</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D' }}>0.87</p>
                  <p style={styles.metricSub}>High risk</p>
                </div>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>PATCHES</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D' }}>22/64</p>
                  <p style={styles.metricSub}>Flagged regions</p>
                </div>
                <div style={styles.metricBox}>
                  <p style={styles.metricLabel}>VERDICT</p>
                  <p style={{ ...styles.metricVal, color: '#FF4D6D', fontSize: 13 }}>AI GEN</p>
                  <p style={styles.metricSub}>87% confidence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <h2 style={styles.ctaTitle}>Ready to detect AI content?</h2>
          <p style={styles.ctaSub}>
            Create a free account. Verify your email. Start analyzing instantly.
          </p>
          {!isLoggedIn && (
            <Link to="/signup" style={{ ...styles.primaryBtn }}>
              Create Free Account
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          <div style={styles.logoIcon}>🔍</div>
          <span style={styles.logoText}>TruthLens</span>
        </div>
        <p style={styles.footerSub}>
          Detection of AI Content using Statistical & Behavioral Analysis
        </p>
        <p style={styles.footerCredit}>
          TY04 Mini Project · Atharva · Hrushikesh · Neeraj · Yash · Mentor: Prof. Vandana Soni
        </p>
      </footer>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
    position: 'relative',
    overflow: 'hidden',
  },
  orb1: {
    position: 'fixed', width: 700, height: 700, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(79,251,223,0.055), transparent 70%)',
    top: '-10%', left: '25%', pointerEvents: 'none',
    animation: 'orbFloat 14s ease-in-out infinite',
  },
  orb2: {
    position: 'fixed', width: 500, height: 500, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124,111,255,0.05), transparent 70%)',
    bottom: '5%', right: '5%', pointerEvents: 'none',
    animation: 'orbFloat 17s 5s ease-in-out infinite',
  },
  orb3: {
    position: 'fixed', width: 350, height: 350, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,107,157,0.04), transparent 70%)',
    top: '50%', left: '2%', pointerEvents: 'none',
    animation: 'orbFloat 11s 8s ease-in-out infinite',
  },

  // Hero
  hero: {
    padding: '100px 32px 70px',
    textAlign: 'center',
    position: 'relative', zIndex: 1,
    animation: 'fadeUp 0.5s ease both',
  },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    background: 'rgba(79,251,223,0.08)',
    border: '1px solid rgba(79,251,223,0.18)',
    borderRadius: 20, padding: '5px 16px', marginBottom: 30,
  },
  badgeDot: {
    width: 6, height: 6, borderRadius: '50%',
    background: 'var(--accent)',
    animation: 'pulseGlow 2s ease infinite',
    display: 'inline-block',
  },
  badgeText: {
    fontSize: 12, color: 'var(--accent)', fontWeight: 500,
  },
  h1: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 'clamp(42px, 7vw, 78px)',
    lineHeight: 1.08, letterSpacing: -2,
    marginBottom: 24,
  },
  heroSub: {
    fontSize: 'clamp(15px, 2vw, 18px)',
    color: 'var(--muted)', maxWidth: 560,
    margin: '0 auto 38px', lineHeight: 1.75,
  },
  heroBtns: {
    display: 'flex', gap: 14,
    justifyContent: 'center',
    flexWrap: 'wrap', marginBottom: 18,
  },
  primaryBtn: {
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    color: '#03040D', textDecoration: 'none',
    padding: '13px 30px', borderRadius: 10,
    fontSize: 15, fontWeight: 600,
    display: 'inline-flex', alignItems: 'center',
    transition: 'opacity 0.2s',
  },
  ghostBtn: {
    color: 'var(--text)', textDecoration: 'none',
    border: '1px solid var(--border)',
    padding: '13px 26px', borderRadius: 10,
    fontSize: 15, fontWeight: 500,
    display: 'inline-flex', alignItems: 'center',
    transition: 'all 0.2s',
  },
  heroNote: {
    fontSize: 12, color: 'var(--muted2)',
  },

  // Stats
  statsBar: {
    position: 'relative', zIndex: 1,
    padding: '56px 32px',
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)',
    background: 'rgba(255,255,255,0.01)',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 40, maxWidth: 1100,
    margin: '0 auto', textAlign: 'center',
  },
  stat: {},
  statVal: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800, fontSize: 42,
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  statLabel: {
    fontWeight: 600, fontSize: 14,
    marginTop: 6, marginBottom: 3,
  },
  statSub: { color: 'var(--muted)', fontSize: 12 },

  // Section
  section: {
    position: 'relative', zIndex: 1,
    padding: '80px 32px',
    maxWidth: 1100, margin: '0 auto',
  },
  sectionEyebrow: {
    textAlign: 'center', fontSize: 11,
    color: 'var(--muted)', letterSpacing: 2.5,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(26px, 4vw, 40px)',
    textAlign: 'center', marginBottom: 56,
  },

  // Steps
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 20,
  },
  stepCard: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16, padding: '26px 22px',
    position: 'relative', overflow: 'hidden',
  },
  stepN: {
    position: 'absolute', top: 14, right: 18,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800, fontSize: 48,
    color: 'rgba(255,255,255,0.03)',
    lineHeight: 1,
  },
  stepIcon: { fontSize: 28, marginBottom: 14 },
  stepTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 16, marginBottom: 10,
  },
  stepDesc: {
    color: 'var(--muted)', fontSize: 13, lineHeight: 1.7,
  },

  // Results preview
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24,
  },
  resultCard: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16, padding: '22px',
  },
  resultCardLabel: {
    fontSize: 13, fontWeight: 600,
    marginBottom: 16, color: 'var(--text)',
  },
  resultCardInner: {
    display: 'flex', flexDirection: 'column', gap: 16,
  },
  sentencePreview: {
    display: 'flex', flexDirection: 'column', gap: 8,
  },
  sentenceAI: {
    background: 'rgba(255,77,109,0.08)',
    border: '1px solid rgba(255,77,109,0.15)',
    borderRadius: 7, padding: '8px 10px',
    fontSize: 12, color: 'var(--text)', lineHeight: 1.6,
    position: 'relative',
  },
  sentenceHuman: {
    background: 'rgba(79,251,223,0.06)',
    border: '1px solid rgba(79,251,223,0.12)',
    borderRadius: 7, padding: '8px 10px',
    fontSize: 12, color: 'var(--text)', lineHeight: 1.6,
  },
  aiTag: {
    display: 'block', fontSize: 10,
    color: '#FF4D6D', marginTop: 4, fontWeight: 600,
  },
  humanTag: {
    display: 'block', fontSize: 10,
    color: '#4FFBDF', marginTop: 4, fontWeight: 600,
  },
  metricsRow: {
    display: 'flex', gap: 8,
  },
  metricBox: {
    flex: 1,
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--border)',
    borderRadius: 8, padding: '10px',
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: 9, color: 'var(--muted)',
    letterSpacing: 1, marginBottom: 4,
  },
  metricVal: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 16,
  },
  metricSub: {
    fontSize: 9, color: 'var(--muted)', marginTop: 3,
  },
  patchGridWrap: {},
  patchLabel: {
    fontSize: 9, color: 'var(--muted)',
    letterSpacing: 1, marginBottom: 8,
  },
  patchGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(8, 1fr)',
    gap: 3, height: 130,
  },

  // CTA
  ctaSection: {
    position: 'relative', zIndex: 1,
    padding: '0 24px 90px',
  },
  ctaBox: {
    maxWidth: 680, margin: '0 auto',
    background: 'linear-gradient(135deg, rgba(79,251,223,0.06), rgba(124,111,255,0.06))',
    border: '1px solid rgba(79,251,223,0.14)',
    borderRadius: 22, padding: '56px 40px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 30, marginBottom: 14,
  },
  ctaSub: {
    color: 'var(--muted)', fontSize: 15,
    lineHeight: 1.7, marginBottom: 30,
  },

  // Footer
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '36px 32px',
    textAlign: 'center',
    position: 'relative', zIndex: 1,
  },
  footerLogo: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: 8, marginBottom: 12,
  },
  logoIcon: {
    width: 24, height: 24, borderRadius: 6,
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 12,
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 16, color: 'var(--text)',
  },
  footerSub: {
    color: 'var(--muted)', fontSize: 13, marginBottom: 6,
  },
  footerCredit: {
    color: 'var(--muted2)', fontSize: 11,
  },
}