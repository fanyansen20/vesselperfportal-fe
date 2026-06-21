import { currentThemeSelector } from 'config/config.slice'
import Content from 'layout/content.component'
import Header from 'layout/header.component'
import Sidebar from 'layout/sidebar.component'
import Page404 from 'pages/common/404-page/404-page.component'
import { Pending } from 'pages/common/pending/pending.component'
import { authAccessSelector } from 'pages/login/login.slice'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { IAuth } from 'repository/interface/auth.interface'
import './themes/dark-theme.css'

function App(): React.ReactElement {
    const auth: IAuth = useSelector(authAccessSelector)
    const currentTheme = useSelector(currentThemeSelector)
    const status = auth?.data?.status
    return (
        <div
            className={`logistical-layout scale-wrapper ${currentTheme}-theme`}
        >
            <div className="flex">
                <div className={`flex-grow flex flex-col overflow-auto`}>
                    <Header />
                    <div className="flex">
                        <Sidebar />
                        <div className="logistical-content">
                            <Content>
                                {status === 'Active' ? (
                                    <Outlet />
                                ) : (
                                    <Pending status={status} />
                                )}
                            </Content>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
