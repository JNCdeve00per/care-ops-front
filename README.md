# CareOps Frontend

Aplicación web cliente para el Sistema de Gestión de Hogares de Ancianos.

## Descripción

CareOps Frontend es la interfaz de usuario del sistema integral de gestión de hogares de ancianos. Proporciona una experiencia moderna y responsiva para gestionar residentes, medicamentos, alertas, actividades y más.

## Stack Tecnológico

- **Framework**: React 18+
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Estado Global**: Redux Toolkit
- **UI Components**: Material-UI (MUI)
- **Formularios**: React Hook Form + Yup
- **HTTP Client**: Axios
- **Notificaciones**: React Toastify
- **Fechas**: date-fns
- **Gráficos**: Recharts
- **Calendario**: FullCalendar

## Instalación

### Prerrequisitos

- Node.js v18 o superior
- npm o yarn
- Backend API corriendo (care-ops-api)

### Pasos de Instalación

1. Navegar a la carpeta del proyecto:

```bash
cd care-ops-front
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear archivo `.env` (opcional):

```bash
cp .env.example .env
```

4. Configurar la URL del API en `.env` (opcional):

```env
VITE_API_URL=http://localhost:5000/api
```

5. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Estructura del Proyecto

```
care-ops-front/
├── public/              # Archivos públicos estáticos
├── src/
│   ├── api/            # Configuración de Axios y APIs
│   ├── components/     # Componentes React
│   │   ├── common/     # Componentes comunes (Layout, Navbar, etc.)
│   │   └── ...         # Otros componentes por módulo
│   ├── pages/          # Páginas de la aplicación
│   │   ├── auth/       # Páginas de autenticación
│   │   ├── dashboard/  # Dashboard
│   │   ├── residentes/ # Gestión de residentes
│   │   └── ...         # Otras páginas
│   ├── routes/         # Configuración de rutas
│   ├── store/          # Redux store y slices
│   │   └── slices/     # Redux slices
│   ├── hooks/          # Custom hooks
│   ├── utils/          # Utilidades y helpers
│   ├── styles/         # Estilos globales
│   ├── App.jsx         # Componente principal
│   └── main.jsx        # Punto de entrada
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Características Principales

### Autenticación
- Login y registro de usuarios
- Gestión de sesión con JWT
- Refresh token automático
- Protección de rutas por rol

### Dashboard
- Vista general del estado del hogar
- Estadísticas en tiempo real
- Alertas pendientes
- Próximas actividades
- Resumen de costos

### Gestión de Residentes
- Listado con búsqueda y filtros
- Vista detallada de cada residente
- Información personal y médica
- Medicamentos activos
- Alertas asociadas

### Sistema de Alertas
- Notificaciones en tiempo real
- Filtrado por tipo y prioridad
- Marcado de alertas como leídas/atendidas
- Badge con contador en navbar

### Roles de Usuario

- **Admin**: Acceso completo al sistema
- **Médico**: Acceso a funciones médicas y administrativas
- **Enfermero**: Acceso a funciones de cuidado y registro
- **Personal**: Acceso básico a registros y consultas

## Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## Configuración

### Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:5000/api
```

### Proxy de Desarrollo

El archivo `vite.config.js` incluye configuración de proxy para desarrollo:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
  },
}
```

## Rutas Principales

### Públicas
- `/login` - Inicio de sesión
- `/register` - Registro de usuario

### Privadas (requieren autenticación)
- `/dashboard` - Dashboard general
- `/residentes` - Listado de residentes
- `/residentes/:id` - Detalle de residente
- `/medicamentos` - Gestión de medicamentos
- `/vacunas` - Gestión de vacunas
- `/comidas` - Horarios y registros de comidas
- `/panales` - Control de pañales
- `/actividades` - Calendario de actividades
- `/controles-medicos` - Controles médicos
- `/costos` - Gestión de costos (solo admin)
- `/alertas` - Centro de alertas
- `/reportes` - Generación de reportes

## Componentes Principales

### Layout
- **Navbar**: Barra superior con notificaciones y menú de usuario
- **Sidebar**: Menú lateral de navegación
- **AlertsList**: Lista de alertas pendientes

### Hooks Personalizados
- **useAuth**: Hook para autenticación y roles
- **useAlerts**: Hook para alertas con auto-refresh

### Redux Slices
- **authSlice**: Gestión de autenticación
- **residenteSlice**: Gestión de residentes
- **alertaSlice**: Gestión de alertas
- **dashboardSlice**: Datos del dashboard

## Estilos y Tema

El proyecto utiliza Material-UI con un tema personalizado:

- **Colores primarios**: Azul (#1976d2)
- **Colores secundarios**: Púrpura (#9c27b0)
- **Tipografía**: System fonts
- **Componentes**: Personalizados con borderRadius y shadows

## Mejores Prácticas

1. **Componentes**: Componentes funcionales con hooks
2. **Estado**: Redux Toolkit para estado global
3. **Formularios**: React Hook Form con validación Yup
4. **Estilos**: Material-UI sx prop
5. **Navegación**: React Router v6
6. **API**: Axios con interceptors
7. **Notificaciones**: React Toastify

## Deploy

### Build de Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### Variables de Entorno en Producción

Asegúrate de configurar `VITE_API_URL` con la URL de tu API en producción.

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

MIT

## Contacto

CareOps - Sistema de Gestión de Hogares de Ancianos

---

**Versión**: 1.0.0  
**Última actualización**: Octubre 2025
