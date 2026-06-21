import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import {
    Bar,
    BarChart,
    CartesianGrid,
    LabelList,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import { useResponsiveFontSize } from '../useResponsiveFontSize'
import Marquee from 'react-fast-marquee'
import {
    colorPaletteMain,
    getAllVesselNames,
    getMaxValue,
    getUniqueVessels,
    transformRawData,
    commonAxisProps,
    breakpoints,
    formatElipsisText,
} from '../chart.service'
import CustomTooltipStacked from '../components/tooltip/custom-tooltip-stacked'
import VesselMarquee from '../vessel-marquee'
import { useFormikContext } from 'formik'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import LoadingChart from '../loading-chart/loading-chart.component'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import { ChartContext } from '../chart.interface'
import { useEffect } from 'react'

const GroupColumnChart = ({
    barSize,
    sectionIdx,
    isLoading,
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
    const leftMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [0, 0, 5, 20],
    })
    const topMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [40, 40, 40, 60],
    })
    const bottomMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [15, 15, 15, 22],
    })
    const xMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [10, 10, 10, 18],
    })
    const vesselNames = getAllVesselNames(chart!)
    const transformedData = transformRawData(chart!)
    const vesselNameUnique = getUniqueVessels(chart!)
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
                        domain={[0, maxValue]}
                    />
                    <Tooltip
                        wrapperStyle={{
                            zIndex: 9999,
                            pointerEvents: 'none',
                        }}
                        content={<CustomTooltipStacked />}
                    />
                    <Tooltip />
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
                            radius={[4, 4, 0, 0]}
                        >
                            {chartLabels && (
                                <LabelList
                                    dataKey={vessel}
                                    position="top"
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

export default GroupColumnChart
