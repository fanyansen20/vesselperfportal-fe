import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import {
    deleteRequest,
    errorAxiosToast,
    fetch,
    post,
} from 'common/common.service'
import { IFetchParams, IResponseData } from 'common/common.interface'
import {
    IGlobalFilter,
    IGlobalFilterParams,
    ISubmitGlobalFilter,
} from './interface/filter.interface'

export const getGlobalFilter = async (
    params?: IGlobalFilterParams,
    showErrorToast: boolean = true,
) => {
    try {
        const endpoint = `${yansenEndpoints.filter}`
        const response = await fetch<IGlobalFilter, IGlobalFilterParams>({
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

export const submitGlobalFilter = async (payload: ISubmitGlobalFilter[]) => {
    try {
        const endpoint = `${yansenEndpoints.filter}`
        await post<IResponseData<ISubmitGlobalFilter>, ISubmitGlobalFilter>({
            endpoint: endpoint,
            payload,
        })

        return true
    } catch (error: unknown) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Submit',
            message: 'Failed Submit Update Filter',
        })
        throw error
    }
}

export const deleteGlobalFilter = async (code: number) => {
    try {
        await deleteRequest<IResponseData<any>, string>({
            endpoint: `${yansenEndpoints.filter}/delete/${code}`,
        })

        return true
    } catch (error: any) {
        console.error(error)
        errorAxiosToast(error, {
            header: 'Failed Delete',
            message: 'Failed Delete Filter',
        })
        throw error
    }
}
