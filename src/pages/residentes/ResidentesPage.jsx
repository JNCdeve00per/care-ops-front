import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  CircularProgress,
} from '@mui/material'
import {
  Add as AddIcon,
  Search as SearchIcon,
  Person as PersonIcon,
} from '@mui/icons-material'
import { fetchResidentes } from '../../store/slices/residenteSlice'
import { calculateAge, formatDate } from '../../utils/formatters'
import { useAuth } from '../../hooks/useAuth'

const ResidentesPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isMedico } = useAuth()
  const { residentes, loading } = useSelector((state) => state.residentes)

  const [search, setSearch] = useState('')
  const [estado, setEstado] = useState('activo')

  useEffect(() => {
    dispatch(fetchResidentes({ estado, search }))
  }, [dispatch, estado, search])

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
  }

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'activo':
        return 'success'
      case 'inactivo':
        return 'warning'
      case 'fallecido':
        return 'error'
      default:
        return 'default'
    }
  }

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Residentes
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gestión de residentes del hogar
          </Typography>
        </Box>
        {isMedico() && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/residentes/nuevo')}
          >
            Nuevo Residente
          </Button>
        )}
      </Box>

      {/* Filtros */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Buscar por nombre o documento..."
              value={search}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                label="Activos"
                color={estado === 'activo' ? 'primary' : 'default'}
                onClick={() => setEstado('activo')}
                clickable
              />
              <Chip
                label="Inactivos"
                color={estado === 'inactivo' ? 'primary' : 'default'}
                onClick={() => setEstado('inactivo')}
                clickable
              />
              <Chip
                label="Todos"
                color={estado === '' ? 'primary' : 'default'}
                onClick={() => setEstado('')}
                clickable
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Lista de residentes */}
      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : residentes.length === 0 ? (
        <Card>
          <CardContent>
            <Box textAlign="center" py={4}>
              <PersonIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No se encontraron residentes
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {residentes.map((residente) => (
            <Grid item xs={12} sm={6} md={4} key={residente._id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 6 },
                  height: '100%',
                }}
                onClick={() => navigate(`/residentes/${residente._id}`)}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 2,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 60,
                        height: 60,
                        mr: 2,
                        bgcolor: 'primary.main',
                      }}
                      src={residente.foto}
                    >
                      {residente.nombre.charAt(0)}
                      {residente.apellido.charAt(0)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="bold">
                        {residente.nombre} {residente.apellido}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {calculateAge(residente.fechaNacimiento)} años
                      </Typography>
                    </Box>
                    <Chip
                      label={residente.estado}
                      color={getEstadoColor(residente.estado)}
                      size="small"
                    />
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Documento:</strong> {residente.documento}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Habitación:</strong>{' '}
                      {residente.habitacion || 'No asignada'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Ingreso:</strong>{' '}
                      {formatDate(residente.fechaIngreso)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}

export default ResidentesPage
