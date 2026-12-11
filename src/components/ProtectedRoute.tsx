
import { Navigate, Outlet } from 'react-router-dom'
import { getUser, isAuthenticated } from '../utils/auth'

interface ProtectedRouteProps {
  allowedRoles: ('donor' | 'recipient' | 'volunteer' | 'admin')[]
}

function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }

  const user = getUser()

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
