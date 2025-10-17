import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
} from '@mui/material'
import {
  People as PeopleIcon,
  Notifications as NotificationsIcon,
  Medication as MedicationIcon,
  DirectionsRun as DirectionsRunIcon,
  Warning as WarningIcon,
} from '@mui/icons-material'
import { fetchDashboardGeneral } from '../../store/slices/dashboardSlice'
import { formatCurrency } from '../../utils/formatters'

const StatCard = ({ title, value, icon, color, onClick }) => (
  <Card
    sx={{
      height: '100%',
      cursor: onClick ? 'pointer' : 'default',
      '&:hover': onClick ? { boxShadow: 6 } : {},
    }}
    onClick={onClick}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            backgroundColor: `${color}.light`,
            borderRadius: 2,
            p: 1,
            mr: 2,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h4" fontWeight="bold">
          {value}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </CardContent>
  </Card>
)

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { general, loading } = useSelector((state) => state.dashboard)

  useEffect(() => {
    dispatch(fetchDashboardGeneral())
  }, [dispatch])

  if (loading || !general) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress />
      </Box>
    )
  }

  const { estadisticas, costos, ultimasAlertas, proximasActividades } = general

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Dashboard General
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Resumen del estado actual del hogar
      </Typography>

      {/* Estadísticas principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Residentes Activos"
            value={estadisticas.totalResidentes}
            icon={<PeopleIcon sx={{ color: 'primary.main' }} />}
            color="primary"
            onClick={() => navigate('/residentes')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Alertas Pendientes"
            value={estadisticas.alertasPendientes}
            icon={<NotificationsIcon sx={{ color: 'warning.main' }} />}
            color="warning"
            onClick={() => navigate('/alertas')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Alertas Urgentes"
            value={estadisticas.alertasUrgentes}
            icon={<WarningIcon sx={{ color: 'error.main' }} />}
            color="error"
            onClick={() => navigate('/alertas?prioridad=urgente')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Medicamentos Activos"
            value={estadisticas.medicamentosActivos}
            icon={<MedicationIcon sx={{ color: 'success.main' }} />}
            color="success"
            onClick={() => navigate('/medicamentos')}
          />
        </Grid>
      </Grid>

      {/* Costos del mes */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Costos del Mes
              </Typography>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {formatCurrency(costos.total)}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="success.main">
                  Pagado: {formatCurrency(costos.pagado)}
                </Typography>
                <Typography variant="body2" color="error.main">
                  Pendiente: {formatCurrency(costos.pendiente)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Actividades Hoy
              </Typography>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {estadisticas.actividadesHoy}
              </Typography>
              <Button
                variant="text"
                sx={{ mt: 2 }}
                onClick={() => navigate('/actividades')}
              >
                Ver calendario
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Controles Próximos
              </Typography>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {estadisticas.controlesProximos}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Próximos 7 días
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Últimas alertas */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Últimas Alertas
              </Typography>
              {ultimasAlertas.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No hay alertas pendientes
                </Typography>
              ) : (
                <Box>
                  {ultimasAlertas.slice(0, 5).map((alerta) => (
                    <Box
                      key={alerta._id}
                      sx={{
                        py: 1,
                        borderBottom: '1px solid #eee',
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: '#f5f5f5' },
                      }}
                      onClick={() =>
                        navigate(`/residentes/${alerta.residenteId._id}`)
                      }
                    >
                      <Typography variant="body2" fontWeight="bold">
                        {alerta.titulo}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alerta.residenteId.nombre}{' '}
                        {alerta.residenteId.apellido}
                      </Typography>
                    </Box>
                  ))}
                  <Button
                    variant="text"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/alertas')}
                  >
                    Ver todas
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Próximas actividades */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Próximas Actividades
              </Typography>
              {proximasActividades.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No hay actividades programadas
                </Typography>
              ) : (
                <Box>
                  {proximasActividades.map((actividad) => (
                    <Box
                      key={actividad._id}
                      sx={{
                        py: 1,
                        borderBottom: '1px solid #eee',
                      }}
                    >
                      <Typography variant="body2" fontWeight="bold">
                        {actividad.nombre}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(actividad.fechaHora).toLocaleString()} -{' '}
                        {actividad.residentes.length} residentes
                      </Typography>
                    </Box>
                  ))}
                  <Button
                    variant="text"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/actividades')}
                  >
                    Ver todas
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard
