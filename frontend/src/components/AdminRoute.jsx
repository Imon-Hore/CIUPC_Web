import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks'

const AdminRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-secondary"></div>
      </div>
    )
  }

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin'

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return isAdmin ? children : <Navigate to="/" replace />
}

export default AdminRoute
