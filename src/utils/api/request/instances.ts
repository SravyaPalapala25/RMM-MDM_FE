import axios, { AxiosInstance } from 'axios'
import {
  API_URL,
  AUTH_API_PREFIX,
  BASE_API_PREFIX,
  SETTINGS_API_PREFIX,
} from '../../env'
import { getLocalToken } from '../../functions'
import { errorHandling } from './errorHandling'

// Function to apply interceptors with all headers
const applyInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      // Set all headers dynamically
      config.headers['Content-Type'] = 'application/json'
      config.headers.Authorization = `Bearer ${getLocalToken()}`
      return config
    },
    (error) => Promise.reject(error),
  )

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      errorHandling(error)
      return Promise.reject(error)
    },
  )
}

// Base API instance
export const api = axios.create({
  baseURL: API_URL + BASE_API_PREFIX,
})

// Auth API instance
export const authApi = axios.create({
  baseURL: API_URL + AUTH_API_PREFIX,
})

// Settings API instance
export const settingsApi = axios.create({
  baseURL: API_URL + SETTINGS_API_PREFIX,
})

// Apply interceptors to both instances
applyInterceptors(api)
applyInterceptors(authApi)
applyInterceptors(settingsApi)
