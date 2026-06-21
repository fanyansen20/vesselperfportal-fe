import { ChartStyle, ChartType } from 'pages/dashboard/dashboard.interface'

export interface IChartSection {
    barSize?: number
    sectionIdx: number
    isLoading?: boolean
    type?: string
    kpiTypeChart?: string
    chartLabels?: boolean
}

export type ChartStyleComponents = {
    [key in ChartStyle]: {
        render: (props: {
            barSize: number
            sectionIdx: number
            isLoading?: boolean
            kpiTypeChart?: string
            chartLabels: boolean
        }) => React.ReactElement
    }
}

export type chartStyleMenu = Record<ChartType, string[]>
