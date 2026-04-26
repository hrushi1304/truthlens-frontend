import axios from 'axios'
import { supabase } from './supabase'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Creates axios instance
const api = axios.create({
  baseURL: BASE_URL,
})

// Automatically attaches the user's auth token to every request
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})

export const detectText = (text) =>
  api.post('/detect/text', { text })

export const detectImage = (formData) =>
  api.post('/detect/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

export const getHistory = () =>
  api.get('/history')

export default api