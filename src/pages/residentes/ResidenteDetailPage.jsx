import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  CircularProgress,
  Divider,
} from '@mui/material'
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
} from '@mui/icons-material'
import { fetchResidenteDashboard } from '../../store/slices/residenteSlice'
import { calculateAge, formatDate } from '../../utils/formatters'
import { useAuth } from '../../hooks/useAuth'

const ResidenteDetailPage = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isMedico } = useAuth()
  const { dashboard, loading } = useSelector((state) => state.residentes)

  useEffect(() => {
    dispatch(fetchResidenteDashboard(id))
  }, [dispatch, id])

  if (loading || !dashboard) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    )
  }

  const { residente, fichaMedica, medicamentos, alertas } = dashboard

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/residentes')}
        sx={{ mb: 2 }}
      >
        Volver
      </Button>

      {/* Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mr: 3,
                  bgcolor: 'primary.main',
                }}
                src={residente.foto}
              >
                {residente.nombre.charAt(0)}
                {residente.apellido.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  {residente.nombre} {residente.apellido}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {calculateAge(residente.fechaNacimiento)} años •{' '}
                  {residente.genero === 'M' ? 'Masculino' : 'Femenino'}
                </Typography>
                <Chip
                  label={residente.estado}
                  color={
                    residente.estado === 'activo' ? 'success' : 'warning'
                  }
                  size="small"
                  sx={{ mt: 1 }}
                />
              </Box>
            </Box>
            {isMedico() && (
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => navigate(`/residentes/${id}/editar`)}
              >
                Editar
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {/* Información personal */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Información Personal
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ '& > *': { mb: 1 } }}>
                <Typography variant="body2">
                  <strong>Documento:</strong> {residente.documento}
                </Typography>
                <Typography variant="body2">
                  <strong>Fecha de Nacimiento:</strong>{' '}
                  {formatDate(residente.fechaNacimiento)}
                </Typography>
                <Typography variant="body2">
                  <strong>Fecha de Ingreso:</strong>{' '}
                  {formatDate(residente.fechaIngreso)}
                </Typography>
                <Typography variant="body2">
                  <strong>Habitación:</strong>{' '}
                  {residente.habitacion || 'No asignada'}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Contacto de emergencia */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Contacto de Emergencia
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ '& > *': { mb: 1 } }}>
                <Typography variant="body2">
                  <strong>Nombre:</strong>{' '}
                  {residente.contactoEmergencia.nombre}
                </Typography>
                <Typography variant="body2">
                  <strong>Teléfono:</strong>{' '}
                  {residente.contactoEmergencia.telefono}
                </Typography>
                <Typography variant="body2">
                  <strong>Relación:</strong>{' '}
                  {residente.contactoEmergencia.relacion}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Ficha médica */}
        {fichaMedica && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Ficha Médica
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ '& > *': { mb: 1 } }}>
                  <Typography variant="body2">
                    <strong>Grupo Sanguíneo:</strong>{' '}
                    {fichaMedica.grupoSanguineo || 'No especificado'}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Médico Tratante:</strong>{' '}
                    {fichaMedica.medicoTratante || 'No especificado'}
                  </Typography>
                  {fichaMedica.alergias?.length > 0 && (
                    <Box>
                      <Typography variant="body2">
                        <strong>Alergias:</strong>
                      </Typography>
                      {fichaMedica.alergias.map((alergia, index) => (
                        <Chip
                          key={index}
                          label={alergia}
                          size="small"
                          sx={{ mr: 0.5, mt: 0.5 }}
                        />
                      ))}
                    </Box>
                  )}
                  {fichaMedica.enfermedadesCronicas?.length > 0 && (
                    <Box>
                      <Typography variant="body2">
                        <strong>Enfermedades Crónicas:</strong>
                      </Typography>
                      {fichaMedica.enfermedadesCronicas.map(
                        (enfermedad, index) => (
                          <Chip
                            key={index}
                            label={enfermedad}
                            size="small"
                            color="warning"
                            sx={{ mr: 0.5, mt: 0.5 }}
                          />
                        )
                      )}
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Medicamentos activos */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Medicamentos Activos
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {medicamentos.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No hay medicamentos activos
                </Typography>
              ) : (
                medicamentos.map((med) => (
                  <Box
                    key={med._id}
                    sx={{
                      mb: 2,
                      p: 1,
                      border: '1px solid #eee',
                      borderRadius: 1,
                    }}
                  >
                    <Typography variant="body2" fontWeight="bold">
                      {med.nombreMedicamento}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {med.dosis} - {med.frecuencia}
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>
                      {med.horarios.map((horario, index) => (
                        <Chip
                          key={index}
                          label={horario}
                          size="small"
                          sx={{ mr: 0.5 }}
                        />
                      ))}
                    </Box>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Alertas pendientes */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Alertas Pendientes
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {alertas.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No hay alertas pendientes
                </Typography>
              ) : (
                alertas.map((alerta) => (
                  <Box
                    key={alerta._id}
                    sx={{
                      mb: 1,
                      p: 2,
                      border: '1px solid #eee',
                      borderRadius: 1,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {alerta.titulo}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alerta.descripcion}
                      </Typography>
                    </Box>
                    <Chip
                      label={alerta.prioridad}
                      color={
                        alerta.prioridad === 'urgente'
                          ? 'error'
                          : alerta.prioridad === 'normal'
                          ? 'warning'
                          : 'info'
                      }
                      size="small"
                    />
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ResidenteDetailPage
