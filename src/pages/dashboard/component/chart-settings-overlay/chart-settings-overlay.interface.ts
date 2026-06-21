import { IDropdownItem } from 'loglines-component'
import {
    ChartStyle,
    ChartType,
    IChartSettings,
    IChartStyleOptions,
} from 'pages/dashboard/dashboard.interface'

export type ChartStyleImg = Record<ChartStyle, React.ReactNode>
export interface IChartSettingsOverlayProps {
    sectionIdx: number
    onChangeSettings: (value: React.ReactNode, name: string) => void
}

export interface IChartSettingsForm extends IChartSettings {
    // filterTypeItems: IDropdownItem[]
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
