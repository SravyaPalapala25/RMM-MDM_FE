import toast from '@/utils/functions/toast'
import { AxiosError } from 'axios'

// Define an interface for the expected error response shape (optional, adjust as per your API)
interface ApiErrorResponse {
  message?: string
  errors?: string[]
}

// Error handling function with proper typing
export const errorHandling = (error: AxiosError<ApiErrorResponse>) => {
  if (error.response) {
    const { status, data } = error.response
    if (status === 401) {
      console.error('Unauthorized! Redirecting to login...')
      toast.error({
        message: 'Unauthorized',
        description: 'You are not authorized to access this page.',
      })
      // Delay redirect slightly to ensure notification is visible
      setTimeout(() => {
        window.location.href = '/login' // Or use React Router's navigate if applicable
      }, 500)
    } else if (status === 403) {
      console.error('Forbidden: You don’t have permission.')
      toast.error({
        message: 'Forbidden',
        description: 'You don’t have permission.',
      })
    } else if (status >= 500) {
      console.error('Server error:', data.message || 'Something went wrong')
      toast.error({
        message: 'Server Error',
        description: data.message || 'Something went wrong',
      })
    } else {
      console.error('Server error:', data.message || 'Something went wrong')
      toast.error({
        message: 'Server Error',
        description: data.message || 'Something went wrong',
      })
    }
  } else if (error.request) {
    console.error('Network error: Please check your connection.')
    toast.error({
      message: 'Network Error',
      description: 'Please check your connection.',
    })
  } else {
    console.error('Request setup error:', error.message)
    toast.error({
      message: 'Request Setup Error',
      description: error.message,
    })
  }
}
