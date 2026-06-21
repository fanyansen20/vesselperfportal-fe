import {
    ChartStyle,
    ChartType,
    DashboardType,
} from 'pages/dashboard/dashboard.interface'

export interface IChartSection {
    sectionIdx: number
}

export type ChartStyleComponents = {
    [key in ChartStyle]: {
        render: (props: { barSize: number }) => React.ReactElement
    }
}

export type chartStyleMenu = Record<ChartType, string[]>

export type ListTitle = {
    [key in DashboardType | string]: string
}
