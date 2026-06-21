import { useFormikContext } from 'formik'
import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import {
    AreaChart as AreaChartUI,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    Area,
    LabelList,
} from 'recharts'
import { useResponsiveFontSize } from '../useResponsiveFontSize'
import CustomTooltip from '../components/tooltip/custom-tooltip'
import LoadingChart from '../loading-chart/loading-chart.component'
import {
    breakpoints,
    colorPalette,
    colors,
    commonAxisProps,
    formatChartDataDynamic,
    formatChartDataSingle,
    formatElipsisText,
    rangesLine,
    rangesOverall,
} from '../chart.service'
import CustomTooltipOverallKpi from '../components/tooltip/custom-tooltip-overall-index'
import CustomTooltipAverage from '../components/tooltip/custom-tooltip-average'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import VesselMarquee from '../vessel-marquee'
import { ChartContext, IFormattedData } from '../chart.interface'
import { useEffect } from 'react'

const LineAreaChart = ({
    barSize,
    sectionIdx,
    isLoading,
    kpiTypeChart,
    chartLabels,
}: IChartSection) => {
    const { values } = useFormikContext<ChartContext>()
    const { chartSectionsData, chartColorThemes } = values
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

    const currentChartTheme =
        chartColorThemes?.[
            (values?.chartTheme?.name ||
                chart_settings.theme) as keyof typeof chartColorThemes
        ]?.[currentTheme]

    const ranges = kpiTypeChart === 'overall' ? rangesOverall : rangesLine
    const chartValue = chart_settings.chartValue
    const extraWidth =
        chartValue === 'averageScore' || kpiTypeChart === 'overall'

    const formattedRanges = currentChartTheme
        ? ranges.map((range, idx) => ({
              ...range,
              fill: currentChartTheme[idx],
          }))
        : ranges.map((range, idx) => ({
              ...range,
              fill: colorPalette[currentTheme][idx],
          }))

    let vesselNames: string[] = []
    let fillColors: string[] = []
    let formattedData: IFormattedData[]
    if (chart_settings.chartValue === 'averageScore') {
        formattedData = formatChartDataDynamic(chart!, {
            kpiTypeChart,
            chartSettings: chart_settings,
            chart: chart,
            ranges: formattedRanges,
            currentTheme,
        })
        vesselNames = Array.isArray(formattedData)
            ? formattedData
                  .map((item) => String(item.name ?? ''))
                  .filter(Boolean)
            : []
        fillColors = Array.isArray(formattedData)
            ? formattedData
                  .map((item) => String(item.fill ?? ''))
                  .filter(Boolean)
            : []
    } else {
        formattedData = formatChartDataSingle(
            chart!,
            formattedRanges,
            kpiTypeChart!,
        )
    }

    const defaultStrokeColor = {
        light: '#1f4b99',
        dark: '#3881C9',
    }

    const currentStrokeColor = currentChartTheme?.length
        ? currentChartTheme[currentChartTheme.length - 1]
        : defaultStrokeColor[currentTheme]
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
    const axisPadding = useResponsiveFontSize({
        breakpoints,
        sizes: [16, 25, 30, 35],
    })

    const label =
        chart_settings.style !== 'single_progress'
            ? chart_settings.xAxisLabel
            : chart_settings.yAxisLabel

    const maxValue =
        chart_settings.chartValue === 'averageScore' ? [0, 10] : undefined
    const ticks =
        chart_settings.chartValue === 'averageScore'
            ? [0, 2, 4, 6, 8, 10]
            : undefined

    return (
        <div className="w-full h-full relative">
            {isLoading ? (
                <LoadingChart />
            ) : (
                <>
                    {chart_settings.chartValue === 'averageScore' && (
                        <VesselMarquee
                            vesselNameUnique={vesselNames}
                            colorPaletteMain={fillColors}
                        />
                    )}
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChartUI
                            data={formattedData}
                            margin={{
                                bottom: bottomMargin,
                                right: xMargin,
                                left: xMargin,
                                top:
                                    chart_settings.chartValue === 'averageScore'
                                        ? 40
                                        : 20,
                            }}
                        >
                            <XAxis
                                {...commonAxisProps(fontSize)}
                                dataKey="name"
                                tick={{
                                    ...commonAxisProps(fontSize).tick,
                                }}
                                padding={{
                                    left: axisPadding,
                                    right: axisPadding,
                                }}
                                tickFormatter={(value: string) =>
                                    formatElipsisText(
                                        value,
                                        formattedData?.length!,
                                    )
                                }
                            />

                            <YAxis
                                {...commonAxisProps(fontSize)}
                                tickFormatter={(value: number) =>
                                    kpiTypeChart === 'kpi' &&
                                    chart_settings.chartValue ===
                                        'amountOfVessel'
                                        ? String(value)
                                        : value?.toFixed(2)
                                }
                                width={extraWidth ? 70 : undefined}
                                domain={maxValue}
                                ticks={ticks}
                            />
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
                            <Area
                                type="linear"
                                dataKey="value"
                                stroke={currentStrokeColor}
                                fill={currentChartTheme?.[0]}
                                strokeWidth={2}
                                dot={(props) => {
                                    const { cx, cy, index } = props
                                    const fillColor =
                                        chart_settings.chartValue ===
                                        'averageScore'
                                            ? Array.isArray(formattedData) &&
                                              formattedData[index]?.fill
                                                ? formattedData[index].fill
                                                : currentStrokeColor
                                            : currentStrokeColor
                                    return (
                                        <circle
                                            cx={cx}
                                            cy={cy}
                                            r={4}
                                            fill={fillColor}
                                        />
                                    )
                                }}
                                activeDot={(props: any) => {
                                    const { cx, cy, index } = props
                                    const fillColor =
                                        chart_settings.chartValue ===
                                        'averageScore'
                                            ? Array.isArray(formattedData) &&
                                              formattedData[index]?.fill
                                                ? formattedData[index].fill
                                                : currentStrokeColor
                                            : currentStrokeColor
                                    return (
                                        <circle
                                            cx={cx}
                                            cy={cy}
                                            r={6}
                                            fill={fillColor}
                                            stroke={fillColor}
                                        />
                                    )
                                }}
                            >
                                {chartLabels && (
                                    <LabelList
                                        dataKey="value"
                                        position="top"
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
                                )}
                            </Area>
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
                </>
            )}
        </div>
    )
}
export default LineAreaChart
