import { useNavigate, useLocation } from 'react-router-dom'
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
  Divider,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Medication as MedicationIcon,
  Vaccines as VaccinesIcon,
  Restaurant as RestaurantIcon,
  ChildCare as ChildCareIcon,
  DirectionsRun as DirectionsRunIcon,
  LocalHospital as LocalHospitalIcon,
  AttachMoney as AttachMoneyIcon,
  Notifications as NotificationsIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material'
import { useAuth } from '../../../hooks/useAuth'

const menuItems = [
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    path: '/dashboard',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Residentes',
    icon: <PeopleIcon />,
    path: '/residentes',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Medicamentos',
    icon: <MedicationIcon />,
    path: '/medicamentos',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Vacunas',
    icon: <VaccinesIcon />,
    path: '/vacunas',
    roles: ['admin', 'medico', 'enfermero'],
  },
  {
    text: 'Comidas',
    icon: <RestaurantIcon />,
    path: '/comidas',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Control Pañales',
    icon: <ChildCareIcon />,
    path: '/panales',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Actividades',
    icon: <DirectionsRunIcon />,
    path: '/actividades',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Controles Médicos',
    icon: <LocalHospitalIcon />,
    path: '/controles-medicos',
    roles: ['admin', 'medico'],
  },
  {
    text: 'Costos',
    icon: <AttachMoneyIcon />,
    path: '/costos',
    roles: ['admin'],
  },
  {
    text: 'Alertas',
    icon: <NotificationsIcon />,
    path: '/alertas',
    roles: ['admin', 'medico', 'enfermero', 'personal'],
  },
  {
    text: 'Reportes',
    icon: <AssessmentIcon />,
    path: '/reportes',
    roles: ['admin', 'medico'],
  },
]

const Sidebar = ({ drawerWidth, mobileOpen, handleDrawerToggle }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { hasRole } = useAuth()

  const filteredMenuItems = menuItems.filter((item) => hasRole(item.roles))

  const drawer = (
    <div>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <LocalHospitalIcon sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6" color="primary">
            CareOps
          </Typography>
        </Box>
      </Toolbar>
      <Divider />
      <List>
        {filteredMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => {
                navigate(item.path)
                if (mobileOpen) {
                  handleDrawerToggle()
                }
              }}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'primary.light',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'primary.light',
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color:
                    location.pathname === item.path
                      ? 'primary.main'
                      : 'inherit',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  )

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
    >
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  )
}

export default Sidebar
