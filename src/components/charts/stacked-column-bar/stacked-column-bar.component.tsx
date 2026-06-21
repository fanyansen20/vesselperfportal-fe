import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import {
    Bar,
    BarChart,
    Cell,
    LabelList,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import { useResponsiveFontSize } from '../useResponsiveFontSize'
import LoadingChart from '../loading-chart/loading-chart.component'
import {
    colorPaletteMain,
    getAllVesselNames,
    getMaxValue,
    getNonZeroLabel,
    groupLabelMap1,
    transformRawData,
    commonAxisProps,
    breakpoints,
    formatElipsisText,
} from '../chart.service'
import CustomTooltipStacked from '../components/tooltip/custom-tooltip-stacked'
import VesselMarquee from '../vessel-marquee'
import { useFormikContext } from 'formik'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import { ChartContext } from '../chart.interface'
import { useEffect } from 'react'

const LineStacked = ({
    barSize,
    sectionIdx,
    isLoading,
    type,
    chartLabels,
}: IChartSection) => {
    const { values } = useFormikContext<ChartContext>()
    const { chartSectionsData, chartColorThemes } = values
    const { chart_settings, chart } = chartSectionsData[sectionIdx]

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

    const currentChartTheme =
        chartColorThemes?.[
            (values?.chartTheme?.name ||
                chart_settings.theme) as keyof typeof chartColorThemes
        ]?.[currentTheme] || colorPaletteMain
    const fontSize = useResponsiveFontSize({
        breakpoints,
        sizes: [12, 12, 12, 16],
    })
    const bottomMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [15, 15, 15, 22],
    })
    const xMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [10, 10, 10, 18],
    })
    const topMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [40, 40, 40, 60],
    })

    const vesselNames = getAllVesselNames(chart!)
    let transformedData: Record<string, string | number | undefined>[]

    if (type === 'percent') {
        transformedData = transformRawData(chart!, groupLabelMap1, 'percent')
    } else {
        transformedData = transformRawData(chart!)
    }

    const maxValue = getMaxValue(chart!)

    if (isLoading) {
        return <LoadingChart />
    }

    return (
        <div className="w-full relative h-full">
            <VesselMarquee
                vesselNameUnique={vesselNames}
                colorPaletteMain={currentChartTheme}
            />
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={transformedData}
                    margin={{
                        bottom: bottomMargin,
                        top: topMargin,
                        right: xMargin,
                        left: xMargin,
                    }}
                >
                    <XAxis
                        dataKey="name"
                        {...commonAxisProps(fontSize)}
                        tickFormatter={(value: string) =>
                            formatElipsisText(value, transformRawData?.length!)
                        }
                    />
                    <YAxis
                        {...commonAxisProps(fontSize)}
                        tickFormatter={
                            type === 'percent'
                                ? (value) => `${value}%`
                                : undefined
                        }
                        domain={[0, maxValue]}
                    />
                    <Tooltip
                        wrapperStyle={{
                            zIndex: 9999,
                            pointerEvents: 'none',
                        }}
                        content={<CustomTooltipStacked />}
                    />
                    {vesselNames.map((vessel, idx) => (
                        <Bar
                            key={vessel}
                            dataKey={vessel}
                            fill={
                                currentChartTheme[
                                    idx % currentChartTheme.length
                                ]
                            }
                            stackId="a"
                            radius={[4, 4, 0, 0]}
                            // barSize={barSize}
                        >
                            {chartLabels && idx === vesselNames.length - 1 ? (
                                <LabelList
                                    position="top"
                                    valueAccessor={(entry: any) =>
                                        vesselNames.reduce(
                                            (sum, name) =>
                                                sum + (entry[name] || 0),
                                            0,
                                        )
                                    }
                                    formatter={(val: number) => {
                                        if (!val || val === 0) return ''
                                        return chart_settings.chartValue ===
                                            'amountOfVessel'
                                            ? val
                                            : val.toFixed(2)
                                    }}
                                    style={{
                                        fontSize: fontSize,
                                        pointerEvents: 'none',
                                        fill: '#909BAF',
                                    }}
                                />
                            ) : null}

                            {transformedData.map((entry, index) => {
                                const keys = Object.keys(entry)
                                const values = Object.values(entry)

                                const vesselKeyIndex = keys.findIndex(
                                    (key) => key === vessel,
                                )
                                const reversedIndex = values
                                    .slice()
                                    .reverse()
                                    .findIndex((val: any) => val !== 0)
                                const lastBarIndex =
                                    reversedIndex === -1
                                        ? -1
                                        : values.length - 1 - reversedIndex

                                // Apply radius only for the last non-zero value for this vessel
                                if (vesselKeyIndex === lastBarIndex) {
                                    return (
                                        <Cell key={`cell-${vessel}-${index}`} />
                                    )
                                }

                                return (
                                    <Cell
                                        key={`cell-${vessel}-${index}`}
                                        radius={0}
                                    />
                                )
                            })}
                        </Bar>
                    ))}
                </BarChart>
            </ResponsiveContainer>
            {chart_settings.yAxisLabelSwitch && (
                <div
                    className={`absolute top-1/2 left-[5%] -translate-y-1/2 -translate-x-1/2 -rotate-90`}
                >
                    <p className="text-center text-size-S 3k:text-size-MS whitespace-nowrap themes-text-yansen-gray-v4">
                        {chart_settings.yAxisLabel}
                    </p>
                </div>
            )}
            {chart_settings.xAxisLabelSwitch && (
                <div className="absolute bottom-0 left-[50%] -translate-x-1/2 pl-14">
                    <p className="text-center text-size-S 3k:text-size-MS whitespace-nowrap themes-text-yansen-gray-v4">
                        {chart_settings.xAxisLabel}
                    </p>
                </div>
            )}
        </div>
    )
}

export default LineStacked
