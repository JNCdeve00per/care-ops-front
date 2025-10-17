import { useSelector } from 'react-redux'

export const useAuth = () => {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth)

  const hasRole = (roles) => {
    if (!user) return false
    if (Array.isArray(roles)) {
      return roles.includes(user.rol)
    }
    return user.rol === roles
  }

  const isAdmin = () => hasRole('admin')
  const isMedico = () => hasRole(['admin', 'medico'])
  const isEnfermero = () => hasRole(['admin', 'medico', 'enfermero'])

  return {
    user,
    isAuthenticated,
    loading,
    hasRole,
    isAdmin,
    isMedico,
    isEnfermero,
  }
}

export default useAuth
