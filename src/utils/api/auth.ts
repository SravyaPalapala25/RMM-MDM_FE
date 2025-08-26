import { authApi } from './request/instances'

export const getMeAPI = () => {
  return authApi.get('/current-user')
}

export const loginAPI = (data: { email: string; password: string }) => {
  return authApi.post('/login', data)
}
