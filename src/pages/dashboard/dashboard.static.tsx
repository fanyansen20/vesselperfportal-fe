import {
    kpiCostType,
    kpiOverallType,
    kpiQualityType,
    kpiReliabilityType,
    kpiSafetyType,
} from 'common/dropdown/dropdown.static'
import {
    IChartSectionsData,
    IListSectionsData,
    IDashboardInitialValues,
    ChartStyle,
    ChartType,
} from './dashboard.interface'
import { TFunction } from 'i18next'

const currentYear = new Date().getFullYear()

export const chartSettingInitial = {
    theme: '',
    seriesType: '',
    seriesValue: [],
    chartValue: 'amountOfVessel',
    yAxisType: 'amountOfVessel',
    yAxisLabel: 'Amount of Vessel',
    yAxisLabelSwitch: true,
    xAxisType: 'scoreRange',
    xAxisLabel: 'Score Range',
    xAxisLabelSwitch: true,
    selectedData: [],
    selectedDataLabel: [],
}

export const chartSettingOverall = {
    theme: '',
    seriesType: '',
    seriesValue: [],
    chartValue: 'averageScore',
    yAxisType: 'averageScore',
    yAxisLabel: 'Average Score',
    yAxisLabelSwitch: true,
    xAxisType: 'vesselKpis',
    xAxisLabel: 'Vessel KPIs',
    xAxisLabelSwitch: true,
    selectedData: [],
    selectedDataLabel: [],
}

export const chartSettingProgressInitial = {
    theme: '',
    seriesType: '',
    seriesValue: [],
    chartValue: 'amountOfVessel',
    xAxisType: 'amountOfVessel',
    xAxisLabel: 'Amount of Vessel',
    xAxisLabelSwitch: true,
    yAxisType: 'scoreRange',
    yAxisLabel: 'Score Range',
    yAxisLabelSwitch: true,
    selectedData: [],
    selectedDataLabel: [],
}

