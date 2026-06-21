import { FormikContextType } from 'formik'
import { IDropdownItem, IUseModal } from 'loglines-component'
import { RefObject } from 'react'
import { IChartData } from 'repository/interface/chart.interface'
import { IListData } from 'repository/interface/list.interface'
import { IFormSaveTemplate } from './component/modal/save-template.interface'
import { ChartThemesMenu } from './component/chart-settings-overlay/chart-settings-overlay.interface'

export interface IUseDashboardService {
    // refs
    dashboardChartRef: RefObject<HTMLDivElement>

    // states
    heightDashboardChartClass: string

    formik: FormikContextType<IDashboardInitialValues>

    modalSaveTemplate: IUseModal
    modalCancelConfirmation: IUseModal
    submitTemplate: (payload?: IFormSaveTemplate) => void
    isDisable: boolean
    isAnyData: boolean
}

export type ChartType =
    | 'bar'
    | 'pie'
    | 'line'
    | 'table'
    | 'progress'
    | 'scatter'

export type ChartStyle = IChartStyleOptions[keyof IChartStyleOptions]

export type DashboardType = 'Safety' | 'Cost'

export type SafetyType =
    | 'ptd_score'
    | 'lti_score'
    | 'rwc_score'
    | 'mtc_score'
    | 'fac_score'
    | 'near_miss_score'
    | 'all_safety_index'

export type IChartStyleOptions = {
    bar:
        | 'single_column'
        | 'group_column'
        | 'stacked_column'
        | 'full_stacked_column'
    pie: 'pie' | 'doughnut'
    line: 'line' | 'line_area' | 'line_stacked' | 'line_area_stacked'
    progress:
        | 'single_progress'
        | 'group_progress'
        | 'progress_stacked'
        | 'progress_full_stacked_chart'
}

export type DashboardFilter =
    | 'vesselName'
    | 'vesselType'
    | 'vesselManager'
    | 'superintendent'
    | 'shipyard'
    | 'fleetGroup'
    | 'sisterGroup'

export interface IDashboardInitialValues {
    mode: 'view' | 'editor'
    listSectionsData: IListSectionsData
    chartSectionsData: IChartSectionsData[]
    defaultChartSectionsData: IChartSectionsData[]
    defaultListSectionsData: IListSectionsData
    // chartSectionsValue: SafetyData
    dashboard_type: {
        name: string
        id: number
    }
    year: string
    // fleet_group: string
    // vessel_name: string
    // vessel_type: string
    // vessel_manager: string
    // superintendent: string
    // shipyard: string
    vesselKpiType: VesselKpiType
    filterTypeItems: IDropdownItem[]
    filterValueSelected: {
        [key in DashboardFilter]: string[]
    }
    filterItemSelected: {
        [key in DashboardFilter]: IDropdownItem[]
    }
    maxOpexYear: number
    resetableChartTemplate: boolean
    chartThemesMenu: ChartThemesMenu
    chartColorThemes: Record<string, { light: string[]; dark: string[] }>
    chartColorThemesBgClassNames: Record<string, string[]>
    chartColorThemesBorderClassNames: Record<string, string[]>
    customChartThemes: Record<string, string>[]
}
export interface IChartSettings {
    style: ChartStyle | null
    type: ChartType | null
    theme: string
    seriesType: string
    seriesValue: string[]
    chartValue: string
    yAxisType: string
    yAxisLabel: string
    yAxisLabelSwitch: boolean
    xAxisType: string
    xAxisLabel: string
    xAxisLabelSwitch: boolean
    selectedData: string[]
    selectedDataLabel: string[]
}
export interface IChartValue {
    data: Array<Number>
    chart_style: ChartStyle
}
export interface IChartSectionsData {
    idx: number
    value_type?: string
    chart_settings: IChartSettings
    chart?: IChartData[]
    isLoading?: boolean
}

export interface IListSectionsData {
    idx: number
    list?: IListData
    value_type?: string
    isLoading?: boolean
}

export type SafetyData = Record<string, IChartValue[]>
export type VesselKpiType = Record<string, IDropdownItem[]>

export interface ITemplateSettings {
    style: ChartStyle
    type: ChartType
    theme: string
    seriesType: string
    seriesValue: string[]
    chartValue: string
    yAxisType: string
    yAxisLabel: string
    yAxisLabelSwitch: boolean
    xAxisType: string
    xAxisLabel: string
    xAxisLabelSwitch: boolean
    selectedData: string[]
}
