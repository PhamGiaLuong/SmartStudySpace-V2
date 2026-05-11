import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface UserInfo {
  id: number
  account_id: string
  name: string
  role: 'student' | 'teacher' | 'staff' | 'admin'
  email: string
  image: string
  faculty: string
  status: string
}

interface UserState {
  userInfo: UserInfo | null
  isAuthenticated: boolean
  token: string | null
}

const initialState: UserState = {
  userInfo: null,
  isAuthenticated: false,
  token: localStorage.getItem('s3_token') || null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setLoginSuccess: (
      state,
      action: PayloadAction<{ user: UserInfo; token: string }>
    ) => {
      state.userInfo = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true
      localStorage.setItem('s3_token', action.payload.token)
    },
    setLogout: (state) => {
      state.userInfo = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('s3_token')
    },
  },
})

export const { setLoginSuccess, setLogout } = userSlice.actions
export default userSlice.reducer
