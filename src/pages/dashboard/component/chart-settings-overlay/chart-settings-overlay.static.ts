import {
    ChartStyleImages,
    ChartStyleMenu,
    ChartStyleTypeDefault,
    ChartThemesMenu,
    IChartStyleIcon,
} from './chart-settings-overlay.interface'

// Chart Bar Styles Image
import SingleChartBar from 'assets/icons/single-chart-bar.png'
import GroupChartBar from 'assets/icons/group-chart-bar.png'
import StackedBarChart from 'assets/icons/stacked-bar-chart.png'
import FullStackedBarChart from 'assets/icons/full-stacked-bar-chart.png'

// Chart Pie Styles Image
import PieChart from 'assets/icons/pie-chart.png'
import DoughnutChart from 'assets/icons/doughnut-chart.png'

// Chart Line Styles Image
import LineChart from 'assets/icons/line-chart.png'
import LineAreaChart from 'assets/icons/line-area-chart.png'

// Chart Progress Styles Image
import SingleProgressChart from 'assets/icons/single-progress-chart.png'
import GroupProgressChart from 'assets/icons/group-progress-chart.png'
import ProgressStackedChart from 'assets/icons/progress-stacked-chart.png'
import ProgressFullStackedChart from 'assets/icons/progress-full-stacked-chart.png'
import LineStackedChart from 'assets/icons/line-chart.png'
import LineAreaStackedChart from 'assets/icons/line-area-chart.png'
import { IDropdownItem } from 'loglines-component'
import { TFunction } from 'i18next'

export const chartTypeIcon: IChartStyleIcon[] = [
    {
        type: 'bar',
        icon: 'ri-bar-chart-box-line',
    },
    {
        type: 'pie',
        icon: 'ri-pie-chart-box-line',
    },
    {
        type: 'line',
        icon: 'ri-funds-box-line',
    },
    {
        type: 'table',
        icon: 'ri-table-2',
        disabled: true,
    },
    {
        type: 'progress',
        icon: 'ri-bar-chart-horizontal-fill',
    },
    {
        type: 'scatter',
        icon: 'ri-signal-tower-fill',
        disabled: true,
    },
]

export const chartStyleTypeDefault: ChartStyleTypeDefault = {
    bar: 'single_column',
    pie: 'pie',
    line: 'line',
    table: 'progress_stacked',
    progress: 'single_progress',
    scatter: 'line_area',
}

export const chartStyleImages: ChartStyleImages = {
    single_column: SingleChartBar,
    group_column: GroupChartBar,
    stacked_column: StackedBarChart,
    full_stacked_column: FullStackedBarChart,
    pie: PieChart,
    doughnut: DoughnutChart,
    line: LineChart,
    line_area: LineAreaChart,
    single_progress: SingleProgressChart,
    group_progress: GroupProgressChart,
    progress_stacked: ProgressStackedChart,
    progress_full_stacked_chart: ProgressFullStackedChart,
    line_stacked: LineStackedChart,
    line_area_stacked: LineAreaStackedChart,
}

export const allChartStyleMenu = (t: TFunction): ChartStyleMenu => ({
    bar: [
        { label: t('chart_style.column_single'), value: 'single_column' },
        { label: t('chart_style.column_group'), value: 'group_column' },
        { label: t('chart_style.column_stacked'), value: 'stacked_column' },
        // { label: '100% Stacked Column Chart', value: 'full_stacked_column' },
    ],
    pie: [
        { label: t('chart_style.pie_default'), value: 'pie' },
        { label: t('chart_style.pie_doughnut'), value: 'doughnut' },
    ],
    line: [
        { label: t('chart_style.line'), value: 'line' },
        { label: t('chart_style.line_area'), value: 'line_area' },
        { label: t('chart_style.line_stacked'), value: 'line_stacked' },
        {
            label: t('chart_style.line_area_stacked'),
            value: 'line_area_stacked',
        },
    ],
    progress: [
        { label: t('chart_style.progress_single'), value: 'single_progress' },
        { label: t('chart_style.progress_group'), value: 'group_progress' },
        { label: t('chart_style.progress_stacked'), value: 'progress_stacked' },
        // {
        //     label: '100% Progress Stacked Chart',
        //     value: 'progress_full_stacked_chart',
        // },
    ],
})

