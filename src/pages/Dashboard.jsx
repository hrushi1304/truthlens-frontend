import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/Navbar'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'there'

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.orb1} />
      <div style={styles.orb2} />

      <main style={styles.main}>
        {/* Welcome */}
        <div style={styles.welcomeRow}>
          <div>
            <h1 style={styles.heading}>
              Welcome back, <span className="grad">{name}</span> 👋
            </h1>
            <p style={styles.sub}>
              Choose what you want to do today.
            </p>
          </div>
          <div style={styles.userInfo}>
            <div style={styles.avatar}>
              {name[0].toUpperCase()}
            </div>
            <div>
              <p style={styles.userEmail}>{user?.email}</p>
              <p style={styles.verifiedBadge}>✓ Verified account</p>
            </div>
          </div>
        </div>

        {/* Action cards */}
        <div style={styles.cardGrid}>
          {/* Detect card */}
          <div
            style={styles.actionCard}
            onClick={() => navigate('/detect')}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(79,251,223,0.3)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={styles.cardIconWrap}>
              <span style={styles.cardIcon}>🔍</span>
            </div>
            <h2 style={styles.cardTitle}>AI Detector</h2>
            <p style={styles.cardDesc}>
              Analyze text or images for AI-generated signatures.
              Get sentence-level highlighting, perplexity charts,
              burstiness scores and patch heatmaps.
            </p>
            <div style={styles.cardBtn}>
              Start Detecting →
            </div>
          </div>

          {/* History card */}
          <div
            style={styles.actionCard}
            onClick={() => navigate('/history')}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(124,111,255,0.3)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{ ...styles.cardIconWrap, background: 'rgba(124,111,255,0.1)' }}>
              <span style={styles.cardIcon}>📋</span>
            </div>
            <h2 style={styles.cardTitle}>Detection History</h2>
            <p style={styles.cardDesc}>
              View all your past text and image analyses.
              Each result is saved with full breakdown — confidence,
              perplexity, burstiness and verdict.
            </p>
            <div style={{ ...styles.cardBtn, color: 'var(--purple)' }}>
              View History →
            </div>
          </div>
        </div>

        {/* Info strip */}
        <div style={styles.infoStrip}>
          {[
            { icon: '📝', label: 'Text Detection', desc: 'GPT-2 perplexity + NLTK burstiness per sentence' },
            { icon: '🖼️', label: 'Image Detection', desc: 'CLIP ViT-B/32 with PatchShuffle forensics' },
            { icon: '📊', label: 'Visual Results', desc: 'Charts, heatmaps and sentence highlighting' },
            { icon: '💾', label: 'Auto Saved', desc: 'Every analysis saved to your account' },
          ].map(({ icon, label, desc }) => (
            <div key={label} style={styles.infoItem}>
              <span style={styles.infoIcon}>{icon}</span>
              <div>
                <p style={styles.infoLabel}>{label}</p>
                <p style={styles.infoDesc}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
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
    position: 'fixed', width: 600, height: 600,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(79,251,223,0.05), transparent 70%)',
    top: '-5%', left: '20%', pointerEvents: 'none',
    animation: 'orbFloat 14s ease-in-out infinite',
  },
  orb2: {
    position: 'fixed', width: 400, height: 400,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124,111,255,0.04), transparent 70%)',
    bottom: '10%', right: '5%', pointerEvents: 'none',
    animation: 'orbFloat 17s 5s ease-in-out infinite',
  },
  main: {
    maxWidth: 1000, margin: '0 auto',
    padding: '52px 32px',
    position: 'relative', zIndex: 1,
  },
  welcomeRow: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 20,
    marginBottom: 48,
    animation: 'fadeUp 0.45s ease both',
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(24px, 4vw, 36px)',
    marginBottom: 8,
  },
  sub: {
    color: 'var(--muted)', fontSize: 15,
  },
  userInfo: {
    display: 'flex', alignItems: 'center', gap: 12,
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 12, padding: '12px 18px',
  },
  avatar: {
    width: 40, height: 40, borderRadius: '50%',
    background: 'linear-gradient(135deg, #7C6FFF, #4FFBDF)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontWeight: 700,
    fontSize: 16, color: '#03040D',
    flexShrink: 0,
  },
  userEmail: {
    fontSize: 13, fontWeight: 500,
    color: 'var(--text)', marginBottom: 3,
  },
  verifiedBadge: {
    fontSize: 11, color: 'var(--accent)',
    fontWeight: 600,
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 20, marginBottom: 40,
    animation: 'fadeUp 0.45s 0.1s ease both',
  },
  actionCard: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 18, padding: '32px 28px',
    cursor: 'pointer',
    transition: 'border-color 0.2s, transform 0.2s',
  },
  cardIconWrap: {
    width: 52, height: 52, borderRadius: 13,
    background: 'rgba(79,251,223,0.1)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', marginBottom: 18,
  },
  cardIcon: { fontSize: 24 },
  cardTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 20,
    marginBottom: 12,
  },
  cardDesc: {
    color: 'var(--muted)', fontSize: 14,
    lineHeight: 1.7, marginBottom: 24,
  },
  cardBtn: {
    color: 'var(--accent)', fontWeight: 600,
    fontSize: 14,
  },
  infoStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 16,
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 14, padding: '24px 28px',
    animation: 'fadeUp 0.45s 0.2s ease both',
  },
  infoItem: {
    display: 'flex', alignItems: 'flex-start', gap: 12,
  },
  infoIcon: { fontSize: 20, flexShrink: 0, marginTop: 1 },
  infoLabel: {
    fontWeight: 600, fontSize: 13,
    marginBottom: 3,
  },
  infoDesc: {
    color: 'var(--muted)', fontSize: 12, lineHeight: 1.5,
  },
}