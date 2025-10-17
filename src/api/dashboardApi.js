import axios from './axiosConfig'

export const dashboardApi = {
  getGeneral: async () => {
    const response = await axios.get('/dashboard/general')
    return response.data
  },

  getResidente: async (id) => {
    const response = await axios.get(`/dashboard/residente/${id}`)
    return response.data
  },
}

export default dashboardApi
