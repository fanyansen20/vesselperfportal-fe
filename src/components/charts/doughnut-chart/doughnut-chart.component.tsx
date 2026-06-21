import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import { IChartData } from 'repository/interface/chart.interface'
import { useFormikContext } from 'formik'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import LoadingChart from '../loading-chart/loading-chart.component'
import CustomTooltip from '../components/tooltip/custom-tooltip'
import CustomTooltipOverallKpi from '../components/tooltip/custom-tooltip-overall-index'
import CustomTooltipAverage from '../components/tooltip/custom-tooltip-average'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import { colorPalette } from '../chart.service'
import { ChartContext } from '../chart.interface'
import { useEffect } from 'react'

interface IFormattedChartData {
    name: string
    detail: string
    value: number
    colors: string
    bgColor: string
    borderColor: string
}

const defaultRangesKpi = [
    {
        name: '0.00 - 2.00',
        colors: '#D47B5C',
        borderColor: '!border-s-[#D47B5C]',
        bgColor: 'bg-[#FAE6E0]',
    },
    {
        name: '2.01 - 4.00',
        colors: '#DAB7AA',
        borderColor: '!border-s-[#DAB7AA]',
        bgColor: 'bg-[#FFF2ED]',
    },
    {
        name: '4.01 - 6.00',
        colors: '#F2D473',
        borderColor: '!border-s-[#F2D473]',
        bgColor: 'bg-[#FFF7C5]',
    },
    {
        name: '6.01 - 8.00',
        colors: '#C7D495',
        borderColor: '!border-s-[#C7D495]',
        bgColor: 'bg-[#F3F8DE]',
    },
    {
        name: '8.01 - 10.00',
        colors: '#97B03B',
        borderColor: '!border-s-[#97B03B]',
        bgColor: 'bg-[#E5FCDA]',
    },
]

const defaultRangesOverall = [
    {
        name: 'Quality',
        colors: '#D47B5C',
        borderColor: '!border-s-[#D47B5C]',
        bgColor: 'bg-[#FAE6E0]',
    },
    {
        name: 'Reliability',
        colors: '#DAB7AA',
        borderColor: '!border-s-[#DAB7AA]',
        bgColor: 'bg-[#FFF2ED]',
    },
    {
        name: 'Cost',
        colors: '#F2D473',
        borderColor: '!border-s-[#F2D473]',
        bgColor: 'bg-[#FFF7C5]',
    },
    {
        name: 'Safety',
        colors: '#C7D495',
        borderColor: '!border-s-[#C7D495]',
        bgColor: 'bg-[#F3F8DE]',
    },
]

