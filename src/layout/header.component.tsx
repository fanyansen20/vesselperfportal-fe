import React, { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './layout.style.css'
import { useAppDispatch, useAppSelector } from 'store'
import {
    closeMenuHandler,
    getOpenMenu,
    openMenuHandler,
} from 'common/common.slice'
import { useOutsideClickHandling } from 'common/common.service'
import { useSelector } from 'react-redux'
import { AvatarCircle } from 'loglines-component'
import { authAccessSelector, removeSession } from 'pages/login/login.slice'
import { ReactComponent as StandaloneIcon } from 'assets/img/icons/yansen-small.svg'
import { logout } from 'repository/auth.repository'
import { useTranslation } from 'react-i18next'
import { roleTranslateMap } from 'common/dropdown/dropdown.static'
import { selectDashboardType } from 'pages/dashboard/dashboard.slice'

export default function Header(): React.ReactElement {
    const expandMenu = useAppSelector(getOpenMenu)
    const user = useSelector(authAccessSelector)
    const wrapperRef = useRef(null)
    const expandHandler = () =>
        expandMenu ? closeMenuHandler() : openMenuHandler()
    const nav = useNavigate()
    const dispatch = useAppDispatch()
    const location = useLocation()
    const dashboardType = useSelector(selectDashboardType)

    // Side Menu Right handling
    const [openUserMenu, setOpenUserMenu] = useState(false)
    const { t } = useTranslation()
    // outside click handler
    useOutsideClickHandling(wrapperRef, () => {
        setOpenUserMenu(false)
    })

    const menuRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setOpenUserMenu(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const getPageTitle = () => {
        const path = location.pathname

        switch (true) {
            case path === '/':
                if (dashboardType.id === 0) {
                    return dashboardType.name
                        ? t('menu.dashboard_mode.create')
                        : ''
                } else if (dashboardType.mode === 'editor') {
                    return dashboardType.name
                        ? t('menu.dashboard_mode.edit', {
                              name: dashboardType.name,
                          })
                        : ''
                } else {
                    return dashboardType.name
                        ? t('menu.dashboard_mode.view', {
                              name: dashboardType.name,
                          })
                        : ''
                }
            case path === '/manage-user':
                return t('menu.user')

            case path === '/report':
                return t('menu.report')

            case path === '/settings':
                return t('menu.setting')

            case path.startsWith('/vessels/details'):
                return t('menu.vessel_detail')

            case path.startsWith('/dashboard/custom-themes'):
                if (dashboardType.id === 0) {
                    return t('menu.customise_chart_palette_editor')
                } else {
                    return t('menu.customise_chart_palette')
                }

            default:
                return ''
        }
    }

    return (
        <div className="sm:w-screen" ref={wrapperRef}>
            <div className="h-[64px] 3k:h-[74px] overflow-hidden w-full flex items-center justify-between static themes-header pr-5">
                <div className="flex flex-row items-center">
                    <StandaloneIcon
                        width={82}
                        height={30}
                        className="themes-sidebar-icon cursor-pointer 3k:w-[90px]"
                        onClick={() => nav('/')}
                    />
                    <span className="text-size-L font-normal ml-5">
                        {getPageTitle()}
                    </span>
                </div>

                <div className="flex items-center gap-5">
                    {/* Additional header in mobile */}
                    <div className="mobile-header-additional">
                        <i
                            className={`ri-menu-line cursor-pointer z-50 text-size-XL 3k:text-size-3K`}
                            onClick={() => dispatch(expandHandler())}
                        />
                    </div>

                    {/* Breadcrumb */}
                    {/* <BreadCrumb action={nav} paths={paths} /> */}
                </div>

                {/* User Section */}
                <div className="flex justify-end sm:hidden">
                    {/* <div className=" border-r px-3 text-center">
                        <i className="ri-message-3-line  cursor-pointer"></i>
                    </div>
                    <div className=" border-r px-3  cursor-pointer text-center   ">
                        <i className="ri-notification-line  cursor-pointer"></i>
                    </div> */}
                    <div
                        className="pl-3 items-center flex gap-[4px]"
                        onClick={() => {
                            setOpenUserMenu(!openUserMenu)
                        }}
                    >
                        <div className="rounded-full w-[24px] 3k:w-[34px] mr-[12px] cursor-pointer">
                            <AvatarCircle
                                size={
                                    window.innerWidth! >= 2880 ? 40 : undefined
                                }
                                name={user.data?.email ?? 'User'}
                            />
                        </div>
                        <div className="sm:hidden flex flex-1 flex-col gap-1 cursor-pointer">
                            <p className="text-size-S 3k:text-size-MS font-bold leading-none">
                                {user.data?.userName ?? ''}
                            </p>
                            <p className="text-size-S 3k:text-size-MS leading-none">
                                {roleTranslateMap(t)[user.data?.role!] ?? ''}
                            </p>
                        </div>
                    </div>
                    <div
                        onClick={() => {
                            setOpenUserMenu(!openUserMenu)
                        }}
                        className="cursor-pointer sm:pl-0 pl-3"
                    >
                        <i className="ri-arrow-down-s-line text-size-XL 3k:text-size-3K"></i>
                    </div>

                    <PopupUserMenu
                        menuRef={menuRef}
                        isOpen={openUserMenu}
                        funcProfile={() => {
                            // nav('/profile')
                        }}
                        funcLogout={() => {
                            logout()
                            removeSession()
                        }}
                        setCloseUserMenu={() => {
                            setOpenUserMenu(false)
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export const PopupUserMenu = ({
    isOpen,
    funcLogout,
    funcProfile,
    menuRef,
    setCloseUserMenu,
}: {
    isOpen: boolean
    funcLogout: () => void
    funcProfile: () => void
    menuRef: React.LegacyRef<HTMLDivElement>
    setCloseUserMenu: () => void
}) => {
    const showClass = isOpen
        ? 'opacity-100 visible duration-300'
        : 'opacity-0 invisible ! mt-[3.5rem]'
    const user = useSelector(authAccessSelector)
    const { t } = useTranslation()
    return (
        <div
            ref={menuRef}
            className={`${showClass} rounded-logistical-radius absolute right-0 top-0 themes-header-profile border border-gray-300 shadow-md 
    mt-[67px] 3k:mt-[77px] mr-[16px]
    z-[10]`}
        >
            <div>
                <div className="p-[10px] flex flex-col text-[#525D73] font-light">
                    <span className="text-size-S 3k:text-size-MS">{`ID: ${user?.data.userId}`}</span>
                    <span className="text-size-S 3k:text-size-MS">{`${user?.data.email}`}</span>
                </div>
                <div className="border-t" />
                <div
                    className="px-[10px] py-[5px] gap-[10px] flex items-center cursor-pointer themes-header-profile-menu rounded"
                    onClick={() => {
                        funcLogout()
                        setCloseUserMenu()
                    }}
                >
                    <i className="ri-logout-box-r-line text-size-XL"></i>
                    <span className="text-size-S 3k:text-size-MS font-thin">
                        {t('button.logout')}
                    </span>
                </div>
            </div>
        </div>
    )
}
