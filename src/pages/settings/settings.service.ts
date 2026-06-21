import { useFormik } from 'formik'
import { ISettings } from './settings.interface'
import { initialValues, visualPreferenceMap } from './settings.static'
import { useSelector } from 'react-redux'
import {
    currentThemeSelector,
    setTheme,
    setNotification,
    notificationSelector,
    settingIdSelector,
    setAutoScroll,
    autoscrollSelector,
    setChartLabels,
    chartLabelsSelector,
} from 'config/config.slice'
import { useAppDispatch } from 'store'
import i18n from 'config/config-i18n.service'
import { useTranslation } from 'react-i18next'
import {
    submitDefaultSettings,
    updateSetting,
} from 'repository/setting.repository'
import { IAuth } from 'repository/interface/auth.interface'
import { authAccessSelector } from 'pages/login/login.slice'
import { useEffect, useRef } from 'react'

const useSettings = () => {
    const dispatch = useAppDispatch()
    const currentThemes = useSelector(currentThemeSelector)
    const notification = useSelector(notificationSelector)
    const autoscroll = useSelector(autoscrollSelector)
    const chartLabels = useSelector(chartLabelsSelector)
    const settingId = useSelector(settingIdSelector)
    const auth: IAuth = useSelector(authAccessSelector)
    const userId = auth?.data?.userId
    const { t } = useTranslation()
    const formik = useFormik<ISettings>({
        initialValues: {
            ...initialValues,
            visualPreference:
                (currentThemes as ISettings['visualPreference']) ||
                initialValues.visualPreference,
            notification:
                notification === null || undefined
                    ? initialValues.notification
                    : notification,
        },
        onSubmit: () => {},
    })
    const { setFieldValue } = formik
    const isMounted = useRef(false)

    useEffect(() => {
        if (!isMounted.current) {
            setFieldValue('notification', notification)
            isMounted.current = true
        }
    }, [notification, setFieldValue])

    const handleVisualPreference = async (value: boolean) => {
        if (!isMounted.current) return

        setFieldValue('visualPreference', value ? 'light' : 'dark')
        dispatch(setTheme(value ? 'light' : 'dark'))
        const type = value ? 'light' : 'dark'
        if (settingId === 0 || !settingId) {
            await submitDefaultSettings({ userId: userId! })
        } else {
            await updateSetting(
                {
                    id: settingId,
                    userId: userId!,
                    displayMode: visualPreferenceMap[type],
                },
                t,
            )
        }
    }

    const handleNotification = async (value: boolean) => {
        if (!isMounted.current) return

        setFieldValue('notification', value)
        dispatch(setNotification(value))
        if (settingId === 0 || !settingId) {
            await submitDefaultSettings({ userId: userId! })
        } else {
            await updateSetting(
                {
                    id: settingId,
                    userId: userId!,
                    isNotificationActive: value,
                },
                t,
            )
        }
    }

    const handleAutoscroll = async (value: boolean) => {
        if (!isMounted.current) return

        setFieldValue('autoscroll', value)
        dispatch(setAutoScroll(value))
        if (settingId === 0 || !settingId) {
            await submitDefaultSettings({ userId: userId! })
        } else {
            await updateSetting(
                {
                    id: settingId,
                    userId: userId!,
                    isAutoScrollActive: value,
                },
                t,
            )
        }
    }

    const handleChartLabels = async (value: boolean) => {
        if (!isMounted.current) return

        setFieldValue('chartLabels', value)
        dispatch(setChartLabels(value))
        if (settingId === 0 || !settingId) {
            await submitDefaultSettings({ userId: userId! })
        } else {
            await updateSetting(
                {
                    id: settingId,
                    userId: userId!,
                    isChartLabelActive: value,
                },
                t,
            )
        }
    }

    const handleChangeLanguage = async (value: string) => {
        if (!isMounted.current) return

        i18n.changeLanguage(value)
        if (settingId === 0 || !settingId) {
            await submitDefaultSettings({ userId: userId! })
        } else {
            await updateSetting(
                {
                    id: settingId,
                    userId: userId!,
                    language: value,
                },
                t,
            )
        }
    }

    return {
        formik,
        handleVisualPreference,
        handleNotification,
        handleChangeLanguage,
        t,
        notification,
        handleAutoscroll,
        autoscroll,
        handleChartLabels,
        chartLabels,
    }
}

export default useSettings