const LegendBox = ({
    sectionIdx,
    formattedData,
}: {
    sectionIdx: number
    formattedData: IFormattedChartData[]
}) => {
    const extractHex = (str?: string) => {
        const match = str?.match(/#([0-9A-Fa-f]{3,6})/)
        return match ? `#${match[1]}` : undefined
    }

    return (
        <div className="flex flex-col bg-white dark:!bg-transparent">
            {formattedData.map((d, i) => {
                if (!(d.value > 0 || d.name === 'Other')) return null

                const hex = extractHex(d.bgColor)

                return (
                    <div
                        key={'index-' + i}
                        style={{
                            borderLeftColor: d.colors,
                            backgroundColor: hex ? `${hex}26` : undefined,
                        }}
                        className={`flex flex-col border-b border-s-[6px] p-1 
                    ${d.borderColor} dark:!bg-transparent`}
                    >
                        <p className="font-light text-size-S 3k:text-size-MS leading-none">
                            {d.name}
                        </p>
                        <p className="font-normal text-size-S 3k:text-size-MS leading-none whitespace-pre-line">
                            {d.detail}
                        </p>
                    </div>
                )
            })}
        </div>
    )
}

const DoughnutChart = ({
    barSize,
    sectionIdx,
    isLoading,
    kpiTypeChart,
}: IChartSection) => {
    const { values } = useFormikContext<ChartContext>()
    const { t } = useTranslation()
    const {
        chartSectionsData,
        chartColorThemes,
        chartColorThemesBgClassNames,
        chartColorThemesBorderClassNames,
    } = values
    const { chart, chart_settings } = chartSectionsData[sectionIdx]

    useEffect(() => {
        if (
            Object.values(values?.chartTheme || {}).length &&
            Object.values(chartColorThemes || {}).length
        ) {
            chartColorThemes[
                values?.chartTheme?.name as keyof typeof chartColorThemes
            ] = {
                light: values?.chartTheme?.colors || [],
                dark: values?.chartTheme?.colors || [],
            }
        }
    }, [values?.chartTheme])

    const currentTheme = useSelector(currentThemeSelector) as 'dark' | 'light'

    const defaultRanges =
        kpiTypeChart === 'overall' ? defaultRangesOverall : defaultRangesKpi

    const currentChartTheme =
        chartColorThemes?.[
            (values?.chartTheme?.name ||
                chart_settings.theme) as keyof typeof chartColorThemes
        ]?.[currentTheme]

    const themeKey = chart_settings.theme || values?.themeName

    const currentChartThemeBgColor =
        chartColorThemesBgClassNames?.[
            themeKey as keyof typeof chartColorThemesBgClassNames
        ]

    const formattedRanges = currentChartTheme
        ? defaultRanges.map((range, idx) => ({
              ...range,
              colors: currentChartTheme[idx],
              borderColor:
                  chartColorThemesBorderClassNames?.[
                      chart_settings.theme as keyof typeof chartColorThemesBorderClassNames
                  ]?.[idx],
              bgColor: `${currentChartThemeBgColor?.[idx]}`,
          }))
        : defaultRanges.map((range, idx) => ({
              ...range,
              colors: colorPalette[currentTheme][idx],
              borderColor: chartColorThemesBorderClassNames?.default?.[idx],
              bgColor: `${chartColorThemesBgClassNames?.default?.[idx]}`,
          }))

    function formatChartData(
        input: IChartData[],
        ranges: typeof defaultRangesKpi,
        kpiTypeChart: string,
        chartValue: string,
    ) {
        const result = Array(kpiTypeChart === 'kpi' ? 5 : 4)
            .fill(null)
            .map((_, i) => ({
                name: ranges[i].name,
                detail: `0 vessels (0%)`,
                value: 0,
                colors: ranges[i].colors,
                bgColor: ranges[i].bgColor,
                borderColor: ranges[i].borderColor,
                percentage: '0%',
                valueTooltip: 0,
            }))

        if (kpiTypeChart === 'kpi' && chartValue === 'amountOfVessel') {
            for (const item of input) {
                let index = -1
                if (item.name === 'group_a') index = 0
                else if (item.name === 'group_b') index = 1
                else if (item.name === 'group_c') index = 2
                else if (item.name === 'group_d') index = 3
                else if (item.name === 'group_e') index = 4

                if (index !== -1) {
                    const value = item.value?.[0]
                    const percentage = item.percentageValue?.[0]
                    result[index] = {
                        ...result[index],
                        detail: t('chart.doughnut_amount_desc', {
                            value,
                            percentage,
                        }),
                        percentage: `${percentage}`,
                        value,
                    }
                }
            }
        } else if (
            kpiTypeChart === 'overall' &&
            chartValue === 'amountOfVessel'
        ) {
            for (const item of input) {
                let index = -1
                if (item.name === 'Safety') index = 0
                else if (item.name === 'Cost') index = 1
                else if (item.name === 'Reliability') index = 2
                else if (item.name === 'Quality') index = 3

                if (index !== -1) {
                    const value = item.value?.[0]
                    const percentage = item.percentageValue?.[0]
                    result[index] = {
                        ...result[index],
                        detail: t('chart.doughnut_overall_desc', {
                            value: value?.toFixed(2),
                            percentage,
                        }),
                        percentage: `${percentage}`,
                        value,
                    }
                }
            }
        } else {
            input.forEach((item, i) => {
                const rawValue = Array.isArray(item.value)
                    ? item.value[0]
                    : item.value
                const rawPercentage = Array.isArray(item.percentageValue)
                    ? item.percentageValue[0]
                    : item.percentageValue

                const value = rawValue || 0
                const percentage = rawPercentage

                if (result[i]) {
                    result[i] = {
                        ...result[i],
                        name: item.name,
                        detail: t('chart.doughnut_overall_desc', {
                            value: value?.toFixed(2),
                            percentage,
                        }),
                        percentage: `${percentage}`,
                        value,
                        valueTooltip: rawValue,
                        colors: formattedRanges[i].colors,
                        bgColor: formattedRanges[i].bgColor,
                        borderColor: formattedRanges[i].borderColor,
                    }
                }
            })
            result.sort((a, b) => {
                const specialNames = ['Other']
                if (
                    specialNames.includes(a.name) &&
                    !specialNames.includes(b.name)
                )
                    return 1
                if (
                    !specialNames.includes(a.name) &&
                    specialNames.includes(b.name)
                )
                    return -1
                return a.name.localeCompare(b.name)
            })
        }

        return result
    }

    const formattedData = formatChartData(
        chart!,
        formattedRanges,
        kpiTypeChart!,
        chart_settings.chartValue,
    )

    const label =
        chart_settings.style !== 'single_progress'
            ? chart_settings.xAxisLabel
            : chart_settings.yAxisLabel

    return (
        <div className="flex gap-2 h-full w-full">
            {isLoading ? (
                <LoadingChart />
            ) : (
                <>
                    <div className="h-full flex-1 w-3/5 pl-4">
                        <ResponsiveContainer>
                            <PieChart>
                                <Tooltip
                                    content={
                                        kpiTypeChart === 'kpi' &&
                                        chart_settings.chartValue ===
                                            'amountOfVessel' ? (
                                            <CustomTooltip
                                                kpiTypeChart={kpiTypeChart!}
                                            />
                                        ) : kpiTypeChart === 'overall' ? (
                                            <CustomTooltipOverallKpi
                                                kpiTypeChart={kpiTypeChart!}
                                            />
                                        ) : (
                                            <CustomTooltipAverage
                                                kpiTypeChart={label!}
                                            />
                                        )
                                    }
                                />
                                <Pie
                                    className="w-full h-full"
                                    data={formattedData}
                                    innerRadius="40%"
                                    outerRadius="80%"
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {formattedData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.colors}
                                        />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="h-full w-2/5">
                        <LegendBox
                            sectionIdx={sectionIdx}
                            formattedData={formattedData}
                        />
                    </div>
                </>
            )}
        </div>
    )
}

export default DoughnutChart
