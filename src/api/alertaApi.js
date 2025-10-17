import axios from './axiosConfig'

export const alertaApi = {
  getAll: async (params = {}) => {
    const response = await axios.get('/alertas', { params })
    return response.data
  },

  getPendientes: async () => {
    const response = await axios.get('/alertas/pendientes')
    return response.data
  },

  getEstadisticas: async () => {
    const response = await axios.get('/alertas/estadisticas')
    return response.data
  },

  marcarLeida: async (id) => {
    const response = await axios.put(`/alertas/${id}/leer`)
    return response.data
  },

  marcarAtendida: async (id) => {
    const response = await axios.put(`/alertas/${id}/atender`)
    return response.data
  },
}

export default alertaApi
