import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // Show message if redirected from protected route
  useEffect(() => {
    if (location.state?.message) {
      toast.error(location.state.message)
    }
  }, [])

  // If already logged in, go to dashboard
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email_confirmed_at) navigate('/dashboard')
    })
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) { toast.error('Fill in all fields.'); return }
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }
    if (!data.user.email_confirmed_at) {
      toast.error('Please verify your email before logging in.')
      await supabase.auth.signOut()
      setLoading(false)
      return
    }
    toast.success('Welcome back!')
    navigate('/dashboard')
  }

  const handleGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` }
    })
    if (error) toast.error(error.message)
  }

  return (
    <div style={styles.page}>
      {/* Background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>🔍</div>
          <h1 style={styles.logoText}>TruthLens</h1>
        </div>

        <h2 style={styles.heading}>Welcome back</h2>
        <p style={styles.sub}>Sign in to your account</p>

        {/* Google */}
        <button onClick={handleGoogle} style={styles.googleBtn}>
          <GoogleIcon />
          Continue with Google
        </button>

        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerText}>or</span>
          <div style={styles.dividerLine} />
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.fieldWrap}>
            <label style={styles.label}>Email address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={styles.input}
            />
          </div>
          <div style={styles.fieldWrap}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={styles.label}>Password</label>
              <button type="button" style={styles.forgotBtn}>Forgot password?</button>
            </div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? <Spinner /> : 'Sign in'}
          </button>
        </form>

        <p style={styles.switchText}>
          Don't have an account?{' '}
          <Link to="/signup" style={styles.switchLink}>Sign up</Link>
        </p>

        <p style={{ textAlign: 'center', marginTop: 16 }}>
          <Link to="/" style={styles.backLink}>← Back to home</Link>
        </p>
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  )
}

function Spinner() {
  return (
    <div style={{
      width: 18, height: 18,
      border: '2px solid rgba(3,4,13,0.3)',
      borderTopColor: '#03040D',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      display: 'inline-block'
    }} />
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  orb1: {
    position: 'fixed', width: 500, height: 500, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(79,251,223,0.06), transparent 70%)',
    top: '5%', left: '15%',
    animation: 'orbFloat 12s ease-in-out infinite',
    pointerEvents: 'none',
  },
  orb2: {
    position: 'fixed', width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124,111,255,0.05), transparent 70%)',
    bottom: '10%', right: '10%',
    animation: 'orbFloat 15s 4s ease-in-out infinite',
    pointerEvents: 'none',
  },
  card: {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    position: 'relative',
    zIndex: 1,
    animation: 'fadeUp 0.45s ease both',
  },
  logoWrap: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: 10, marginBottom: 28,
  },
  logoIcon: {
    width: 40, height: 40, borderRadius: 10,
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 18,
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 20,
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700, fontSize: 24,
    textAlign: 'center', marginBottom: 6,
  },
  sub: {
    color: 'var(--muted)', fontSize: 14,
    textAlign: 'center', marginBottom: 28,
  },
  googleBtn: {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '12px 16px',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: 10,
    cursor: 'pointer', color: 'var(--text)',
    fontFamily: "'Figtree', sans-serif",
    fontSize: 14, fontWeight: 500,
    transition: 'all 0.2s',
  },
  divider: {
    display: 'flex', alignItems: 'center',
    gap: 12, margin: '20px 0',
  },
  dividerLine: {
    flex: 1, height: 1,
    background: 'var(--border)',
  },
  dividerText: {
    fontSize: 12, color: 'var(--muted)',
  },
  form: {
    display: 'flex', flexDirection: 'column', gap: 16,
  },
  fieldWrap: {
    display: 'flex', flexDirection: 'column', gap: 6,
  },
  label: {
    fontSize: 13, fontWeight: 500, color: 'var(--text)',
  },
  input: {
    width: '100%', padding: '12px 14px',
    fontSize: 14, borderRadius: 9,
  },
  forgotBtn: {
    background: 'none', border: 'none',
    color: 'var(--muted)', fontSize: 12,
    cursor: 'pointer', fontFamily: "'Figtree', sans-serif",
  },
  submitBtn: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    border: 'none', borderRadius: 10,
    color: '#03040D', fontFamily: "'Figtree', sans-serif",
    fontWeight: 600, fontSize: 15,
    cursor: 'pointer', marginTop: 4,
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: 8,
    transition: 'opacity 0.2s',
  },
  switchText: {
    textAlign: 'center', color: 'var(--muted)',
    fontSize: 13, marginTop: 22,
  },
  switchLink: {
    color: 'var(--accent)', fontWeight: 600,
    textDecoration: 'none',
  },
  backLink: {
    color: 'var(--muted)', fontSize: 12,
    textDecoration: 'none',
  },
}