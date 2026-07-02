import { configureStore, combineReducers } from '@reduxjs/toolkit'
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

import storageModule from 'redux-persist/lib/storage'

import authReducer from '../redux/authSlice'
import { injectStore } from '../utils/tokenService'

const storage = storageModule.default ?? storageModule

const authPersistConfig = {
    key: 'auth',
    storage,
    whitelist: ['user', 'accessToken', 'refreshToken', 'role', 'isAuthenticated']
}

const rootReducer = combineReducers({
    auth: persistReducer(authPersistConfig, authReducer)
})

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
            },
        }),
})

injectStore(store)

export const persistor = persistStore(store)
export default store