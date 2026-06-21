import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { errorAxiosToast, fetch } from 'common/common.service'
import {
    ISeriesUser,
    ISeriesUserParams,
    ISeriesVesselParams,
} from './interface/series.interface'

export const getUserSeries = async (
    params: ISeriesUserParams,
    showErrorToast: boolean = false,
) => {
    try {
        const endpoint = `${yansenEndpoints.vessel.series.user}`
        const response = await fetch<ISeriesUser, ISeriesUserParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch User Series Data',
            })
        }
        return undefined
    }
}

export const getVesselSeries = async (
    params: ISeriesVesselParams,
    showErrorToast: boolean = false,
) => {
    try {
        const endpoint = `${yansenEndpoints.vessel.series.vessel}`
        const response = await fetch<ISeriesUser, ISeriesVesselParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Veesel Series Data',
            })
        }
        return undefined
    }
}
