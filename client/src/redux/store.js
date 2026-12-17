import { combineReducers, configureStore } from '@reduxjs/toolkit'
import userReducer from './user/userSlice.js'
import { persistReducer, persistStore } from 'redux-persist'
import _storage from 'redux-persist/lib/storage'

// Vite 8 (Rolldown) CJS interop may wrap the default export one extra level.
// `_storage.default` holds the real adapter when that happens; fall back to
// `_storage` itself for Vite dev-server and environments where it is unwrapped.
const storage = _storage.default ?? _storage

const rootReducer = combineReducers({ user: userReducer })

const persistConfig = {
	key: 'root',
	storage,
	version: 1,
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
	reducer: persistedReducer,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: false,
		}),
})

export const persistor = persistStore(store)
