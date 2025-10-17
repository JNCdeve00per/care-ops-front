import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { residenteApi } from '../../api'
import { toast } from 'react-toastify'

const initialState = {
  residentes: [],
  currentResidente: null,
  dashboard: null,
  pagination: null,
  loading: false,
  error: null,
}

// Async thunks
export const fetchResidentes = createAsyncThunk(
  'residentes/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const data = await residenteApi.getAll(params)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener residentes')
    }
  }
)

export const fetchResidenteById = createAsyncThunk(
  'residentes/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await residenteApi.getById(id)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener residente')
    }
  }
)

export const fetchResidenteDashboard = createAsyncThunk(
  'residentes/fetchDashboard',
  async (id, { rejectWithValue }) => {
    try {
      const data = await residenteApi.getDashboard(id)
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al obtener dashboard')
    }
  }
)

export const createResidente = createAsyncThunk(
  'residentes/create',
  async (residenteData, { rejectWithValue }) => {
    try {
      const data = await residenteApi.create(residenteData)
      toast.success('Residente creado exitosamente')
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al crear residente')
    }
  }
)

export const updateResidente = createAsyncThunk(
  'residentes/update',
  async ({ id, data: residenteData }, { rejectWithValue }) => {
    try {
      const data = await residenteApi.update(id, residenteData)
      toast.success('Residente actualizado exitosamente')
      return data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al actualizar residente')
    }
  }
)

export const deleteResidente = createAsyncThunk(
  'residentes/delete',
  async (id, { rejectWithValue }) => {
    try {
      await residenteApi.delete(id)
      toast.success('Residente desactivado exitosamente')
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error al desactivar residente')
    }
  }
)

// Slice
const residenteSlice = createSlice({
  name: 'residentes',
  initialState,
  reducers: {
    clearCurrentResidente: (state) => {
      state.currentResidente = null
      state.dashboard = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchResidentes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchResidentes.fulfilled, (state, action) => {
        state.loading = false
        state.residentes = action.payload.residentes
        state.pagination = action.payload.pagination
      })
      .addCase(fetchResidentes.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch by ID
      .addCase(fetchResidenteById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchResidenteById.fulfilled, (state, action) => {
        state.loading = false
        state.currentResidente = action.payload.residente
      })
      .addCase(fetchResidenteById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch dashboard
      .addCase(fetchResidenteDashboard.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchResidenteDashboard.fulfilled, (state, action) => {
        state.loading = false
        state.dashboard = action.payload
      })
      .addCase(fetchResidenteDashboard.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create
      .addCase(createResidente.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createResidente.fulfilled, (state, action) => {
        state.loading = false
        state.residentes.unshift(action.payload.residente)
      })
      .addCase(createResidente.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Update
      .addCase(updateResidente.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateResidente.fulfilled, (state, action) => {
        state.loading = false
        const index = state.residentes.findIndex(
          (r) => r._id === action.payload.residente._id
        )
        if (index !== -1) {
          state.residentes[index] = action.payload.residente
        }
        if (state.currentResidente?._id === action.payload.residente._id) {
          state.currentResidente = action.payload.residente
        }
      })
      .addCase(updateResidente.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Delete
      .addCase(deleteResidente.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteResidente.fulfilled, (state, action) => {
        state.loading = false
        state.residentes = state.residentes.filter((r) => r._id !== action.payload)
      })
      .addCase(deleteResidente.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearCurrentResidente, clearError } = residenteSlice.actions
export default residenteSlice.reducer
