import { TFunction } from 'i18next'
import {
    allChartStyleMenu,
    chartThemesMenu,
} from 'pages/dashboard/component/chart-settings-overlay/chart-settings-overlay.static'
import { ICustomThemesForm } from './custom-themes.interface'

export const singleChartInitialValue = {
    idx: 3135,
    value_type: 'NormChange',
    chart_settings: {
        style: 'single_column',
        type: 'bar',
        theme: '',
        seriesType: '',
        seriesValue: [],
        chartValue: 'amountOfVessel',
        yAxisType: 'amountOfVessel',
        yAxisLabel: 'Amount of Vessel',
        yAxisLabelSwitch: false,
        xAxisType: 'scoreRange',
        xAxisLabel: 'Score Range',
        xAxisLabelSwitch: false,
        selectedData: [],
        selectedDataLabel: [],
    },
    chart: [
        {
            name: 'group_a',
            labelValue: ['group_a'],
            value: [3],
            percentageValue: [4.69],
        },
        {
            name: 'group_b',
            labelValue: ['group_b'],
            value: [5],
            percentageValue: [7.81],
        },
        {
            name: 'group_c',
            labelValue: ['group_c'],
            value: [22],
            percentageValue: [34.38],
        },
        {
            name: 'group_d',
            labelValue: ['group_d'],
            value: [19],
            percentageValue: [29.69],
        },
        {
            name: 'group_e',
            labelValue: ['group_e'],
            value: [15],
            percentageValue: [23.44],
        },
    ],
    isLoading: false,
}

export const stackedChartInitialValue = {
    idx: 3135,
    value_type: 'NormChange',
    chart_settings: {
        style: 'stacked_column',
        type: 'bar',
        theme: '',
        seriesType: 'vesselName',
        seriesValue: ['10', '11', '34', '35', '45'],
        chartValue: 'amountOfVessel',
        yAxisType: 'amountOfVessel',
        yAxisLabel: 'Amount of Vessel',
        yAxisLabelSwitch: false,
        xAxisType: 'scoreRange',
        xAxisLabel: 'Score Range',
        xAxisLabelSwitch: false,
        selectedData: [],
        selectedDataLabel: [],
        chartStyle: 'single_column',
    },
    chart: [
        {
            name: 'group_e',
            labelValue: ['yansen Annapurna', 'yansen Atlas'],
            value: [1, 1],
            percentageValue: [1.32, 1.32],
        },
        {
            name: 'group_d',
            labelValue: ['yansen Aconcagua', 'yansen Annupuri'],
            value: [1, 1],
            percentageValue: [1.32, 1.32],
        },
        {
            name: 'group_c',
            labelValue: ['yansen Asahidake'],
            value: [1],
            percentageValue: [1.32],
        },
    ],
    isLoading: false,
}

export const initialValues: ICustomThemesForm = {
    chartType: 'single_column',
    chartTheme: {
        name: 'yansen',
        colors: [
            'rgba(212, 123, 92, 1)',
            'rgba(218, 183, 170, 1)',
            'rgba(242, 212, 115, 1)',
            'rgba(199, 212, 149, 1)',
            'rgba(151, 176, 59, 1)',
        ],
    },
    tempColors: [
        '212, 123, 92',
        '218, 183, 170',
        '242, 212, 115',
        '199, 212, 149',
        '151, 176, 59',
    ],
    chartSectionsData: [stackedChartInitialValue],
    themeName: '',
    chartColorThemes: {},
    chartColorThemesBgClassNames: {},
    chartColorThemesBorderClassNames: {},
}

const allowedValues = [
    'single_column',
    'pie',
    'doughnut',
    'line',
    'line_area',
    'single_progress',
]

export const chartTypeOptions = (t: TFunction) =>
    Object.values(allChartStyleMenu(t))
        .flat()
        .filter((opt) => allowedValues.includes(opt.value.toString()))

export const chartThemeOptions = (t: TFunction) => {
    const themeGroups = Object.values(chartThemesMenu(t))
    const options = themeGroups[0].filter((option) => !!option.value)

    const defaultOption = {
        label: t('chart_theme.yansen_default'),
        value: 'yansen',
    }

    const customOption = {
        label: t('chart_theme.custom'),
        value: 'custom',
    }

    return [defaultOption, ...options, customOption]
}
