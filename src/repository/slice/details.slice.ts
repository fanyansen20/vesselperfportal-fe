import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { fetchVesselTypeDetails } from 'repository/details.repository'
import {
    IVesselTypeDetailsState,
    VesselTypeDetails,
} from 'repository/interface/details.interface'
import { RootState } from 'store'

// Vessel Name Dropdown
const vesselNameDropdownInitialState: IVesselTypeDetailsState = {
    status: 'idle',
}

const VesselTypeDetailsSlice = createSlice({
    name: 'vesselTypeDetails',
    initialState: vesselNameDropdownInitialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Vessel Name Dropdown Data Async Call API
            .addCase(fetchVesselTypeDetails.pending, (state) => {
                state.status = 'loading'
            })
            .addCase(
                fetchVesselTypeDetails.fulfilled,
                (state, action: PayloadAction<VesselTypeDetails>) => {
                    state.status = 'succeeded'
                    state.data = action.payload
                },
            )
            .addCase(
                fetchVesselTypeDetails.rejected,
                (state, action: PayloadAction<unknown>) => {
                    state.status = 'failed'
                    state.error = action.payload
                },
            )
    },
})
export const vesselTypeDetailsSelector = (state: RootState) =>
    state.vesselTypeDetails
export const vesselTypeDetailsReducer = VesselTypeDetailsSlice.reducer
