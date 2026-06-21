import { IFetchParams, IResponseData } from 'common/common.interface'
import {
    deleteRequest,
    errorAxiosToast,
    fetch,
    put,
} from 'common/common.service'
import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import {
    IUpdateUser,
    IUser,
    IUserCount,
    IUserDetail,
} from './interface/user.interface'
import { Toast } from 'components/toasts/toast/toast.component'
import { TFunction } from 'i18next'

export const getUser = async (
    params: IFetchParams,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${yansenEndpoints.user.manageUser}`
        const response = await fetch<IResponseData<IUser[]>, IFetchParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch User',
            })
        }
        return undefined
    }
}

export const getCountUser = async (
    params: IFetchParams,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${yansenEndpoints.user.manageUser}/count`
        const response = await fetch<IResponseData<IUserCount[]>, IFetchParams>(
            {
                endpoint: endpoint,
                params: params,
            },
        )
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Count User',
            })
        }
        return undefined
    }
}

export const updateStatus = async (payload: IUpdateUser, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.user.manageUser}`
        const response = await put<IResponseData<IUser>, IUpdateUser>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            message: t('toast.update_user_success_message'),
            header: t('toast.update_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Update',
            message: 'Failed to Update User',
        })
        return undefined
    }
}

export const deleteUser = async (code: number, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.user.manageUser}/${code}`
        const response = await deleteRequest<IResponseData<any>, string>({
            endpoint: endpoint,
        })

        Toast({
            message: t('toast.reject_user_success_message'),
            header: t('toast.reject_user_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Rejection Failed',
            message: 'Failed to Reject User',
        })
        return undefined
    }
}

export const getUserSelfDetail = async (showErrorToast?: boolean) => {
    try {
        const response = await fetch<IResponseData<IUserDetail>, IFetchParams>({
            endpoint: `${yansenEndpoints.user.manageUser}/me`,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch User Data',
            })
        }
        return undefined
    }
}
