import App from 'App'
import { IRoute } from 'common/common.interface'
import { IConfig } from 'config/config.interface'
import { useConfig } from 'config/config.service'
import { configSelector } from 'config/config.slice'
import Page404 from 'pages/common/404-page/404-page.component'
import Login from 'pages/login/login.component'
import { useSelector } from 'react-redux'
import { Route, Routes } from 'react-router-dom'
import { routes } from './common/routes/routes'
import { IAuth } from 'repository/interface/auth.interface'
import { authAccessSelector } from 'pages/login/login.slice'

const AppRoute: React.FC = () => {
    useConfig()
    const config: IConfig = useSelector(configSelector)

    const loadMenu = (
        idx: number,
        path: string,
        Content: () => JSX.Element,
    ) => {
        return <Route key={idx} path={path} Component={Content} />
    }

    const loadSubMenu = (sub: IRoute[]) => {
        return sub?.map((item, idxx) => {
            return (
                <Route key={idxx} path={item.path} Component={item.Content} />
            )
        })
    }

    const auth: IAuth = useSelector(authAccessSelector)
    const userRole = auth.data?.role

    return (
        <Routes>
            {/* Route Before Logun */}
            <Route path="/login" element={<Login />} />

            {/* Route After Login */}
            <Route element={<App />}>
                {routes
                    .filter((route) => route?.roles?.includes(userRole!))
                    .map(
                        (
                            { Content, path, expandable, sub }: IRoute,
                            idx: number,
                        ) => {
                            if (sub) {
                                /* 
                                Main menu has sub menu & content: load main menu & sub menu
                                Main menu has sub menu but no content : load sub menu
                            */
                                if (Content) {
                                    return [
                                        loadMenu(idx, path, Content),
                                        loadSubMenu(sub),
                                    ]
                                } else {
                                    return loadSubMenu(sub)
                                }
                            } else {
                                return Content && loadMenu(idx, path, Content)
                            }
                        },
                    )}
            </Route>

            {/* 404 */}
            <Route path="/*" element={<Page404 />} />
        </Routes>
    )
}

export default AppRoute
