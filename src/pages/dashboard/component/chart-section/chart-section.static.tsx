import GroupColumnChart from 'components/charts/group-column-chart/group-column-chart.component'
import PieChart from 'components/charts/pie-chart/pie-chart.component'
import DoughnutChart from 'components/charts/doughnut-chart/doughnut-chart.component'
import LineChart from 'components/charts/line-chart/line-chart.component'
import LineAreaChart from 'components/charts/line-area-chart/line-area-chart.component'
import ProgressStackedChart from 'components/charts/progress-stacked-chart/progress-stacked-chart.component'
import StackedColumnBar from 'components/charts/stacked-column-bar/stacked-column-bar.component'
import SingleColumnChart from 'components/charts/single-column-chart/single-column-chart.component'
import GroupProgressChart from 'components/charts/group-progress-chart/group-progress-chart.component'
import { ChartStyleComponents, IChartSection } from './chart-section.interface'
import SingleProgressChart from 'components/charts/single-progress-chart/single-progress-chart.component'
import LineStackedChart from 'components/charts/line-stacked-chart/line-stacked-chart.component'
import LineAreaStackedChart from 'components/charts/line-area-stacked-chart/line-stacked-area-chart.component'

export const chartStyleComponents: ChartStyleComponents = {
    single_column: {
        render: (props: IChartSection) => <SingleColumnChart {...props} />,
    },
    group_column: {
        render: (props: IChartSection) => <GroupColumnChart {...props} />,
    },
    stacked_column: {
        render: (props: IChartSection) => <StackedColumnBar {...props} />,
    },
    full_stacked_column: {
        render: (props: IChartSection) => (
            <StackedColumnBar {...props} type="percent" />
        ),
    },
    pie: {
        render: (props: IChartSection) => <PieChart {...props} />,
    },
    doughnut: {
        render: (props: IChartSection) => <DoughnutChart {...props} />,
    },
    line: {
        render: (props: IChartSection) => <LineChart {...props} />,
    },
    line_stacked: {
        render: (props: IChartSection) => <LineStackedChart {...props} />,
    },
    line_area: {
        render: (props: IChartSection) => <LineAreaChart {...props} />,
    },
    line_area_stacked: {
        render: (props: IChartSection) => <LineAreaStackedChart {...props} />,
    },
    single_progress: {
        render: (props: IChartSection) => <SingleProgressChart {...props} />,
    },
    group_progress: {
        render: (props: IChartSection) => <GroupProgressChart {...props} />,
    },
    progress_stacked: {
        render: (props: IChartSection) => <ProgressStackedChart {...props} />,
    },
    progress_full_stacked_chart: {
        render: (props: IChartSection) => (
            <ProgressStackedChart {...props} type="percent" />
        ),
    },
}

export const chartStyles = ['bar', 'line', 'radar']

export const chartTypeMap: Record<string, string> = {
    group_column: 'Stacked',
    stacked_column: 'Stacked',
    full_stacked_column: 'Stacked',
    line_stacked: 'Stacked',
    line_area_stacked: 'Stacked',
    group_progress: 'Stacked',
    progress_stacked: 'Stacked',
    progress_full_stacked_chart: 'Stacked',
}
