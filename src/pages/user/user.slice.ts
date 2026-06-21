import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { RootState } from 'store'
import { IFetchParams, IResponseData } from 'common/common.interface'
import { IUser } from 'repository/interface/user.interface'
import { tabItemsStatic } from './user.static'
import { IMeta3, ITabItem } from 'loglines-component'
interface IUserSlice {
    data: IUser[]
    meta: IMeta3
    fetchParams: IFetchParams
    exportFetchParams: IFetchParams
    tabItems: ITabItem[]
    tabItemSelected: ITabItem
    isLoading: boolean
}
export const initialState: IUserSlice = {
    data: [],
    tabItemSelected: tabItemsStatic[0],
    tabItems: tabItemsStatic,
    meta: {
        start: 1,
        size: 50,
        page: 1,
        data_count: 50,
        total_data: 50,
        total_page: 1,
        end: 50,
        is_first: true,
        is_last: false,
    },
    fetchParams: {
        recountingData: true,
    },
    exportFetchParams: {},
    isLoading: false,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setIsLoading(state, action: PayloadAction<boolean>) {
            const data = action.payload
            return { ...state, isLoading: data }
        },
        setFetchParam(state, action: PayloadAction<IFetchParams>) {
            const data = action.payload
            return { ...state, fetchParams: data }
        },
        setExportFetchParam(state, action: PayloadAction<IFetchParams>) {
            const data = action.payload
            return { ...state, setExportFetchParam: data }
        },
        setData(state, action: PayloadAction<IResponseData<IUser[]>>) {
            const data = action.payload
            return { ...state, data: data.data, meta: data.meta }
        },
        setTabItems(state, action: PayloadAction<ITabItem[]>) {
            const data = action.payload
            return { ...state, tabItems: data }
        },
        setSelectedTabItem(state, action: PayloadAction<ITabItem>) {
            const data = action.payload
            const fetchParam = state.fetchParams
            return {
                ...state,
                fetchParams: {
                    ...fetchParam,
                    status: data.value === 'all' ? undefined : data.value,
                    recountingData: false,
                },
                tabItemSelected: data,
            }
        },
        setSelectedTabItemHelper(state, action: PayloadAction<string>) {
            const data = action.payload
            return {
                ...state,
                tabItemSelectedHelper: data,
            }
        },
    },
})

// these all the variables used for selector
export const userFetchParamSelector = (state: RootState) =>
    state.user.fetchParams || {}
export const userExportFetchParamSelector = (state: RootState) =>
    state.user.exportFetchParams || {}
export const userDataSelector = (state: RootState) => state.user.data || []
export const userMetaSelector = (state: RootState) => state.user.meta || {}
export const userTabItemsSelector = (state: RootState) => state.user.tabItems
export const userSelectedTabItemSelector = (state: RootState) =>
    state.user.tabItemSelected
export const userIsLoading = (state: RootState) => state.user.isLoading

// all actions
export const {
    setData,
    setSelectedTabItem,
    setTabItems,
    setFetchParam,
    setSelectedTabItemHelper,
    setIsLoading,
} = userSlice.actions

export default userSlice.reducer