export const averageChartStyleMenu = (t: TFunction): ChartStyleMenu => ({
    bar: [{ label: t('chart_style.column_single'), value: 'single_column' }],
    pie: [
        { label: t('chart_style.pie_default'), value: 'pie' },
        { label: t('chart_style.pie_doughnut'), value: 'doughnut' },
    ],
    line: [
        { label: t('chart_style.line'), value: 'line' },
        { label: t('chart_style.line_area'), value: 'line_area' },
    ],
    progress: [
        { label: t('chart_style.progress_single'), value: 'single_progress' },
    ],
})

export const overallChartStyleMenu = (t: TFunction): ChartStyleMenu => ({
    bar: [{ label: t('chart_style.column_single'), value: 'single_column' }],
    pie: [
        { label: t('chart_style.pie_default'), value: 'pie' },
        { label: t('chart_style.pie_doughnut'), value: 'doughnut' },
    ],
    line: [
        { label: t('chart_style.line'), value: 'line' },
        { label: t('chart_style.line_area'), value: 'line_area' },
    ],
    progress: [
        { label: t('chart_style.progress_single'), value: 'single_progress' },
    ],
})

export const chartThemesMenu = (t: TFunction): ChartThemesMenu => ({
    bar: [
        { label: t('chart_theme.default'), value: '' },
        { label: t('chart_theme.blue'), value: 'yansenBlue' },
        { label: t('chart_theme.green'), value: 'yansenGreen' },
        { label: t('chart_theme.grey_blue'), value: 'greyBlue' },
        { label: t('chart_theme.nature'), value: 'nature' },
    ],
    pie: [
        { label: t('chart_theme.default'), value: '' },
        { label: t('chart_theme.blue'), value: 'yansenBlue' },
        { label: t('chart_theme.green'), value: 'yansenGreen' },
        { label: t('chart_theme.grey_blue'), value: 'greyBlue' },
        { label: t('chart_theme.nature'), value: 'nature' },
    ],
    line: [
        { label: t('chart_theme.default'), value: '' },
        { label: t('chart_theme.blue'), value: 'yansenBlue' },
        { label: t('chart_theme.green'), value: 'yansenGreen' },
        { label: t('chart_theme.grey_blue'), value: 'greyBlue' },
        { label: t('chart_theme.nature'), value: 'nature' },
    ],
    progress: [
        { label: t('chart_theme.default'), value: '' },
        { label: t('chart_theme.blue'), value: 'yansenBlue' },
        { label: t('chart_theme.green'), value: 'yansenGreen' },
        { label: t('chart_theme.grey_blue'), value: 'greyBlue' },
        { label: t('chart_theme.nature'), value: 'nature' },
    ],
})

export const chartMeasureMenu = (t: TFunction): IDropdownItem[] => [
    { label: t('chart_measure.average_score'), value: 'averageScore' },
    { label: t('chart_measure.amount_of_vessel'), value: 'amountOfVessel' },
]

export const chartDimensionAmountMenu = (t: TFunction): IDropdownItem[] => [
    { label: t('chart_dimension.score_range'), value: 'scoreRange' },
]

export const chartDimensionOverallMenu = (t: TFunction): IDropdownItem[] => [
    { label: t('chart_dimension.vessel_kpis'), value: 'vesselKpis' },
]
export const stackedOrGroupCharts = [
    'stacked_column',
    'full_stacked_column',
    'line_stacked',
    'line_area_stacked',
    'progress_stacked',
    'progress_full_stacked_chart',
    'group_column',
    'group_progress',
]

export const chartFallbackMap: Record<string, string> = {
    stacked_column: 'single_column',
    full_stacked_column: 'single_column',
    line_stacked: 'line',
    line_area_stacked: 'line_area',
    progress_stacked: 'single_progress',
    progress_full_stacked_chart: 'single_progress',
    group_column: 'single_column',
    group_progress: 'single_progress',
}
