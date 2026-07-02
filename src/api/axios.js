import axios from 'axios'
import toast from 'react-hot-toast'
import { getStore } from '../utils/tokenService'
import { logout, updateToken } from '../redux/authSlice'

const BASE_URL = 'https://khristmonie.onrender.com/api/v1'

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
})

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const store = getStore()

        if (store) {
            const token = store.getState().auth?.accessToken

            if (token) {
                config.headers.Authorization = `Bearer ${token}`
            }
        }

        return config
    },
    (error) => Promise.reject(error)
)

// Response Interceptor
axiosInstance.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config
        const store = getStore()

        // Refresh token on 401
        if (
            store &&
            error.response?.status === 401 &&
            !originalRequest?._retry
        ) {
            originalRequest._retry = true

            try {
                const refreshToken = store.getState().auth?.refreshToken

                if (refreshToken) {
                    const response = await axios.post(
                        `${BASE_URL}/auth/refresh`,
                        { refreshToken }
                    )

                    const { accessToken } = response.data

                    store.dispatch(updateToken({ accessToken }))

                    originalRequest.headers.Authorization = `Bearer ${accessToken}`

                    return axiosInstance(originalRequest)
                }
            } catch (refreshError) {
                store.dispatch(logout())
                window.location.href = '/login'
                return Promise.reject(refreshError)
            }

            store.dispatch(logout())
            window.location.href = '/login'
        }

        switch (error.response?.status) {
            case 403:
                toast.error(
                    'Access denied. You do not have permission to perform this action.'
                )
                break

            case 429:
                toast.error('Too many requests. Please slow down.')
                break

            case 500:
                toast.error('Server error. Please try again later.')
                break
        }

        if (error.code === 'ECONNABORTED') {
            toast.error('Request timed out. Please check your connection.')
        }

        return Promise.reject(error)
    }
)

export default axiosInstance