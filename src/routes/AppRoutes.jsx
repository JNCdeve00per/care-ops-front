import { Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'
import Layout from '../components/common/Layout/Layout'

// Auth pages
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

// Dashboard
import Dashboard from '../pages/dashboard/Dashboard'

// Residentes
import ResidentesPage from '../pages/residentes/ResidentesPage'
import ResidenteDetailPage from '../pages/residentes/ResidenteDetailPage'

// Other pages
import Unauthorized from '../pages/Unauthorized'
import NotFound from '../pages/NotFound'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* Private routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="residentes" element={<ResidentesPage />} />
        <Route path="residentes/:id" element={<ResidenteDetailPage />} />
      </Route>

      {/* Error routes */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
