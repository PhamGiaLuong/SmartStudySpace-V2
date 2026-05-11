import type { AppDispatch } from '@/redux'
import { logout } from '@/redux/slices/UserSlice'

let logoutTimer: ReturnType<typeof setTimeout> | null = null

const TIME_TO_LOGOUT = 30 * 60 * 1000 // 30 minutes

export const StartLogoutTimer = (
  dispatch: AppDispatch,
  duration = TIME_TO_LOGOUT
) => {
  // Clear old time out
  if (logoutTimer) clearTimeout(logoutTimer)

  logoutTimer = setTimeout(() => {
    dispatch(logout())
    localStorage.removeItem('token')
    logoutTimer = null
  }, duration)
}

export const ResetLogoutTimer = (
  dispatch: AppDispatch,
  duration = TIME_TO_LOGOUT
) => {
  StartLogoutTimer(dispatch, duration)
}

export const ClearLogoutTimer = () => {
  if (logoutTimer) {
    clearTimeout(logoutTimer)
    logoutTimer = null
  }
}
