import { Dashboard } from 'pages/dashboard/dashboard.component'
import DashboardDetails from 'pages/dashboard/dashboard-details/dashboard-details.component'
import CustomThemes from 'pages/custom-themes/custom-themes.component'
import { IRoute } from 'common/common.interface'
import User from 'pages/user/user.component'
import Report from 'pages/report/report.component'
import Settings from 'pages/settings/settings.component'

export const routes: IRoute[] = [
    {
        path: '/',
        text: 'Dashboard',
        Content: Dashboard,
        show: true,
        icon: 'ri-dashboard-line',
        roles: ['Regular', 'Admin', 'Superadmin'],
        textTranslationCode: 'menu.dashboard',
    },
    {
        path: '/dashboard/custom-themes',
        text: 'Customise Chart Palette',
        Content: CustomThemes,
        show: false,
        roles: ['Admin', 'Superadmin'],
    },
    {
        path: '/vessels/details/:id',
        text: 'Dashboard',
        Content: DashboardDetails,
        roles: ['Regular', 'Admin', 'Superadmin'],
    },
    {
        path: '/report',
        text: 'Report',
        Content: Report,
        show: true,
        icon: 'ri-book-marked-line',
        roles: ['Admin', 'Superadmin'],
        textTranslationCode: 'menu.report',
    },
    {
        path: '/manage-user',
        text: 'Manage User',
        Content: User,
        show: true,
        icon: 'ri-user-line',
        roles: ['Admin', 'Superadmin'],
        textTranslationCode: 'menu.user',
    },
    {
        path: '/settings',
        text: 'Settings',
        Content: Settings,
        show: true,
        icon: 'ri-settings-4-line',
        roles: ['Regular', 'Admin', 'Superadmin'],
        textTranslationCode: 'menu.setting',
    },
]
