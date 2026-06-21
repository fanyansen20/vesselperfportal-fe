import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { IList, IListParams } from './interface/list.interface'
import { errorAxiosToast, fetch } from 'common/common.service'
import { IFetchParams } from 'common/common.interface'

export const getList = async (
    params: IListParams,
    showErrorToast: boolean = false,
) => {
    try {
        const endpoint = `${yansenEndpoints.vessel.list}`
        const response = await fetch<IList, IListParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch List Data',
            })
        }
        return undefined
    }
}
