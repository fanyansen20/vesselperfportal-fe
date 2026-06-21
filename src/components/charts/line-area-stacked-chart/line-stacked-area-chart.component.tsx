import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import {
    Area,
    AreaChart as AreaChartUI,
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
    getUniqueVessels,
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

const LineAreaStackedChart = ({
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
    const axisPadding = useResponsiveFontSize({
        breakpoints,
        sizes: [16, 25, 30, 35],
    })

    const vesselNames = getAllVesselNames(chart!)
    const vesselNameUnique = getUniqueVessels(chart!)
    let transformedData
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
                vesselNameUnique={vesselNameUnique}
                colorPaletteMain={currentChartTheme}
            />
            <ResponsiveContainer width="100%" height="100%">
                <AreaChartUI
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
                        padding={{
                            left: axisPadding,
                            right: axisPadding,
                        }}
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
                    {[...vesselNames].map((vessel, idx) => (
                        <Area
                            type="linear"
                            key={vessel}
                            dataKey={vessel}
                            stroke={
                                currentChartTheme[
                                    idx % currentChartTheme.length
                                ]
                            }
                            fill={
                                currentChartTheme[
                                    idx % currentChartTheme.length
                                ]
                            }
                            strokeWidth={2.5}
                            dot={(props) => {
                                const { cx, cy } = props

                                return (
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={4}
                                        fill={
                                            currentChartTheme[
                                                idx % currentChartTheme.length
                                            ]
                                        }
                                    />
                                )
                            }}
                            activeDot={(props: any) => {
                                const { cx, cy } = props
                                return (
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={6}
                                        fill={
                                            currentChartTheme[
                                                idx % currentChartTheme.length
                                            ]
                                        }
                                    />
                                )
                            }}
                        >
                            {chartLabels && (
                                <LabelList
                                    dataKey={vessel}
                                    position="top"
                                    valueAccessor={(entry: any) =>
                                        entry[vessel]
                                    }
                                    formatter={(val: number) => {
                                        if (!val || val === 0) return ''
                                        return val
                                    }}
                                    style={{
                                        fontSize: fontSize,
                                        pointerEvents: 'none',
                                        fill: '#909BAF',
                                    }}
                                />
                            )}
                        </Area>
                    ))}
                </AreaChartUI>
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

export default LineAreaStackedChart
