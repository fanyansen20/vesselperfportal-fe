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
    IDuplicateTemplate,
    ISubmitDefaultTemplates,
    ISubmitDefaultTheme,
    ISubmitTemplate,
    ITemplate,
} from './interface/template.interface'
import { Toast } from 'components/toasts/toast/toast.component'
import { TFunction } from 'i18next'
import { ITheme } from './interface/theme.interface'

export const getTemplate = async (userId: number, showErrorToast?: boolean) => {
    try {
        const endpoint = `${yansenEndpoints.template}`
        const response = await fetch<IResponseData<ITemplate[]>, IFetchParams>({
            endpoint: endpoint,
            params: { userId },
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed fetch template',
            })
        }
        return undefined
    }
}

export const getTemplateChart = async (
    dashboardId: number,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${yansenEndpoints.template}/chart`
        const response = await fetch<IResponseData<ITemplate>, IFetchParams>({
            endpoint: endpoint,
            params: { dashboardId },
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed fetch template chart',
            })
        }
        return undefined
    }
}

export const updateTemplate = async (
    payload: ISubmitTemplate,
    t: TFunction,
) => {
    try {
        const endpoint = `${yansenEndpoints.template}`
        const response = await put<IResponseData<ITemplate>, ISubmitTemplate>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            header: t('toast.update_template_success_message'),
            message: t('toast.update_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        // errorAxiosToast(error, {
        //     header: 'Failed Update',
        //     message: 'Failed to update template',
        // })
        throw error
    }
}

export const saveTemplate = async (payload: ISubmitTemplate, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.template}`
        const response = await post<IResponseData<ITemplate>, ISubmitTemplate>({
            endpoint: endpoint,
            payload,
        })

        Toast({
            header: t('toast.submit_template_success_message'),
            message: t('toast.submit_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        // errorAxiosToast(error, {
        //     header: 'Failed Submit',
        //     message: 'Failed to create template',
        // })
        throw error
    }
}

export const deleteTemplate = async (code: number, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.template}`
        const response = await deleteRequest<IResponseData<any>, string>({
            endpoint: endpoint,
            params: {
                dashboardId: code,
            },
        })

        Toast({
            header: t('toast.delete_template_success_message'),
            message: t('toast.delete_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Delete',
            message: 'Failed Delete Template',
        })
        return undefined
    }
}

export const submitDefaultTemplates = async (
    payload: ISubmitDefaultTemplates,
) => {
    try {
        const endpoint = `${yansenEndpoints.template}/default-templates`
        const response = await post<
            IResponseData<ITemplate>,
            ISubmitDefaultTemplates
        >({
            endpoint: endpoint,
            params: payload,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Submit',
            message: 'Failed to create default template',
        })
        return undefined
    }
}

export const duplicateTemplate = async (
    payload: IDuplicateTemplate,
    t: TFunction,
) => {
    try {
        const endpoint = `${yansenEndpoints.template}/duplicate`
        const response = await post<
            IResponseData<ITemplate>,
            IDuplicateTemplate
        >({
            endpoint: endpoint,
            params: payload,
        })
        Toast({
            header: t('toast.duplicate_template_success_message'),
            message: t('toast.duplicate_success'),
            type: 'success-2',
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Duplicate Template',
            message: 'Failed to duplicate template',
        })
        return undefined
    }
}

export const updateUserThemeDefault = async (chartId: number, t: TFunction) => {
    try {
        const endpoint = `${yansenEndpoints.template}/default-theme?chartId=${chartId}`
        const response = await put<IResponseData<ITheme>, ISubmitDefaultTheme>({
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
