import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { alertaApi } from '../../api'
import { toast } from 'react-toastify'

const initialState = {
  alertas: [],
  pendientes: [],
  estadisticas: null,
  loading: false,
  error: null,
}

// Async thunks
export const fetchAlertas = createAsyncThunk(
  'alertas/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const data = await alertaApi.getAll(params)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener alertas')
    }
  }
)

export const fetchAlertasPendientes = createAsyncThunk(
  'alertas/fetchPendientes',
  async (_, { rejectWithValue }) => {
    try {
      const data = await alertaApi.getPendientes()
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener alertas pendientes')
    }
  }
)

export const fetchEstadisticas = createAsyncThunk(
  'alertas/fetchEstadisticas',
  async (_, { rejectWithValue }) => {
    try {
      const data = await alertaApi.getEstadisticas()
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener estadísticas')
    }
  }
)

export const marcarLeida = createAsyncThunk(
  'alertas/marcarLeida',
  async (id, { rejectWithValue }) => {
    try {
      const data = await alertaApi.marcarLeida(id)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al marcar alerta como leída')
    }
  }
)

export const marcarAtendida = createAsyncThunk(
  'alertas/marcarAtendida',
  async (id, { rejectWithValue }) => {
    try {
      const data = await alertaApi.marcarAtendida(id)
      toast.success('Alerta atendida')
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al marcar alerta como atendida')
    }
  }
)

// Slice
const alertaSlice = createSlice({
  name: 'alertas',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchAlertas.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAlertas.fulfilled, (state, action) => {
        state.loading = false
        state.alertas = action.payload.alertas
      })
      .addCase(fetchAlertas.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch pendientes
      .addCase(fetchAlertasPendientes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAlertasPendientes.fulfilled, (state, action) => {
        state.loading = false
        state.pendientes = action.payload.alertas
      })
      .addCase(fetchAlertasPendientes.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch estadisticas
      .addCase(fetchEstadisticas.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEstadisticas.fulfilled, (state, action) => {
        state.loading = false
        state.estadisticas = action.payload.estadisticas
      })
      .addCase(fetchEstadisticas.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Marcar leida
      .addCase(marcarLeida.fulfilled, (state, action) => {
        const index = state.pendientes.findIndex(
          (a) => a._id === action.payload.alerta._id
        )
        if (index !== -1) {
          state.pendientes[index] = action.payload.alerta
        }
      })
      // Marcar atendida
      .addCase(marcarAtendida.fulfilled, (state, action) => {
        state.pendientes = state.pendientes.filter(
          (a) => a._id !== action.payload.alerta._id
        )
      })
  },
})

export const { clearError } = alertaSlice.actions
export default alertaSlice.reducer
