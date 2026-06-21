import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import {
    Bar,
    CartesianGrid,
    ComposedChart,
    LabelList,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import { useResponsiveFontSize } from '../useResponsiveFontSize'
import {
    colorPaletteMain,
    getAllVesselNames,
    getMaxValue,
    transformRawData,
    commonAxisProps,
    colors,
    breakpoints,
    groupLabelMap1,
    formatSingleLineText,
} from '../chart.service'
import LoadingChart from '../loading-chart/loading-chart.component'
import CustomTooltipStacked from '../components/tooltip/custom-tooltip-stacked'
import VesselMarquee from '../vessel-marquee'
import { CustomYAxisTick } from '../single-progress-chart/single-progress-chart.component'
import { useFormikContext } from 'formik'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import { ChartContext } from '../chart.interface'
import { useEffect } from 'react'

const GroupProgressChart = ({
    barSize,
    sectionIdx,
    isLoading,
    chartLabels,
}: IChartSection) => {
    const { values } = useFormikContext<ChartContext>()
    const { chartSectionsData, chartColorThemes } = values
    const { chart_settings, chart } = chartSectionsData[sectionIdx]
    const currentTheme = useSelector(currentThemeSelector) as 'dark' | 'light'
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

    const currentChartTheme =
        chartColorThemes?.[
            (values?.chartTheme?.name ||
                chart_settings.theme) as keyof typeof chartColorThemes
        ]?.[currentTheme] || colorPaletteMain
    const fontSize = useResponsiveFontSize({
        breakpoints,
        sizes: [12, 12, 12, 16],
    })
    const tickLeftMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [5, 5, 5, 25],
    })
    const bottomMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [15, 15, 15, 22],
    })
    const topMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [40, 40, 40, 60],
    })
    const xMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [20, 20, 20, 28],
    })

    const vesselNames = getAllVesselNames(chart!)
    const transformedData = transformRawData(chart!, groupLabelMap1)
        ?.slice()
        .reverse()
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
                <ComposedChart
                    layout="vertical"
                    data={transformedData}
                    margin={{
                        left: tickLeftMargin,
                        bottom: bottomMargin,
                        top: topMargin,
                        right: xMargin,
                    }}
                >
                    <CartesianGrid stroke="#f5f5f5" />
                    <XAxis
                        type="number"
                        {...commonAxisProps(fontSize)}
                        domain={[0, maxValue]}
                    />
                    <YAxis
                        {...commonAxisProps(fontSize)}
                        type="category"
                        dataKey="name"
                        tickFormatter={(value: string) =>
                            formatSingleLineText(value)
                        }
                    />
                    <Tooltip
                        wrapperStyle={{
                            zIndex: 9999,
                            pointerEvents: 'none',
                        }}
                        content={<CustomTooltipStacked />}
                    />
                    {/* Remove one of the duplicated <Tooltip /> */}
                    {[...vesselNames].map((vessel, idx) => (
                        <Bar
                            key={vessel}
                            dataKey={vessel}
                            name={vessel}
                            // barSize={barSize}
                            fill={
                                currentChartTheme[
                                    idx % currentChartTheme.length
                                ]
                            }
                            radius={[0, 4, 4, 0]}
                        >
                            {chartLabels && (
                                <LabelList
                                    dataKey={vessel}
                                    position="right"
                                    formatter={(val: number) => {
                                        if (
                                            val === 0 ||
                                            val === null ||
                                            val === undefined
                                        )
                                            return ''
                                        return chart_settings.chartValue ===
                                            'amountOfVessel'
                                            ? val
                                            : val?.toFixed(2)
                                    }}
                                    style={{
                                        fontSize: fontSize,
                                        pointerEvents: 'none',
                                        fill: '#909BAF',
                                    }}
                                />
                            )}
                        </Bar>
                    ))}
                </ComposedChart>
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
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pl-[4.1rem]">
                    <p className="text-center text-size-S 3k:text-size-MS whitespace-nowrap themes-text-yansen-gray-v4">
                        {chart_settings.xAxisLabel}
                    </p>
                </div>
            )}
        </div>
    )
}

export default GroupProgressChart
