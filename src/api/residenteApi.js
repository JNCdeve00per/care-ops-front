import axios from './axiosConfig'

export const residenteApi = {
  getAll: async (params = {}) => {
    const response = await axios.get('/residentes', { params })
    return response.data
  },

  getById: async (id) => {
    const response = await axios.get(`/residentes/${id}`)
    return response.data
  },

  getDashboard: async (id) => {
    const response = await axios.get(`/residentes/${id}/dashboard`)
    return response.data
  },

  create: async (data) => {
    const response = await axios.post('/residentes', data)
    return response.data
  },

  update: async (id, data) => {
    const response = await axios.put(`/residentes/${id}`, data)
    return response.data
  },

  delete: async (id) => {
    const response = await axios.delete(`/residentes/${id}`)
    return response.data
  },
}

export default residenteApi
