import axios from './axiosConfig'

export const authApi = {
  login: async (credentials) => {
    const response = await axios.post('/auth/login', credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await axios.post('/auth/register', userData)
    return response.data
  },

  getMe: async () => {
    const response = await axios.get('/auth/me')
    return response.data
  },

  logout: async () => {
    const response = await axios.post('/auth/logout')
    return response.data
  },

  forgotPassword: async (email) => {
    const response = await axios.post('/auth/forgot-password', { email })
    return response.data
  },

  refreshToken: async (refreshToken) => {
    const response = await axios.post('/auth/refresh', { refreshToken })
    return response.data
  },
}

export default authApi
