import { IFetchParams, IResponseData } from 'common/common.interface'
import {
    deleteRequest,
    errorAxiosToast,
    fetch,
    post,
    put,
} from 'common/common.service'
import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import {
    ISubmitDefaultSettings,
    ISubmitSetting,
    ISetting,
} from './interface/setting.interface'
import { Toast } from 'components/toasts/toast/toast.component'
import { TFunction } from 'i18next'

export const getSetting = async (userId: number, showErrorToast?: boolean) => {
    try {
        const endpoint = `${yansenEndpoints.setting}`
        const response = await fetch<IResponseData<ISetting>, IFetchParams>({
            endpoint: endpoint,
            params: { userId },
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed fetch setting',
            })
        }
        return undefined
    }
}

export const updateSetting = async (payload: ISubmitSetting, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.setting}`
        const response = await put<IResponseData<ISetting>, ISubmitSetting>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            header: t('toast.update_setting_success_message'),
            message: t('toast.update_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        errorAxiosToast(error, {
            header: 'Failed Update',
            message: 'Failed to update setting',
        })
        throw error
    }
}

export const deleteSetting = async (code: number, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.setting}`
        const response = await deleteRequest<IResponseData<any>, string>({
            endpoint: endpoint,
            params: {
                dashboardId: code,
            },
        })

        Toast({
            header: t('toast.delete_setting_success_message'),
            message: t('toast.delete_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Delete',
            message: 'Failed Delete Setting',
        })
        return undefined
    }
}

export const submitDefaultSettings = async (
    payload: ISubmitDefaultSettings,
) => {
    try {
        const endpoint = `${yansenEndpoints.setting}/default-user-settings`
        const response = await post<
            IResponseData<ISetting>,
            ISubmitDefaultSettings
        >({
            endpoint: endpoint,
            params: payload,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Submit',
            message: 'Failed to create default setting',
        })
        return undefined
    }
}
