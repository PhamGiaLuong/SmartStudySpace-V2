import axios from 'axios'
import { store } from '@/redux'
import { logout } from '@/redux/slices/UserSlice'
import { StatusCodes } from 'http-status-codes'
import { PATH } from '@/utils/Constants'
import { toast } from 'react-toastify'

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
})

axiosClient.interceptors.request.use(
  (config) => {
    const state = store.getState()
    const token = state.user?.id ? localStorage.getItem('token') : null
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response
      switch (status) {
        case StatusCodes.UNAUTHORIZED:
          toast.warning('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại!')
          store.dispatch(logout())
          localStorage.removeItem('token')
          // window.location.href = PATH.LOGIN
          break

        case StatusCodes.FORBIDDEN:
          toast.error('Forbidden (403). Bạn không có quyền truy cập.')
          break

        case StatusCodes.NOT_FOUND:
          toast.error('Not Found (404). Không tìm thấy tài nguyên.')
          break

        case StatusCodes.INTERNAL_SERVER_ERROR:
          toast.error(
            'Internal Server Error (500). Có lỗi từ máy chủ, vui lòng thử lại sau.'
          )
          break

        default:
          toast.error(`An error occurred with status code: ${status}`)
      }
      return Promise.reject(error)
    } else if (error.request) {
      toast.error('No response received:', error.request)
    } else {
      toast.error('Error setting up request:', error.message)
    }

    return Promise.reject(error)
  }
)

export default axiosClient
