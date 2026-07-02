import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RoleRoute({ children, roles = [] }){
    const { isAuthenticated } = useSelector(s => s.auth)
    

    if(isAuthenticated){
        return <Navigate to="/login" replace />
    }
    if (roles.length > 0 && !roles.includes(role)){
        return<Navigate to="/unauthorized" replace />
    }
    return children
}