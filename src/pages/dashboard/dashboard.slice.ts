import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { RootState } from 'store'

interface IDashboardType {
    id: number
    name: string
    mode: string
}

interface IDashboardSlice {
    dashboardType: IDashboardType
    isLoading?: boolean
}

export const initialState: IDashboardSlice = {
    dashboardType: {
        id: 1,
        name: '',
        mode: '',
    },
    isLoading: false,
}

const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        setIsLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload
        },
        setDashboardType(state, action: PayloadAction<IDashboardType>) {
            state.dashboardType = action.payload
        },
    },
})

// selectors
export const selectDashboardType = (state: RootState) =>
    state.dashboard.dashboardType

// actions
export const { setDashboardType, setIsLoading } = dashboardSlice.actions

export default dashboardSlice.reducer
