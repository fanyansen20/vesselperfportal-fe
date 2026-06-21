import {
    ChartStyleImages,
    ChartStyleMenu,
    ChartStyleTypeDefault,
    ChartThemesMenu,
    IChartStyleIcon,
} from './template-settings-overlay.interface'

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

export const allChartStyleMenu: ChartStyleMenu = {
    bar: [
        { label: 'Column Chart (Single)', value: 'single_column' },
        { label: 'Column Chart (Group)', value: 'group_column' },
        { label: 'Stacked Column Chart', value: 'stacked_column' },
        // { label: '100% Stacked Column Chart', value: 'full_stacked_column' },
    ],
    pie: [
        { label: 'Pie Chart (default)', value: 'pie' },
        { label: 'Doughnut Chart', value: 'doughnut' },
    ],
    line: [
        { label: 'Line Chart', value: 'line' },
        { label: 'Line Area Chart', value: 'line_area' },
        { label: 'Line Stacked Chart', value: 'line_stacked' },
        { label: 'Line Area Stacked Chart', value: 'line_area_stacked' },
    ],
    progress: [
        { label: 'Progress Chart (Single)', value: 'single_progress' },
        { label: 'Progress Chart (Group)', value: 'group_progress' },
        { label: 'Progress Stacked Chart', value: 'progress_stacked' },
        // {
        //     label: '100% Progress Stacked Chart',
        //     value: 'progress_full_stacked_chart',
        // },
    ],
}

export const averageChartStyleMenu: ChartStyleMenu = {
    bar: [{ label: 'Column Chart (Single)', value: 'single_column' }],
    pie: [
        { label: 'Pie Chart (default)', value: 'pie' },
        { label: 'Doughnut Chart', value: 'doughnut' },
    ],
    line: [
        { label: 'Line Chart', value: 'line' },
        { label: 'Line Area Chart', value: 'line_area' },
    ],
    progress: [{ label: 'Progress Chart (Single)', value: 'single_progress' }],
}

export const overallChartStyleMenu: ChartStyleMenu = {
    bar: [{ label: 'Column Chart (Single)', value: 'single_column' }],
    pie: [
        { label: 'Pie Chart (default)', value: 'pie' },
        { label: 'Doughnut Chart', value: 'doughnut' },
    ],
    line: [
        { label: 'Line Chart', value: 'line' },
        { label: 'Line Area Chart', value: 'line_area' },
    ],
    progress: [{ label: 'Progress Chart (Single)', value: 'single_progress' }],
}

export const chartThemesMenu: ChartThemesMenu = {
    bar: [
        { label: 'Default Theme', value: '' },
        { label: 'yansen ware Blue (1-5)', value: 'yansenBlue' },
        { label: 'yansen ware Green (1-5)', value: 'yansenGreen' },
        { label: 'Grey Blue (1-5)', value: 'greyBlue' },
    ],
    pie: [
        { label: 'Default Theme', value: '' },
        { label: 'yansen ware Blue (1-5)', value: 'yansenBlue' },
        { label: 'yansen ware Green (1-5)', value: 'yansenGreen' },
        { label: 'Grey Blue (1-5)', value: 'greyBlue' },
        { label: 'Nature (1-5)', value: 'nature' },
    ],
    line: [
        { label: 'Default Theme', value: '' },
        { label: 'yansen ware Blue (1-5)', value: 'yansenBlue' },
        { label: 'yansen ware Green (1-5)', value: 'yansenGreen' },
        { label: 'Grey Blue (1-5)', value: 'greyBlue' },
    ],
    progress: [
        { label: 'Default Theme', value: '' },
        { label: 'yansen ware Blue (1-5)', value: 'yansenBlue' },
        { label: 'yansen ware Green (1-5)', value: 'yansenGreen' },
        { label: 'Grey Blue (1-5)', value: 'greyBlue' },
    ],
}

export const chartMeasureMenu: IDropdownItem[] = [
    { label: 'Average Score', value: 'averageScore' },
    { label: 'Amount of vessel', value: 'amountOfVessel' },
]

export const chartDimensionAmountMenu: IDropdownItem[] = [
    { label: 'Score Range', value: 'scoreRange' },
]

export const chartDimensionOverallMenu: IDropdownItem[] = [
    { label: 'Vessel KPIs', value: 'vesselKpis' },
]
