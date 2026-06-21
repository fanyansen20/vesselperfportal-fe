import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { IChart, IChartParams } from './interface/chart.interface'
import { errorAxiosToast, fetch } from 'common/common.service'

export const getChart = async (
    params: IChartParams,
    showErrorToast: boolean = false,
) => {
    try {
        const endpoint = `${yansenEndpoints.vessel.chart}`
        const response = await fetch<IChart, IChartParams>({
            endpoint: endpoint,
            params: params,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Chart Data',
            })
        }
        return undefined
    }
}
