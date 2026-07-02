import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import authService from '../service/authService'
import toast from 'react-hot-toast'
import { isThisQuarter } from 'date-fns'
import { transformValueTypes } from 'framer-motion'

export const loginUser = createAsyncThunk(
    'auth/login',
    async (credentials, {rejectWithValue}) => {
        try{
            const data = await authService.login(credentials)
            return data
        }catch(error){
            return rejectWithValue(error.response?.data?.message || 'Login failed')
        }
    }
)

export const registerUser = createAsyncThunk(
    'auth/register',
    async (userData, {rejectWithValue}) => {
        try{
            const data = await authService.register(userData)
            return data
        }catch(error){
            return rejectWithValue(error.response?.data?.message || 'Registration failed')
        }
    }
)

export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (_, {rejectWithValue}) => {
        try{
          const data = await authService.logout()
            return data
        }catch(error){
            return rejectWithValue(error.response?.data?.message)
        }
    }
)

export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchCurrentUser',
    async (_, {rejectWithValue}) => {
        try{
           const data = await authService.getCurrentUser()
            return data
        }catch(error){
            return rejectWithValue(error.response?.data?.message)
        }
    }
)

const authSlice = createSlice({
    name:'auth',
    initialState:{
    user: null,
    accessToken: null,
    refreshToken: null,
    role: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    },

    reducers: {
        logout: (state) => {
            state.user = null
            state.accessToken = null
            state.refreshToken = null
            state.role = null
            state.isAuthenticated = false
            state.loading = null
            state.error = null
        },
        updateToken: (state, action) => {
            state.accessToken = action.payload.accessToken
        },
        clearError: (state) => {
            state.error = null
        },
        updateUser: (state, action) => {
            state.user = {... state.user, ...action.payload}
        }
    },

    extraReducers: (builder) => {
        builder
        .addCase(loginUser.pending, (state) => {
            state.loading = true
            state.error = null
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false
            state.user =action.payload.user || action.payload.data?.user
            state.accessToken = action.payload.accessToken || action.payload.data?.token 
            state.refreshToken = action.payload.refreshToken || action.payload.data?.refreshToken
            state.role = action.payload.user?.role || action.payload.data?.user?.role
            state.isAuthenticated = true 
            toast.success('Welcome back!')
        })
        .addCase(loginUser.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
            toast.error(action.payload ||'Login failed')
        })
        .addCase(fetchCurrentUser.fulfilled, (state,action) => {
            state.user = action.payload.user || action.payload.data
            state.role = action.payload.user?.role || action.payload.data?.role
        })
    }
})

export const { logout, updateToken, clearError, updateUser } = authSlice.actions

export default authSlice.reducer