export interface IChartSaveTemplate {
    id: number
    dashboardId?: number | null
    kpiType?: string | null
    specificKpiTypeValue?: string | null
    chartValue?: string | null
    chartType?: string | null
    chartStyle?: string | null
    seriesType?: string | null
    series?: string[] | null
    xAxisLabel?: string | null
    xAxisType?: string | null
    xAxisToggle?: boolean | null
    yAxisLabel?: string | null
    yAxisType?: string | null
    yAxisToggle?: boolean | null
    theme?: string | null
    themeEntityId: number | null
    themeDetails: {
        id?: number
        isGlobalDefault?: boolean
        themeName?: string
        tag?: string
        color1?: string
        color2?: string
        color3?: string
        color4?: string
        color5?: string
    }
    position?: number | null
    selectedData?: string[] | null
    selectedDataLabel?: string[] | null
}

export interface ITemplate {
    id: number | string
    userId?: number
    dashboardName?: string
    isActive?: boolean
    charts?: IChartSaveTemplate[]
    tag?: 'Default' | 'Custom'
}

export interface ISubmitTemplate {
    id: number
    userId?: number
    dashboardName?: string
    isActive?: boolean
    charts?: IChartSaveTemplate[]
}

export interface ISubmitDefaultTemplates {
    userId: number
}
export interface ISubmitDefaultTheme {
    chartId: number
}

export interface IDuplicateTemplate {
    dashboardId: number
}
