import DashboardLayout from "./DashboardLayout";
import { HomeIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const adminNavItems = [
    {
        group: 'overview',
        items: [
            { label: 'Dashboard', path: '/admin', icon: HomeIcon},
            { label: 'Analytics', path: '/admin/analytics', icon: ChartBarIcon},
        ]
    }
]

export function AdminLayout(){
    return <DashboardLayout navItems={adminNavItems} title="Admin" />
}

