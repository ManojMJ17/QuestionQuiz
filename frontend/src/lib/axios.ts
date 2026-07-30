import axios, { AxiosError } from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status
    const message =
      (typeof error.response?.data === 'string' && error.response.data) ||
      (error.response?.data as { message?: string } | undefined)?.message ||
      error.message ||
      'Something went wrong. Please try again.'

    return Promise.reject(new ApiError(message, status))
  },
)
