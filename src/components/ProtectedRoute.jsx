import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#03040D',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: 36,
          height: 36,
          border: '3px solid rgba(79,251,223,0.15)',
          borderTopColor: '#4FFBDF',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
      </div>
    )
  }

  // If not logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // If email not verified, redirect to login
  if (!user.email_confirmed_at) {
    return <Navigate to="/login" state={{ message: 'Please verify your email first.' }} replace />
  }

  return children
}