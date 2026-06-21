import { IDropdownItem } from 'loglines-component'
import {
    ChartStyle,
    ChartType,
    ITemplateSettings,
    IChartStyleOptions,
} from 'pages/dashboard/dashboard.interface'

export type ChartStyleImg = Record<ChartStyle, React.ReactNode>

export interface ITemplateSettingsForm extends ITemplateSettings {
    filterTypeItems: IDropdownItem[]
}

export interface IChartStyleIcon {
    type: ChartType
    icon: string
    disabled?: boolean
}

export type ChartStyleTypeDefault = {
    [key in ChartType]: ChartStyle
}

export type ChartStyleImages = {
    [key in ChartStyle]: string
}

export type ChartStyleMenu = {
    [key in keyof IChartStyleOptions]: IDropdownItem[]
}

export type ChartThemesMenu = {
    [key in keyof IChartStyleOptions]: IDropdownItem[]
}
