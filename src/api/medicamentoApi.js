import axios from './axiosConfig'

export const medicamentoApi = {
  getAll: async (params = {}) => {
    const response = await axios.get('/medicamentos', { params })
    return response.data
  },

  getById: async (id) => {
    const response = await axios.get(`/medicamentos/${id}`)
    return response.data
  },

  getByResidente: async (residenteId) => {
    const response = await axios.get(`/medicamentos/residente/${residenteId}`)
    return response.data
  },

  create: async (data) => {
    const response = await axios.post('/medicamentos', data)
    return response.data
  },

  update: async (id, data) => {
    const response = await axios.put(`/medicamentos/${id}`, data)
    return response.data
  },

  delete: async (id) => {
    const response = await axios.delete(`/medicamentos/${id}`)
    return response.data
  },

  // Aplicaciones
  getAplicaciones: async (params = {}) => {
    const response = await axios.get('/medicamentos/aplicaciones/list', { params })
    return response.data
  },

  getAplicacionesByResidente: async (residenteId) => {
    const response = await axios.get(`/medicamentos/aplicaciones/residente/${residenteId}`)
    return response.data
  },

  createAplicacion: async (data) => {
    const response = await axios.post('/medicamentos/aplicaciones', data)
    return response.data
  },

  getPendientes: async () => {
    const response = await axios.get('/medicamentos/aplicaciones/pendientes')
    return response.data
  },
}

export default medicamentoApi
