import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from '../layout/PublicLayout'
import Home from '../pages/public/Home'
import Login from '../pages/public/Login'
import { Suspense, lazy } from 'react'
import { PageLoader } from '../components/common/Loader'
import ProtectedRoute from '../components/common/ProtectedRoute'
import RoleRoute from '../components/common/RoleRoute'
import { AdminLayout } from '../layout/AdminLayout'
import AdminDashboard from '../pages/admin/AdminDashboard'


const ROLES = {
    ADMIN: 'admin',
    BANK_ADMIN: 'bank_admin',
    CUSTOMER: 'customer',
    STAFF: 'staff',
    CS: 'customer_service',
}
function Wrap({ children }){
    return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

export default function AppRoutes(){
    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route index element={<Home />} />
            </Route>

            <Route path="login" element={<Login />} />

          {/* Admin Dashboard */}
          <Route path='admin'
          element={
            <ProtectedRoute>
                <RoleRoute roles={[ROLES.ADMIN]}>
                <AdminLayout />
                </RoleRoute>
            </ProtectedRoute>
          }

          >
            <Route index element={<AdminDashboard />} />
          </Route>

        </Routes>
    )
}