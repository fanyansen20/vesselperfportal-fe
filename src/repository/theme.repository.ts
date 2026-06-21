import { IFetchParams, IResponseData } from 'common/common.interface'
import {
    deleteRequest,
    errorAxiosToast,
    fetch,
    post,
    put,
} from 'common/common.service'
import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { IUpdateTheme, ITheme } from './interface/theme.interface'
import { Toast } from 'components/toasts/toast/toast.component'
import { TFunction } from 'i18next'

export const getTheme = async (showErrorToast?: boolean) => {
    try {
        const endpoint = `${yansenEndpoints.theme}`
        const response = await fetch<IResponseData<ITheme[]>, IFetchParams>({
            endpoint: endpoint,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Theme',
            })
        }
        return undefined
    }
}

export const updateTheme = async (payload: IUpdateTheme, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.theme}`
        const response = await put<IResponseData<ITheme>, IUpdateTheme>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            message: t('toast.update_theme_success_message'),
            header: t('toast.update_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        // errorAxiosToast(error, {
        //     header: 'Failed Update',
        //     message: 'Failed to Update Theme',
        // })
        throw error
    }
}

export const createTheme = async (payload: IUpdateTheme, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.theme}`
        const response = await post<IResponseData<ITheme>, IUpdateTheme>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            message: t('toast.create_theme_success_message'),
            header: t('toast.create_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        // errorAxiosToast(error, {
        //     header: 'Creation Failed',
        //     message: 'Failed to Create Theme',
        // })
        throw error
    }
}

export const deleteTheme = async (chartThemeId: number, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.theme}/delete/${chartThemeId}`
        const response = await deleteRequest<IResponseData<any>, string>({
            endpoint: endpoint,
        })

        Toast({
            message: t('toast.delete_theme_success_message'),
            header: t('toast.delete_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Delete Failed',
            message: 'Failed to Delete Theme',
        })
        return undefined
    }
}

export const getDetailTheme = async (
    chartThemeId: number,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${yansenEndpoints.theme}/${chartThemeId}`
        const response = await fetch<IResponseData<ITheme>, IFetchParams>({
            endpoint: endpoint,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Theme',
            })
        }
        return undefined
    }
}

export const updateThemeDefault = async (
    chartThemeName: string,
    t: TFunction,
) => {
    try {
        const endpoint = `${yansenEndpoints.theme}/default/${chartThemeName}`
        const response = await put<IResponseData<ITheme>, IUpdateTheme>({
            endpoint: endpoint,
        })

        // Toast({
        //     message: t('toast.update_theme_default_success_message'),
        //     header: t('toast.update_success'),
        //     type: 'success-2',
        // })
        return response
    } catch (error: unknown) {
        // console.error(error)
        // errorAxiosToast(error, {
        //     header: 'Failed Update',
        //     message: 'Failed to Update Theme',
        // })
        return undefined
    }
}
