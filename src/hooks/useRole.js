import { useSelector } from 'react-redux';
import { ROLES } from '../utils/constant'

export function useRole(){
    const { role } = useSelector(s => s.auth)
    return {
        role,
        isAdmin: role === ROLES.ADMIN,
        isBankAdmin: role === ROLES.BANK_ADMIN,
        isCustomer: role === ROLES.CUSTOMER,
        isStaff: role === ROLES.BANK_STAFF,
        isCustomerService: role === ROLES.CUSTOMER_SERVICE,
        hasRole: (...roles) => roles.includes(role)
    }
}

export default useRole;