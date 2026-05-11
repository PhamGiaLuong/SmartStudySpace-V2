import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  id: string | null
  name: string | null
  role: string | null
  image: string | null
  isAuthenticated: boolean
}

const initialState: UserState = {
  id: null,
  name: null,
  role: null,
  image: null,
  isAuthenticated: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login(
      state,
      action: PayloadAction<{
        id: string
        name: string
        role: string
        image: string
      }>
    ) {
      state.id = action.payload.id
      state.name = action.payload.name
      state.role = action.payload.role
      state.image = action.payload.image
      state.isAuthenticated = true
    },
    logout(state) {
      state.id = null
      state.name = null
      state.role = null
      state.image = null
      state.isAuthenticated = false
    },
  },
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer
