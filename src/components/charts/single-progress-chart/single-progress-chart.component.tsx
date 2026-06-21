import { useFormikContext } from 'formik'
import { IChartSection } from 'pages/dashboard/component/chart-section/chart-section.interface'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    Text,
    LabelList,
} from 'recharts'
import { useResponsiveFontSize } from '../useResponsiveFontSize'
import CustomTooltip from '../components/tooltip/custom-tooltip'
import LoadingChart from '../loading-chart/loading-chart.component'
import {
    formatChartDataSingle,
    ranges1,
    commonAxisProps,
    colors,
    breakpoints,
    rangesOverall,
    formatChartDataDynamic,
    calculateLeftMargin,
    formatSingleLineText,
    colorPalette,
    getMaxValue,
} from '../chart.service'
import CustomTooltipOverallKpi from '../components/tooltip/custom-tooltip-overall-index'
import CustomTooltipAverage from '../components/tooltip/custom-tooltip-average'
import { ChartContext, IFormattedData } from '../chart.interface'
import { useSelector } from 'react-redux'
import { currentThemeSelector } from 'config/config.slice'
import VesselMarquee from '../vessel-marquee'
import { useEffect } from 'react'

export const CustomYAxisTick = ({
    x,
    y,
    payload,
    fontSize,
    fill,
    kpiTypeChart,
}: Record<string, any>) => {
    if (payload && payload.value) {
        return (
            <Text
                fill={fill}
                fontSize={fontSize}
                x={x}
                y={y}
                textAnchor={kpiTypeChart === 'overall' ? 'end' : 'middle'}
                verticalAnchor="middle"
            >
                {payload.value}
            </Text>
        )
    }
    return null
}

const SingleProgressChart = ({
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
    const ranges = kpiTypeChart === 'overall' ? rangesOverall : ranges1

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
    let formattedData: IFormattedData[] | undefined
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
            ?.slice()
            .reverse()
    }

    const margin = calculateLeftMargin(formattedData)

    const fontSize = useResponsiveFontSize({
        breakpoints,
        sizes: [12, 12, 12, 16],
    })
    const tickOverallLeftMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [32, 32, 32, 32],
    })
    const bottomMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [15, 15, 15, 22],
    })
    const xMargin = useResponsiveFontSize({
        breakpoints,
        sizes: [36, 36, 36, 48],
    })

    const tickLeftMargin =
        kpiTypeChart === 'kpi' && chart_settings.chartValue === 'amountOfVessel'
            ? xMargin
            : tickOverallLeftMargin

    const label =
        chart_settings.style !== 'single_progress'
            ? chart_settings.xAxisLabel
            : chart_settings.yAxisLabel

    const maxValue =
        chart_settings.chartValue === 'averageScore'
            ? [0, 10]
            : [0, getMaxValue(chart!)]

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
                        <BarChart
                            data={formattedData}
                            layout="vertical"
                            margin={{
                                left: margin,
                                bottom: bottomMargin,
                                top:
                                    chart_settings.chartValue === 'averageScore'
                                        ? 40
                                        : 20,
                                right: xMargin,
                            }}
                        >
                            <XAxis
                                {...commonAxisProps(fontSize)}
                                type="number"
                                tickFormatter={(value: number) =>
                                    kpiTypeChart === 'kpi' &&
                                    chart_settings.chartValue ===
                                        'amountOfVessel'
                                        ? String(value)
                                        : value?.toFixed(2)
                                }
                                domain={maxValue}
                                ticks={ticks}
                            />
                            <YAxis
                                {...commonAxisProps(fontSize)}
                                type="category"
                                dataKey="name"
                                tickFormatter={(value: string) =>
                                    formatSingleLineText(value)
                                }
                                width={
                                    window.innerWidth! >= 2880 ? 80 : undefined
                                }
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
                            <Bar
                                dataKey="value"
                                // barSize={barSize}
                                radius={[0, 4, 4, 0]}
                            >
                                {formattedData?.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry?.fill}
                                    />
                                ))}
                                {chartLabels && (
                                    <LabelList
                                        dataKey="value"
                                        position="right"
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
                            </Bar>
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
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pl-[4.1rem]">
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

export default SingleProgressChart
