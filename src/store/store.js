import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import residenteReducer from './slices/residenteSlice'
import alertaReducer from './slices/alertaSlice'
import dashboardReducer from './slices/dashboardSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    residentes: residenteReducer,
    alertas: alertaReducer,
    dashboard: dashboardReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export default store