export const createChart: IChartSectionsData[] = [
    {
        idx: 0,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 1,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 2,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 3,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 4,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 5,
        value_type: undefined,
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartSafety: IChartSectionsData[] = [
    {
        idx: 0,
        value_type: 'NormPtd',
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 1,
        value_type: 'NormLti',
        chart_settings: {
            style: 'doughnut',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 2,
        value_type: 'NormRwc',
        chart_settings: {
            style: 'pie',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 3,
        value_type: 'NormMtc',
        chart_settings: {
            style: 'line_area',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 4,
        value_type: 'NormFac',
        chart_settings: {
            style: 'single_progress',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 5,
        value_type: 'NormNearMisses',
        chart_settings: {
            style: 'line',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartCost: IChartSectionsData[] = [
    {
        idx: 6,
        value_type: 'NormCagr',
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 7,
        value_type: 'NormChange',
        chart_settings: {
            style: 'doughnut',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 8,
        value_type: 'NormAverageOpex',
        chart_settings: {
            style: 'pie',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 9,
        value_type: `NormActualOpex${currentYear}`,
        chart_settings: {
            style: 'line_area',
            type: 'line',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 10,
        value_type: `NormActualOpex${currentYear - 1}`,
        chart_settings: {
            style: 'single_progress',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 11,
        value_type: `NormActualOpex${currentYear - 2}`,
        chart_settings: {
            style: 'line',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartReliability: IChartSectionsData[] = [
    {
        idx: 12,
        value_type: 'NormTotalPmsOverdue',
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 13,
        value_type: 'NormPmsCriticalJobsOverdue',
        chart_settings: {
            style: 'doughnut',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 14,
        value_type: 'NormNonCritPmsOverdue',
        chart_settings: {
            style: 'pie',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 15,
        value_type: 'NormOffhireTotal',
        chart_settings: {
            style: 'line_area',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 16,
        value_type: 'NormVesselAge',
        chart_settings: {
            style: 'single_progress',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 17,
        value_type: 'NormYearSinceLastDD',
        chart_settings: {
            style: 'line',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartQuality: IChartSectionsData[] = [
    {
        idx: 18,
        value_type: 'NormHighRiskDef',
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 19,
        value_type: 'NormDetainedDef',
        chart_settings: {
            style: 'doughnut',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 20,
        value_type: 'NormPrePsc',
        chart_settings: {
            style: 'pie',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 21,
        value_type: 'NormHighRiskDef',
        chart_settings: {
            style: 'line_area',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 22,
        value_type: 'NormDetainedDef',
        chart_settings: {
            style: 'single_progress',
            type: 'progress',
            ...chartSettingProgressInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 23,
        value_type: 'NormPrePsc',
        chart_settings: {
            style: 'line',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartOverall: IChartSectionsData[] = [
    {
        idx: 30,
        value_type: 'OverallKpi',
        chart_settings: {
            style: 'single_column',
            type: 'bar',
            ...chartSettingOverall,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 31,
        value_type: 'OverallAvgVessel',
        chart_settings: {
            style: 'doughnut',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 32,
        value_type: 'OveralSafetyIndex',
        chart_settings: {
            style: 'pie',
            type: 'pie',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 33,
        value_type: 'OverallCostIndex',
        chart_settings: {
            style: 'line_area',
            type: 'progress',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 34,
        value_type: 'OverallReliabilityIndex',
        chart_settings: {
            style: 'single_progress',
            type: 'progress',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
    {
        idx: 35,
        value_type: 'OverallQualityIndex',
        chart_settings: {
            style: 'line',
            type: 'line',
            ...chartSettingInitial,
        },
        chart: undefined,
        isLoading: true,
    },
]

export const chartSectionsData: IChartSectionsData[] = [...createChart]

export const listSectionsData: IListSectionsData = {
    idx: 0,
    value_type: undefined,
    list: undefined,
    isLoading: true,
}

export const dashboardInitialValues = (
    t: TFunction,
): IDashboardInitialValues => ({
    mode: 'view',
    listSectionsData,
    chartSectionsData,
    defaultChartSectionsData: chartSectionsData,
    defaultListSectionsData: listSectionsData,
    dashboard_type: {
        id: 1,
        name: '',
    },
    year: new Date().getFullYear().toString(),
    vesselKpiType: {
        Safety: kpiSafetyType(t),
        Cost: kpiCostType(t),
        Reliability: kpiReliabilityType(t),
        Quality: kpiQualityType(t),
        Overall: kpiOverallType(t),
    },
    filterTypeItems: [],
    filterValueSelected: {
        vesselName: [],
        vesselType: [],
        vesselManager: [],
        superintendent: [],
        shipyard: [],
        fleetGroup: [],
        sisterGroup: [],
    },
    filterItemSelected: {
        vesselName: [],
        vesselType: [],
        vesselManager: [],
        superintendent: [],
        shipyard: [],
        fleetGroup: [],
        sisterGroup: [],
    },
    maxOpexYear: currentYear,
    resetableChartTemplate: false,
    chartThemesMenu: {
        bar: [],
        pie: [],
        line: [],
        progress: [],
    },
    chartColorThemes: {},
    chartColorThemesBgClassNames: {},
    chartColorThemesBorderClassNames: {},
    customChartThemes: [],
})

export const chartStyleTranslateMap: Record<string, string> = {
    single_column: 'Single',
    pie: 'Single',
    line: 'Single',
    line_area: 'Single',
    doughnut: 'Single',
    single_progress: 'Single',
    stacked_column: 'Stacked',
    // full_stacked_column: 'Stacked',
    line_area_stacked: 'Stacked',
    line_stacked: 'Stacked',
    progress_stacked: 'Stacked',
    // progress_full_stacked_chart: 'Stacked',
    group_column: 'Stacked',
    group_progress: 'Stacked',
}

export const chartTypeApiTranslateMap: Record<string, ChartType> = {
    single_column: 'bar',
    pie: 'pie',
    line: 'line',
    line_area: 'line',
    doughnut: 'pie',
    single_progress: 'progress',
    stacked_column: 'bar',
    // full_stacked_column: 'bar',
    line_area_stacked: 'line',
    line_stacked: 'line',
    progress_stacked: 'progress',
    // progress_full_stacked_chart: 'progress',
    group_column: 'bar',
    group_progress: 'progress',
}

export const chartTypeTranslateMap: Record<string, string> = {
    single_column: 'BarSingle',
    pie: 'Pie',
    line: 'LineSingle',
    line_area: 'AreaSingle',
    doughnut: 'Doughnut',
    single_progress: 'ProgressSingle',
    stacked_column: 'BarStacked',
    // full_stacked_column: 'BarStacked',
    line_area_stacked: 'LineStacked',
    line_stacked: 'AreaStacked',
    progress_stacked: 'ProgressStacked',
    // progress_full_stacked_chart: 'ProgressStacked',
    group_column: 'BarGrouped',
    group_progress: 'ProgressGrouped',
}
export const chartTypeReverseMap: Record<string, ChartStyle> = Object.entries(
    chartTypeTranslateMap,
).reduce(
    (acc, [key, value]) => {
        acc[value] = key as ChartStyle
        return acc
    },
    {} as Record<string, ChartStyle>,
)

export const chartValueTranslateMap: Record<string, string> = {
    amountOfVessel: 'Score',
    averageScore: 'Average',
}

export const chartValueReverseMap: Record<string, string> = Object.entries(
    chartValueTranslateMap,
).reduce(
    (acc, [key, value]) => {
        acc[value] = key
        return acc
    },
    {} as Record<string, string>,
)

export const defaultDashboardType = [
    'Safety',
    'Cost',
    'Quality',
    'Reliability',
    'Overall',
]
