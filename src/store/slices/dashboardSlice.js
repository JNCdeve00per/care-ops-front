import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { dashboardApi } from '../../api'

const initialState = {
  general: null,
  residente: null,
  loading: false,
  error: null,
}

// Async thunks
export const fetchDashboardGeneral = createAsyncThunk(
  'dashboard/fetchGeneral',
  async (_, { rejectWithValue }) => {
    try {
      const data = await dashboardApi.getGeneral()
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener dashboard')
    }
  }
)

export const fetchDashboardResidente = createAsyncThunk(
  'dashboard/fetchResidente',
  async (id, { rejectWithValue }) => {
    try {
      const data = await dashboardApi.getResidente(id)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener dashboard del residente')
    }
  }
)

// Slice
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch general
      .addCase(fetchDashboardGeneral.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDashboardGeneral.fulfilled, (state, action) => {
        state.loading = false
        state.general = action.payload.dashboard
      })
      .addCase(fetchDashboardGeneral.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch residente
      .addCase(fetchDashboardResidente.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDashboardResidente.fulfilled, (state, action) => {
        state.loading = false
        state.residente = action.payload.dashboard
      })
      .addCase(fetchDashboardResidente.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError } = dashboardSlice.actions
export default dashboardSlice.reducer
