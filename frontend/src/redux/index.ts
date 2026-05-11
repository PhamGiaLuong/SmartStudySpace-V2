import { configureStore } from '@reduxjs/toolkit'
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from 'redux'

// Import reducers
import languageReducer from './slices/LanguageSlice'
import userReducer from './slices/UserSlice'
import modalReducer from './slices/ModalSlice'

// Combine reducers
const rootReducer = combineReducers({
  language: languageReducer,
  user: userReducer,
  modal: modalReducer,
})

// Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['language', 'user'],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
