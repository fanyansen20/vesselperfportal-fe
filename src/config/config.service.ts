import axios from 'axios'
import {
    authAccessSelector,
    removeSession,
    sessionTimeOut,
    setLoginData,
} from 'pages/login/login.slice'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { IBuildVersion, IConfig } from './config.interface'
import { useEffect, useRef, useState } from 'react'
import {
    currentThemeSelector,
    setAutoScroll,
    setChartLabels,
    setClientVersion,
    setConfig,
    setNotification,
    setSettingId,
    setTheme,
} from './config.slice'
import { store } from 'store'
import { ThemeType } from 'common/common.interface'
import { IAuth } from 'repository/interface/auth.interface'
import { getUserSelfDetail } from 'repository/user.repository'
import {
    getSetting,
    submitDefaultSettings,
} from 'repository/setting.repository'
import { ISetting } from 'repository/interface/setting.interface'
import { visualPreferenceReverseMap } from 'pages/settings/settings.static'
import i18n from './config-i18n.service'

export const useConfig = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const auth: IAuth = useSelector(authAccessSelector)
    const token = auth?.data?.token
    const userId = auth?.data?.userId
    const roleId = auth?.data?.roleId
    const role = auth?.data?.role
    const status = auth?.data?.status

    const currentTheme: ThemeType = useSelector(currentThemeSelector)
    const [sessionExpDate, setSessionExpDate] = useState<Date | null>(null)
    const [triggerEvent, setTriggerEvent] = useState<boolean>(false)

    // check session function
    const checkSession = (sess?: Date) => {
        if (!sess) return

        const now = new Date()
        if (sess < now) {
            sessionTimeOut()
            setSessionExpDate(null)
        }
    }

    const checkSessionRef = useRef(() => {
        checkSession()
    })

    // Update checkSessionRef.current whenever sessionExpDate changes
    useEffect(() => {
        const cSessionRef = checkSessionRef.current
        if (!sessionExpDate) {
            window.removeEventListener('mousemove', cSessionRef)
            return
        }

        checkSessionRef.current = () => {
            checkSession(sessionExpDate)
        }
        setTimeout(() => {
            setTriggerEvent(!triggerEvent)
        }, 400)
    }, [sessionExpDate])

    useEffect(() => {
        const checkSession = checkSessionRef.current
        window.addEventListener('mousemove', checkSession)
    }, [triggerEvent])

    // axios -------------------------------------------------------------------
    if (token) {
        axios.defaults.paramsSerializer = { indexes: null }
        axios.defaults.headers.common['Content-Type'] = 'application/json'
        axios.defaults.headers['Access-Control-Allow-Origin'] = '*'
        axios.defaults.headers.common.Accept = 'application/json'
        axios.defaults.headers.common.Authorization = `Bearer ${token}`
        axios.defaults.timeout = 500000
    }

    // use Effect ---------------------------------------------------------------
    useEffect(() => {
        const init = async () => {
            await starting()
            if (!token || !roleId || !status || !userId || !role) {
                removeSession()
                return
            }

            await getUserSelfDetail()
                .then((response) => {
                    if (!response) return
                    if (!response?.data.id) {
                        removeSession()
                        return
                    }
                    const newRole = response?.data.role?.role!
                    const newRoleId = response?.data.role?.id!
                    const newStatus = response?.data.status!
                    const newName = response?.data.name!

                    const hasRoleChanged =
                        newRole && newRole !== auth?.data?.role
                    const hasRoleIdChanged =
                        newRoleId && newRoleId !== auth?.data?.roleId
                    const hasStatusChanged =
                        newStatus && newStatus !== auth?.data?.email
                    const hasNameChanged =
                        newName && newName !== auth?.data?.userName

                    if (
                        hasRoleChanged ||
                        hasStatusChanged ||
                        hasNameChanged ||
                        hasRoleIdChanged
                    ) {
                        store.dispatch(
                            setLoginData({
                                message: '',
                                isSuccess: true,
                                data: {
                                    ...auth.data,
                                    role: hasRoleChanged
                                        ? newRole
                                        : auth.data.role,
                                    roleId: hasRoleChanged
                                        ? newRoleId
                                        : auth.data.roleId,
                                    status: hasStatusChanged
                                        ? newStatus
                                        : auth.data.status,
                                    userName: hasNameChanged
                                        ? newName
                                        : auth.data.userName,
                                },
                            }),
                        )
                    }
                })
                .catch((error) => {
                    console.error('Error fetching user details:', error)
                })

            await getSetting(userId)
                .then(async (response) => {
                    let settingData: ISetting
                    if (response?.data) {
                        settingData = response.data
                    } else {
                        const res = await submitDefaultSettings({ userId })
                        settingData = res?.data!
                    }

                    store.dispatch(
                        setTheme(
                            (visualPreferenceReverseMap[
                                settingData.displayMode
                            ] as ThemeType) || 'light',
                        ),
                    )
                    store.dispatch(
                        setNotification(
                            settingData.isNotificationActive === null ||
                                undefined
                                ? true
                                : settingData.isNotificationActive,
                        ),
                    )
                    store.dispatch(
                        setAutoScroll(
                            settingData.isAutoScrollActive === null || undefined
                                ? false
                                : settingData.isAutoScrollActive,
                        ),
                    )
                    store.dispatch(
                        setChartLabels(
                            settingData.isChartLabelActive === null || undefined
                                ? false
                                : settingData.isChartLabelActive,
                        ),
                    )
                    store.dispatch(setSettingId(settingData.id ?? 0))
                    i18n.changeLanguage(settingData.language)
                })
                .catch((error) => {
                    console.error('Error fetching user settings:', error)
                })
        }

        init()
    }, [])

    // useEffect(() => {
    //     if (token === '' || !token) starting()
    // }, [auth])

    useEffect(() => {
        const theme = currentTheme ?? 'default'
        const body = document.body
        body.removeAttribute('class')
        body.classList.add(theme)
    }, [currentTheme])

    useEffect(() => {
        // handling session)
        if (!token) {
            navigate('/login')

            // reset store
            // resetStore()
        } else {
            // Check Session ----------------------------------
            // const jwtPayload = JSON.parse(window.atob(token.split('.')[1]))
            // // Replace timestamp_variable with your timestamp
            // const timestamp: number = jwtPayload.exp
            // // Convert timestamp to milliseconds
            // var sessionDate = new Date(timestamp * 1000)
            // // Get current time
            // var now = new Date()
            // // Compare timestamps
            // if (sessionDate < now) {
            //     sessionTimeOut()
            //     setSessionExpDate(null)
            // }
            // // trigger event listener
            // setSessionExpDate(sessionDate)
            // End Check Session ----------------------------------
        }
    }, [auth])

    // function ---------------------------------------------------------------
    const starting = async () => {
        try {
            // get from selector
            const timestamp = Date.now()
            axios
                .get('/config.json?p=' + timestamp, {
                    // query URL without using browser cache
                    headers: {
                        'Cache-Control': 'no-cache',
                        Pragma: 'no-cache',
                        Expires: '0',
                    },
                })
                .then((data) => {
                    const conf = data.data
                    const cf: IConfig = {
                        ...conf,
                    }
                    dispatch(setConfig(cf))

                    // Set Theme Color used
                    if (!currentTheme) {
                        // Default Settings
                        // const client: string = (
                        //     data.data?.client ?? 'undefined-client'
                        // ).toLowerCase()
                        // let themeUsed: ThemeType
                        // if (client === 'cedea') {
                        //     themeUsed = 'bright-sky-blue-themes'
                        // } else {
                        //     themeUsed = 'dark-teal-themes'
                        // }
                        dispatch(setTheme('bright-sky-blue-themes'))
                    }
                })

            // get build version
            axios
                .get<IBuildVersion>('/build-version.json?p=' + timestamp)
                .then((data) => {
                    const buildVersion = data.data
                    const version = buildVersion.version
                    const lastBuild = buildVersion.lastBuild
                    console.info(
                        'Loglines' +
                            '\ Version: ' +
                            version +
                            '\nLast Build: ' +
                            lastBuild,
                        // '\nComponent: #' + getLoglinesComponentTag(),
                    )
                    const nbv: IBuildVersion = {
                        ...buildVersion,
                    }
                    dispatch(setClientVersion(nbv))
                })
        } catch (e) {
            console.log(e)
        }
    }
}

export function getConfig(): IConfig {
    const state = store.getState()
    return state.config.config
}
