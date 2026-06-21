import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import {
    ILogin,
    ICallbackParams,
    ILogout,
    ICallback,
    IFormRequestToken,
    IRequestToken,
} from './interface/auth.interface'
import { errorAxiosToast, fetch, post } from 'common/common.service'
import { IFetchParams, IResponseData } from 'common/common.interface'
import { Toast } from 'components/toasts/toast/toast.component'

export const login = async (
    params?: IFetchParams,
    showErrorToast: boolean = true,
) => {
    try {
        const endpoint = `${yansenEndpoints.auth.login}`
        const response = await fetch<ILogin, IFetchParams>({
            endpoint,
            params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Login Error',
                message: 'Something went wrong during login.',
            })
        }
        return undefined
    }
}

export const callback = async (
    params: ICallbackParams,
    showErrorToast: boolean = true,
) => {
    try {
        const endpoint = `${yansenEndpoints.auth.callback}`
        const response = await fetch<ICallback, ICallbackParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Login Error',
                message: 'Something went wrong during login.',
            })
        }
        return undefined
    }
}

export const logout = async (
    params?: IFetchParams,
    showErrorToast: boolean = true,
) => {
    try {
        const endpoint = `${yansenEndpoints.auth.logout}`
        const response = await fetch<ILogout, IFetchParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Login Error',
                message: 'Something went wrong during logout.',
            })
        }
        return undefined
    }
}

export const getRefreshToken = async (
    params?: IFetchParams,
    showErrorToast: boolean = true,
) => {
    try {
        const endpoint = `${yansenEndpoints.auth.refreshToken}`
        const response = await fetch<ILogin, IFetchParams>({
            endpoint,
            params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Server Error',
                message: 'Something went wrong.',
            })
        }
        return undefined
    }
}

export const submitRefreshToken = async (payload: IFormRequestToken) => {
    try {
        const endpoint = `${yansenEndpoints.auth.refreshToken}`
        await post<IResponseData<IRequestToken>, IRequestToken>({
            endpoint: endpoint,
            payload,
        })

        return true
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Submit',
            message: 'Failed Submit Refresh Token',
        })
        return undefined
    }
}
