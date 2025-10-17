import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Typography,
  Box,
  Chip,
  IconButton,
  Divider,
} from '@mui/material'
import { Check as CheckIcon } from '@mui/icons-material'
import { useAlerts } from '../../../hooks/useAlerts'
import { marcarAtendida } from '../../../store/slices/alertaSlice'
import { formatRelativeTime } from '../../../utils/formatters'

const getPriorityColor = (prioridad) => {
  switch (prioridad) {
    case 'urgente':
      return 'error'
    case 'normal':
      return 'warning'
    case 'baja':
      return 'info'
    default:
      return 'default'
  }
}

const AlertsList = ({ onClose }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { alertas } = useAlerts(false)

  const handleAlertClick = (alerta) => {
    navigate(`/residentes/${alerta.residenteId._id}`)
    onClose()
  }

  const handleMarkAsAttended = (e, alertaId) => {
    e.stopPropagation()
    dispatch(marcarAtendida(alertaId))
  }

  if (alertas.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">
          No hay alertas pendientes
        </Typography>
      </Box>
    )
  }

  return (
    <List sx={{ p: 0 }}>
      {alertas.slice(0, 10).map((alerta, index) => (
        <Box key={alerta._id}>
          <ListItem
            disablePadding
            secondaryAction={
              <IconButton
                edge="end"
                onClick={(e) => handleMarkAsAttended(e, alerta._id)}
                size="small"
              >
                <CheckIcon />
              </IconButton>
            }
          >
            <ListItemButton onClick={() => handleAlertClick(alerta)}>
              <ListItemText
                primary={
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 0.5,
                    }}
                  >
                    <Typography variant="body2" fontWeight="bold">
                      {alerta.titulo}
                    </Typography>
                    <Chip
                      label={alerta.prioridad}
                      size="small"
                      color={getPriorityColor(alerta.prioridad)}
                    />
                  </Box>
                }
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {alerta.residenteId.nombre}{' '}
                      {alerta.residenteId.apellido}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatRelativeTime(alerta.fechaHora)}
                    </Typography>
                  </>
                }
              />
            </ListItemButton>
          </ListItem>
          {index < alertas.length - 1 && <Divider />}
        </Box>
      ))}
      {alertas.length > 10 && (
        <ListItem>
          <ListItemButton
            onClick={() => {
              navigate('/alertas')
              onClose()
            }}
          >
            <ListItemText
              primary={
                <Typography
                  variant="body2"
                  color="primary"
                  textAlign="center"
                >
                  Ver todas las alertas ({alertas.length})
                </Typography>
              }
            />
          </ListItemButton>
        </ListItem>
      )}
    </List>
  )
}

export default AlertsList
