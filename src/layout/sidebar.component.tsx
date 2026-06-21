import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IRoute } from 'common/common.interface'
import { useAppDispatch, useAppSelector } from 'store'
import {
    closeMenuHandler,
    openMenuHandler,
    getOpenMenu,
    closeSideModalHandler,
} from 'common/common.slice'
import Menu from './menu/menu.component'
import './layout.style.css'
import { clientVersionSelector } from 'config/config.slice'

// icons & logos
import { ReactComponent as StandaloneIcon } from 'assets/img/icons/yansen.svg'
import { authAccessSelector, removeSession } from 'pages/login/login.slice'
import { routes } from '../common/routes/routes'
import { IAuth } from 'repository/interface/auth.interface'
import { useSelector } from 'react-redux'

const Sidebar: React.FC = () => {
    const nav = useNavigate()
    const dispatch = useAppDispatch()
    const isExpand = useAppSelector(getOpenMenu)
    const clientVersion = useAppSelector(clientVersionSelector)
    const [logoHiddenClass, setLogoHiddenClass] = useState<string>('')
    const [smallLogoHiddenClass, setSmallLogoHiddenClass] = useState<string>('')
    const expandHandler = () =>
        isExpand ? closeMenuHandler() : openMenuHandler()
    const widthClass = isExpand
        ? 'sm:w-[100vw] w-[250px] '
        : 'sm:w-0 sm:ml-[-80px]  w-[82px] 3k:w-[92px]'
    const mobilePadding = isExpand ? 'sm:p-[16px]' : 'sm:py-[16px]'
    const sidebarLogo = isExpand
        ? 'ri-arrow-left-double-line'
        : 'ri-arrow-right-double-line'

    useEffect(() => {
        // smooth transition
        let delay = 0
        if (isExpand) {
            delay = 100
        }
        setTimeout(() => {
            setLogoHiddenClass(isExpand ? '!opacity-100' : 'opacity-0 hide')
            setSmallLogoHiddenClass(
                !isExpand ? '!opacity-100' : 'opacity-0 hide',
            )
        }, delay)
    }, [isExpand])

    function isMobile() {
        return window.matchMedia('(max-width: 768px)').matches
    }

    const actionHandler = (path: string) => {
        dispatch(closeSideModalHandler())
        if (isMobile()) {
            dispatch(closeMenuHandler())
        }
        nav(path)
    }

    const auth: IAuth = useSelector(authAccessSelector)
    const userRole = auth.data?.role

    return (
        <div className={`themes-sidebar  sm:border-t mobile-version z-[999]`}>
            {/* Logo */}
            <div className="hidden themes-sidebar-header min-w-[82px] h-[64px] 3k:h-[74px] flex w-full justify-between items-center  border-b-2 themes-border-brand-v4">
                <div
                    className={`logo-animation w-full flex justify-between items-center px-5 `}
                    style={{ display: isExpand ? '' : '' }}
                >
                    <StandaloneIcon
                        width={120}
                        height={40}
                        onClick={() => nav('/')}
                        className={`themes-sidebar-icon cursor-pointer`}
                    />
                </div>
            </div>

            {/* Routes */}
            <div
                className={`border-r themes-border-color flex flex-col justify-between top-0 left-0 transition-all ease-in-out duration-[0.5s]  sm:overflow-hidden border-[#f6f7fb] h-[calc(100vh-4rem)] transform ${widthClass} ${mobilePadding} px-5 pt-2`}
            >
                <div className="flex-auto flex flex-col h-[calc(100vh-6rem)] overflow-hidden">
                    {routes
                        ?.filter(
                            (route) =>
                                route.show === true &&
                                route?.roles?.includes(userRole!),
                        )
                        .map((route: IRoute, idx: number) => (
                            <Menu
                                {...route}
                                showName={isExpand}
                                key={idx}
                                openSideBar={() => dispatch(openMenuHandler())}
                                action={actionHandler}
                            />
                        ))}

                    {/* Logout */}
                    <div className="hidden sm:block">
                        <Menu
                            showName={isExpand}
                            openSideBar={() => dispatch(openMenuHandler())}
                            action={(props) => {
                                actionHandler(props)
                                removeSession()
                            }}
                            text={'Logout'}
                            path={'#'}
                            icon="ri-logout-box-r-line text-size-XL 3k:text-size-3K"
                        />
                    </div>
                </div>

                <div className="flex-1 py-4 px-0 text-center text-size-XS 3k:text-size-M">
                    V {clientVersion?.version}
                </div>
            </div>
        </div>
    )
}

export default Sidebar
