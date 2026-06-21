import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {
    fetchFleetGroupDropdown,
    fetchShipyardDropdown,
    fetchSisterVesselDropdown,
    fetchSuperintendentDropdown,
    fetchVesselManagerDropdown,
    fetchVesselNameDropdown,
    fetchVesselTypeDropdown,
} from 'repository/dropdown.repository'
import {
    IFleetGroupDropdownResponseData,
    IFleetGroupDropdownState,
    IShipyardDropdownResponseData,
    IShipyardDropdownState,
    ISisterVesselDropdownResponseData,
    ISisterVesselDropdownState,
    ISuperintendentDropdownResponseData,
    ISuperintendentDropdownState,
    IVesselManagerDropdownResponseData,
    IVesselManagerDropdownState,
    IVesselNameDropdownResponseData,
    IVesselNameDropdownState,
    IVesselTypeDropdownResponseData,
    IVesselTypeDropdownState,
} from 'repository/interface/dropdown.interface'
import { RootState } from 'store'

// Vessel Name Dropdown
const vesselNameDropdownInitialState: IVesselNameDropdownState = {
    status: 'idle',
    searchValue: '',
}

const vesselNameDropdownSlice = createSlice({
    name: 'vesselNameDropdown',
    initialState: vesselNameDropdownInitialState,
    reducers: {
        resetVesselNameSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Vessel Name Dropdown Data Async Call API
            .addCase(fetchVesselNameDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchVesselNameDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<IVesselNameDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchVesselNameDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})
export const vesselNameDropdownSelector = (state: RootState) =>
    state.vesselNameList
export const { resetVesselNameSearchValue } = vesselNameDropdownSlice.actions
export const vesselNameDropdownReducer = vesselNameDropdownSlice.reducer

// Vessel Type Dropdown
const vesselTypeDropdownInitialState: IVesselTypeDropdownState = {
    status: 'idle',
    searchValue: '',
}
const vesselTypeDropdownSlice = createSlice({
    name: 'vesselTypeDropdown',
    initialState: vesselTypeDropdownInitialState,
    reducers: {
        resetVesselTypeSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Vessel Type Dropdown Data Async Call API
            .addCase(fetchVesselTypeDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchVesselTypeDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<IVesselTypeDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchVesselTypeDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})

export const vesselTypeDropdownSelector = (state: RootState) =>
    state.vesselTypeList
export const { resetVesselTypeSearchValue } = vesselTypeDropdownSlice.actions
export const vesselTypeDropdownReducer = vesselTypeDropdownSlice.reducer

// Vessel Manager Dropdown
const vesselManagerDropdownInitialState: IVesselManagerDropdownState = {
    status: 'idle',
    searchValue: '',
}
const vesselManagerDropdownSlice = createSlice({
    name: 'vesselManagerDropdown',
    initialState: vesselManagerDropdownInitialState,
    reducers: {
        resetVesselManagerSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Vessel Manager Dropdown Data Async Call API
            .addCase(fetchVesselManagerDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchVesselManagerDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<IVesselManagerDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchVesselManagerDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})

export const vesselManagerDropdownSelector = (state: RootState) =>
    state.vesselManagerList
export const { resetVesselManagerSearchValue } = vesselManagerDropdownSlice.actions
export const vesselManagerDropdownReducer = vesselManagerDropdownSlice.reducer

// Superintendent Dropdown
const superintendentDropdownInitialState: ISuperintendentDropdownState = {
    status: 'idle',
    searchValue: '',
}
const superintendentDropdownSlice = createSlice({
    name: 'superintendentDropdown',
    initialState: superintendentDropdownInitialState,
    reducers: {
        resetSuperintendentSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Superintendent Dropdown Data Async Call API
            .addCase(fetchSuperintendentDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchSuperintendentDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<
                        ISuperintendentDropdownResponseData[]
                    >,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchSuperintendentDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})

export const superintendentDropdownSelector = (state: RootState) =>
    state.superintendentList
export const { resetSuperintendentSearchValue } = superintendentDropdownSlice.actions
export const superintendentDropdownReducer = superintendentDropdownSlice.reducer

// Shipyard Dropdown
const shipyardDropdownInitialState: IShipyardDropdownState = {
    status: 'idle',
    searchValue: '',
}
const shipyardDropdownSlice = createSlice({
    name: 'shipyardDropdown',
    initialState: shipyardDropdownInitialState,
    reducers: {
        resetShipyardSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Shipyard Dropdown Data Async Call API
            .addCase(fetchShipyardDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchShipyardDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<IShipyardDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchShipyardDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})

export const shipyardDropdownSelector = (state: RootState) => state.shipyardList
export const { resetShipyardSearchValue } = shipyardDropdownSlice.actions
export const shipyardDropdownReducer = shipyardDropdownSlice.reducer

// Fleet Group Dropdown
const fleetGroupDropdownInitialState: IFleetGroupDropdownState = {
    status: 'idle',
    searchValue: '',
}
const fleetGroupDropdownSlice = createSlice({
    name: 'fleetGroupDropdown',
    initialState: fleetGroupDropdownInitialState,
    reducers: {
        resetFleetGroupSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Fleet Group Dropdown Data Async Call API
            .addCase(fetchFleetGroupDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchFleetGroupDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<IFleetGroupDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchFleetGroupDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})

export const fleetGroupDropdownSelector = (state: RootState) =>
    state.fleetGroupList
export const { resetFleetGroupSearchValue } = fleetGroupDropdownSlice.actions
export const fleetGroupDropdownReducer = fleetGroupDropdownSlice.reducer

// Vessel Sister Dropdown
const vesselSisterDropdownInitialState: ISisterVesselDropdownState = {
    status: 'idle',
    searchValue: '',
}
const vesselSisterDropdownSlice = createSlice({
    name: 'vesselSisterDropdown',
    initialState: vesselSisterDropdownInitialState,
    reducers: {
        resetVesselSisterSearchValue: (state) => ({
            ...state,
            searchValue: '',
        }),
    },
    extraReducers: (builder) => {
        builder
            // Vessel Sister Dropdown Data Async Call API
            .addCase(fetchSisterVesselDropdown.pending, (state, action) => {
                state.searchValue = action.meta.arg.SearchString || ""
                state.status = 'loading'
            })
            .addCase(
                fetchSisterVesselDropdown.fulfilled,
                (
                    state,
                    action: PayloadAction<ISisterVesselDropdownResponseData[]>,
                ) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchSisterVesselDropdown.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})  

export const vesselSisterDropdownSelector = (state: RootState) =>
    state.sisterVesselList
export const { resetVesselSisterSearchValue } = vesselSisterDropdownSlice.actions
export const vesselSisterDropdownReducer = vesselSisterDropdownSlice.reducer