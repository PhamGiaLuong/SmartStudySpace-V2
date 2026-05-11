import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface ModalState {
  openKey: string | null
  modalProps: Record<string, any>
}

const initialState: ModalState = {
  openKey: null,
  modalProps: {},
}

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (
      state,
      action: PayloadAction<{ key: string; props?: Record<string, any> }>
    ) => {
      state.openKey = action.payload.key
      state.modalProps = action.payload.props || {}
    },
    closeModal: (state) => {
      state.openKey = null
      state.modalProps = {}
    },
  },
})

export const { openModal, closeModal } = modalSlice.actions
export default modalSlice.reducer
