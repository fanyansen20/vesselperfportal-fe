import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { RootState } from 'store'
import { IBuildVersion, IConfig } from './config.interface'
import { ThemeType } from 'common/common.interface'
// import { IRoute } from 'common/common.interface'

export interface IConfigReducer {
    config: IConfig
    buildVersion: IBuildVersion
    currentThemes: ThemeType
    notification: boolean
    autoscroll: boolean
    chartLabels: boolean
    settingId: number
}

const initialState: IConfigReducer = {
    config: {
        apiUrl: '',
        apiUrlSecondary: '',
    },
    buildVersion: {
        lastBuild: '',
        version: '',
    },
    currentThemes: undefined,
    notification: true,
    autoscroll: false,
    chartLabels: false,
    settingId: 0,
}

const configSlice = createSlice({
    name: 'config',
    initialState,
    reducers: {
        setConfig: (state, action: PayloadAction<IConfig>) => {
            state.config = action.payload
        },
        setClientVersion: (state, action: PayloadAction<IBuildVersion>) => {
            state.buildVersion = action.payload
        },
        setTheme: (state, action: PayloadAction<ThemeType>) => {
            state.currentThemes = action.payload
        },
        setNotification: (state, action: PayloadAction<boolean>) => {
            state.notification = action.payload
        },
        setAutoScroll: (state, action: PayloadAction<boolean>) => {
            state.autoscroll = action.payload
        },
        setChartLabels: (state, action: PayloadAction<boolean>) => {
            state.chartLabels = action.payload
        },
        setSettingId: (state, action: PayloadAction<number>) => {
            state.settingId = action.payload
        },
    },
})

export const {
    setConfig,
    setClientVersion,
    setTheme,
    setNotification,
    setAutoScroll,
    setChartLabels,
    setSettingId,
} = configSlice.actions

export const configSelector = (state: RootState) =>
    state.config.config ?? undefined
export const clientVersionSelector = (state: RootState) =>
    state.config.buildVersion
export const currentThemeSelector = (state: RootState) =>
    state.config.currentThemes
export const notificationSelector = (state: RootState) =>
    state.config.notification
export const autoscrollSelector = (state: RootState) => state.config.autoscroll
export const chartLabelsSelector = (state: RootState) =>
    state.config.chartLabels
export const settingIdSelector = (state: RootState) => state.config.settingId
export default configSlice.reducer
