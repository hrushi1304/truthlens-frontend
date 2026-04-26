import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'

export default function Navbar() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Logged out.')
    navigate('/')
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <div style={styles.logoIcon}>🔍</div>
          <span style={styles.logoText}>TruthLens</span>
        </Link>

        {/* Center links — only show when logged in */}
        {user && (
          <div style={styles.centerLinks}>
            <Link to="/detect" style={styles.navLink}>Detector</Link>
            <Link to="/history" style={styles.navLink}>History</Link>
          </div>
        )}

        {/* Right side */}
        <div style={styles.right}>
          {user ? (
            <>
              <div style={styles.userBadge}>
                <div style={styles.avatar}>
                  {(user.user_metadata?.full_name?.[0] || user.email[0]).toUpperCase()}
                </div>
                <span style={styles.userName}>
                  {user.user_metadata?.full_name || user.email.split('@')[0]}
                </span>
              </div>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.ghostBtn}>Log in</Link>
              <Link to="/signup" style={styles.primaryBtn}>Get started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'sticky', top: 0, zIndex: 100,
    borderBottom: '1px solid var(--border)',
    background: 'rgba(3,4,13,0.85)',
    backdropFilter: 'blur(20px)',
    padding: '0 32px',
  },
  inner: {
    maxWidth: 1100, margin: '0 auto',
    height: 62, display: 'flex',
    alignItems: 'center', justifyContent: 'space-between',
  },
  logo: {
    display: 'flex', alignItems: 'center',
    gap: 10, textDecoration: 'none',
  },
  logoIcon: {
    width: 30, height: 30, borderRadius: 8,
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 15,
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 18,
    color: 'var(--text)',
  },
  centerLinks: {
    display: 'flex', gap: 6,
  },
  navLink: {
    color: 'var(--muted)', textDecoration: 'none',
    fontSize: 14, fontWeight: 500,
    padding: '6px 14px', borderRadius: 7,
    transition: 'color 0.2s',
  },
  right: {
    display: 'flex', alignItems: 'center', gap: 12,
  },
  userBadge: {
    display: 'flex', alignItems: 'center', gap: 8,
  },
  avatar: {
    width: 32, height: 32, borderRadius: '50%',
    background: 'linear-gradient(135deg, #7C6FFF, #4FFBDF)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontWeight: 700,
    fontSize: 13, color: '#03040D',
  },
  userName: {
    fontSize: 13, fontWeight: 500,
    color: 'var(--text)',
  },
  logoutBtn: {
    background: 'rgba(255,77,109,0.1)',
    color: '#FF4D6D',
    border: '1px solid rgba(255,77,109,0.2)',
    padding: '7px 16px', borderRadius: 8,
    fontSize: 13, fontWeight: 500,
    cursor: 'pointer',
    fontFamily: "'Figtree', sans-serif",
    transition: 'all 0.2s',
  },
  ghostBtn: {
    color: 'var(--text)', textDecoration: 'none',
    border: '1px solid var(--border)',
    padding: '8px 18px', borderRadius: 9,
    fontSize: 14, fontWeight: 500,
    transition: 'all 0.2s',
  },
  primaryBtn: {
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    color: '#03040D', textDecoration: 'none',
    padding: '9px 20px', borderRadius: 9,
    fontSize: 14, fontWeight: 600,
    transition: 'opacity 0.2s',
  },
}