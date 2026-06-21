import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { errorAxiosToast, fetch } from 'common/common.service'
import {
    IVesselDetails,
    IVesselDetailsParams,
} from './interface/list.interface'
import { IResponseData } from 'common/common.interface'
import {
    IVesselTypeDetailsParams,
    VesselTypeDetails,
} from './interface/details.interface'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { DashboardType } from 'pages/dashboard/dashboard.interface'
import { Toast } from 'components/toasts/toast/toast.component'

export const getVesselDetails = async (
    params: IVesselDetailsParams,
    showErrorToast: boolean = false,
) => {
    try {
        const endpoint = `${yansenEndpoints.vessel.details}`
        const response = await fetch<
            IResponseData<IVesselDetails>,
            IVesselDetailsParams
        >({
            endpoint: endpoint,
            params: params,
        })

        return response
    } catch (error: unknown) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Fetch',
                message: 'Failed Fetch Vessel Data',
            })
        }
        return undefined
    }
}

export const fetchVesselTypeDetails = createAsyncThunk<
    VesselTypeDetails,
    IVesselTypeDetailsParams
>('dropdown/fetchVesselName', async (params, thunkApi) => {
    try {
        const { vesselType, ...otherParams } = params
        const response = await fetch<
            IResponseData<VesselTypeDetails>,
            IVesselTypeDetailsParams
        >({
            endpoint: `${yansenEndpoints.vessel.vesselTypeDetails[vesselType as DashboardType]}`,
            params: otherParams,
        })

        if (!response.isSuccess) {
            Toast({
                header: `${params.vesselType} Details Data`,
                message:
                    response?.message ||
                    `Failed to Fetch ${params.vesselType} Details Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: `${params.vesselType} Details data`,
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: `${params.vesselType} Details data`,
                message: `Unknown error occurred while fetching ${params.vesselType} Details Data.`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})
