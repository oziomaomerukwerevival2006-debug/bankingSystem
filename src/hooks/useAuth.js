import { useSelector, useDispatch} from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, logoutUser, registerUser } from '../redux/authSlice';
import { ROLES, ROLE_REDIRECTS} from '../utils/constant'

export function useAuth(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { user, accessToken, role, isAuthenticated, loading, error} = useSelector(s => s.auth)

    const login = async(credentials) => {
        const result = await dispatch(loginUser(credentials))
        if (loginUser.fulfilled.match(result)){
            const useRole = result.payload?.user?.role || result.payload?.data?.user?.role
            const redirect = ROLE_REDIRECTS[userRole] || 'login'
            navigate(redirect)
            return { success: true}
        }
        return { success: false, error: result.payload}
    }

    const register = async (userData) => {
        const result = await dispatch(registerUser(userData))
        if(registerUser.fulfilled.match(result)){
            const userRole = result.payload?.user?.role || result.payload?.data?.user?.role
            const redirect = ROLE_REDIRECTS[userRole] || 'login'
            navigate(redirect)
            return { success: true}
        }
        return { success: false, error: result.payload}
    }

    const logout = async () => {
        await dispatch(logoutUser())
        navigate('/login')
    }

    const isAdmin = role === ROLES.ADMIN
    const  isBankAdmin = role === ROLES.BANK_ADMIN
    const  isCustomer = role === ROLES.CUSTOMER
     const  isStaff = role === ROLES.BANK_STAFF
    const   isCustomerService = role === ROLES.CUSTOMER_SERVICE
    const    hasRole = (...roles) => roles.includes(role)

    return{
        user, accessToken, role, isAuthenticated, loading, error, login, register, logout, isAdmin, isBankAdmin, isCustomer,isStaff, isCustomer, hasRole
    }
}

export default useAuth;