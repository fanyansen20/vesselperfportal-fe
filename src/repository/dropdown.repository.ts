import { IFetchParams, IResponseData } from 'common/common.interface'
import { fetch } from 'common/common.service'
import { IUser } from './interface/user.interface'
import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { createAsyncThunk } from '@reduxjs/toolkit'
import {
    IFleetGroupDropdownParams,
    IFleetGroupDropdownResponseData,
    IShipyardDropdownParams,
    IShipyardDropdownResponseData,
    ISisterVesselDropdownParams,
    ISisterVesselDropdownResponseData,
    ISuperintendentDropdownParams,
    ISuperintendentDropdownResponseData,
    IVesselManagerDropdownParams,
    IVesselManagerDropdownResponseData,
    IVesselNameDropdownParams,
    IVesselNameDropdownResponseData,
    IVesselTypeDropdownParams,
    IVesselTypeDropdownResponseData,
} from './interface/dropdown.interface'
import { Toast } from 'components/toasts/toast/toast.component'

export const fetchUsers = async () => {
    try {
        const response = await fetch<IResponseData<IUser[]>, IFetchParams>({
            endpoint: `users`,
        })
        return response
    } catch (error: unknown) {
        console.error(error as Error)
        return undefined
    }
}

export const fetchVesselNameDropdown = createAsyncThunk<
    IVesselNameDropdownResponseData[],
    IVesselNameDropdownParams
>('dropdown/fetchVesselName', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<IVesselNameDropdownResponseData[]>,
            IVesselNameDropdownParams
        >({
            endpoint: `${yansenEndpoints.vessel.vesselNameDropdown}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Vessel Name Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Vessel Name Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Vessel Name Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Vessel Name Dropdown data',
                message: `Unknown error occurred while fetching Vessel Name Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchVesselTypeDropdown = createAsyncThunk<
    IVesselTypeDropdownResponseData[],
    IVesselTypeDropdownParams
>('dropdown/fetchVesselType', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<IVesselTypeDropdownResponseData[]>,
            IVesselTypeDropdownParams
        >({
            endpoint: `${yansenEndpoints.vessel.vesselTypeDropdown}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Vessel Type Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Vessel Type Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Vessel Type Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Vessel Type Dropdown data',
                message: `Unknown error occurred while fetching Vessel Type Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchVesselManagerDropdown = createAsyncThunk<
    IVesselManagerDropdownResponseData[],
    IVesselManagerDropdownParams
>('dropdown/fetchVesselManager', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<IVesselManagerDropdownResponseData[]>,
            IVesselManagerDropdownParams
        >({
            endpoint: `${yansenEndpoints.user.managerDropdown}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Vessel Manager Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Vessel Manager Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Vessel Manager Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Vessel Manager Dropdown data',
                message: `Unknown error occurred while fetching Vessel Manager Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchSuperintendentDropdown = createAsyncThunk<
    ISuperintendentDropdownResponseData[],
    ISuperintendentDropdownParams
>('dropdown/fetchSuperintendent', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<ISuperintendentDropdownResponseData[]>,
            ISuperintendentDropdownParams
        >({
            endpoint: `${yansenEndpoints.user.superintendentDropdown}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Superintendent Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Superintendent Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Superintendent Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Superintendent Dropdown data',
                message: `Unknown error occurred while fetching Superintendent Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchShipyardDropdown = createAsyncThunk<
    IShipyardDropdownResponseData[],
    IShipyardDropdownParams
>('dropdown/fetchShipyard', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<IShipyardDropdownResponseData[]>,
            IShipyardDropdownParams
        >({
            endpoint: `${yansenEndpoints.vessel.shipyardDropdown}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Shipyard Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Shipyard Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Shipyard Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Shipyard Dropdown data',
                message: `Unknown error occurred while fetching Shipyard Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchFleetGroupDropdown = createAsyncThunk<
    IFleetGroupDropdownResponseData[],
    IFleetGroupDropdownParams
>('dropdown/fetchFleetGroup', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<IFleetGroupDropdownResponseData[]>,
            IFleetGroupDropdownParams
        >({
            endpoint: `${yansenEndpoints.vessel.fleetGroup}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Fleet Group Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Fleet Group Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Fleet Group Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Fleet Group Dropdown data',
                message: `Unknown error occurred while fetching Fleet Group Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})

export const fetchSisterVesselDropdown = createAsyncThunk<
    ISisterVesselDropdownResponseData[],
    ISisterVesselDropdownParams
>('dropdown/fetchVesselSister', async (params, thunkApi) => {
    try {
        const response = await fetch<
            IResponseData<ISisterVesselDropdownResponseData[]>,
            ISisterVesselDropdownParams
        >({
            endpoint: `${yansenEndpoints.vessel.sisterGroup}`,
            params,
        })

        if (!response.isSuccess) {
            Toast({
                header: 'Sister Group Dropdown Data',
                message:
                    response?.message ||
                    `Failed to Fetch Sister Group Dropdown Data.`,
                type: 'error-2',
            })
        }
        return response.data
    } catch (error: unknown) {
        console.error(error as Error)
        if (error instanceof Error) {
            Toast({
                header: 'Sister Group Dropdown data',
                message: `${error.message}`,
                type: 'error-2',
            })
        } else {
            Toast({
                header: 'Sister Group Dropdown data',
                message: `Unknown error occurred while fetching Sister Group Dropdown Data."`,
                type: 'error-2',
            })
        }
        return thunkApi.rejectWithValue(error)
    }
})
