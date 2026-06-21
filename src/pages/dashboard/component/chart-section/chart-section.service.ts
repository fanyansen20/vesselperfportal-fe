import { useFormikContext } from 'formik'
import {
    DashboardFilter,
    IChartSettings,
    IDashboardInitialValues,
} from 'pages/dashboard/dashboard.interface'
import { useEffect, useMemo } from 'react'
import { getChart } from 'repository/chart.repository'
import debounce from 'lodash/debounce'
import { filterTranslateMap } from 'common/common.service'
import { IDropdownItem } from 'loglines-component'
import { chartTypeMap } from './chart-section.static'

const useChartSection = (sectionIdx: number) => {
    const { values, setFieldValue } =
        useFormikContext<IDashboardInitialValues>()
    const {
        chartSectionsData,
        dashboard_type,
        vesselKpiType,
        filterValueSelected,
        mode,
        customChartThemes,
    } = values

    const debounceTime: number = 1200

    // Tentukan tipe section: dinamis (all) atau statis (cost)
    let currentSectionData = chartSectionsData[sectionIdx]
    const kpiType = currentSectionData.value_type

    const { chart_settings } = currentSectionData

    const year = values.year
    const isVerticalChart = chart_settings.type === 'progress'

    const seriesTypeMap: Record<string, string> = {
        vesselName: 'VesselName',
        vesselType: 'VesselType',
        fleetGroup: 'FleetGroup',
        shipyard: 'Shipyard',
        vesselManager: 'Manager',
        superintendent: 'Superintendent',
        sisterGroup: 'SisterVessel',
        year: 'Year',
    }

    const getDetailChart = async ({
        kpiType,
        spesificKpiTypeValue,
        year,
        filterValueSelected,
        chartSettings,
    }: {
        kpiType: string
        spesificKpiTypeValue?: string
        year: string
        filterValueSelected: Record<DashboardFilter, string[]>
        chartSettings: IChartSettings
    }) => {
        const {
            fleetGroup,
            vesselName,
            vesselType: vesselTypeSelected,
            vesselManager,
            shipyard,
            superintendent,
            sisterGroup,
        } = filterValueSelected

        const {
            seriesType,
            seriesValue,
            theme,
            style,
            chartValue,
            xAxisType,
            yAxisType,
            selectedData,
            type,
        } = chartSettings
        const SeriesType = seriesTypeMap[seriesType] || undefined
        const Series = seriesValue.length ? seriesValue : undefined
        const Theme = theme || undefined
        const ChartType =
            chartTypeMap[style!] === 'Stacked' ? 'Stacked' : 'Single'

        try {
            if (ChartType === 'Stacked') {
                if (!chart_settings.seriesValue.length) {
                    return
                }
            }

            if (chartValue === 'averageScore' && kpiType !== 'OverallKpi') {
                if (!chart_settings.selectedData.length) {
                    return
                }
            }

            setFieldValue(`chartSectionsData[${sectionIdx}].isLoading`, true)
            const isVerticalChart = type === 'progress'
            let response
            response = await getChart(
                {
                    KpiType: kpiType,
                    SpesificKpiTypeValue: spesificKpiTypeValue,
                    Year: year,
                    VesselType: vesselTypeSelected,
                    VesselManager: vesselManager,
                    VesselSuperintendent: superintendent,
                    VesselShipyard: shipyard,
                    VesselFleetGroup: fleetGroup,
                    SisterVessel: sisterGroup,
                    VesselId: vesselName,
                    SeriesType,
                    Series: seriesValue,
                    Theme,
                    ChartType,
                    ChartValue:
                        chartValue === 'averageScore' ? 'Average' : 'Score',
                    XAxisType:
                        chartValue === 'averageScore'
                            ? !isVerticalChart
                                ? filterTranslateMap[xAxisType]
                                : filterTranslateMap[yAxisType]
                            : undefined,
                    XAxisSelected:
                        chartValue === 'averageScore'
                            ? !isVerticalChart
                                ? selectedData
                                : selectedData
                            : undefined,
                },
                true,
            )

            if (response) {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart`,
                    response.data,
                )
            } else {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart`,
                    undefined,
                )
            }
        } catch (error) {
            console.error('Error fetching chart data:', error)
        } finally {
            setFieldValue(`chartSectionsData[${sectionIdx}].isLoading`, false)
        }
    }

    // loading without debounce effect
    useEffect(() => {
        setFieldValue(`chartSectionsData[${sectionIdx}].isLoading`, true)

        const timer = setTimeout(() => {
            setFieldValue(`chartSectionsData[${sectionIdx}].isLoading`, false)
        }, 7000)

        return () => clearTimeout(timer)
    }, [kpiType, dashboard_type.id, year, filterValueSelected, chart_settings])

    // Fungsi fetch data dengan logic normOpex
    const fetchChartData = () => {
        if (!kpiType) return
        const normOpex = 'NormActualOpex'
        const kpiTypeValue = kpiType?.includes(normOpex) ? normOpex : kpiType
        const spesificKpiTypeValue = kpiType?.includes(normOpex)
            ? kpiType?.replace(normOpex, '')
            : undefined

        getDetailChart({
            kpiType: kpiTypeValue,
            spesificKpiTypeValue,
            year,
            filterValueSelected,
            chartSettings: chart_settings,
        })
    }

    // Debounce fetch saat filter/input berubah
    const debouncedFetch = useMemo(
        () => debounce(fetchChartData, debounceTime),
        [
            dashboard_type.id,
            kpiType,
            year,
            filterValueSelected,
            // seriesType,
            // // seriesValue,
            // chartValue,
            // xAxisType,
            // selectedData,
            chart_settings,
        ],
    )

    useEffect(() => {
        debouncedFetch()
        return () => debouncedFetch.cancel()
    }, [debouncedFetch])

    // Polling setiap 5 detik
    useEffect(() => {
        const interval = setInterval(
            () => {
                fetchChartData()
            },
            60 * 60 * 1000,
        )

        return () => clearInterval(interval)
    }, [kpiType])

    const kpiTypeChart = kpiType === 'OverallKpi' ? 'overall' : 'kpi'

    useEffect(() => {
        if (kpiTypeChart === 'overall') {
            if (!isVerticalChart) {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisType`,
                    'averageScore',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisLabel`,
                    'Average Score',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisType`,
                    'vesselKpis',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisLabel`,
                    'Vessel KPIs',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.chartValue`,
                    'averageScore',
                )
            } else {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisLabel`,
                    'Vessel KPIs',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisType`,
                    'vesselKpis',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisType`,
                    'averageScore',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisLabel`,
                    'Average Score',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.chartValue`,
                    'averageScore',
                )
            }
        }
    }, [currentSectionData.value_type])

    const onChangeKpiType = (
        selectedOption:
            | IDropdownItem<undefined>
            | IDropdownItem<undefined>[]
            | undefined,
    ) => {
        const currentSelectedOption = selectedOption as IDropdownItem<undefined>
        const selectedOptionValue = currentSelectedOption?.value

        setFieldValue('resetableChartTemplate', mode !== 'editor')

        if (
            chartSectionsData[sectionIdx].value_type === 'OverallKpi' &&
            selectedOptionValue !== 'OverallKpi'
        ) {
            if (isVerticalChart) {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisType`,
                    'amountOfVessel',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisLabel`,
                    'Amount of Vessel',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisType`,
                    'scoreRange',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisLabel`,
                    'Score Range',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.chartValue`,
                    'amountOfVessel',
                )
            } else {
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisType`,
                    'amountOfVessel',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.yAxisLabel`,
                    'Amount of Vessel',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisType`,
                    'scoreRange',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.xAxisLabel`,
                    'Score Range',
                )
                setFieldValue(
                    `chartSectionsData[${sectionIdx}].chart_settings.chartValue`,
                    'amountOfVessel',
                )
            }
        }

        setFieldValue(
            `chartSectionsData[${sectionIdx}].value_type`,
            selectedOptionValue,
        )
    }

    return {
        setFieldValue,
        chartSectionsData,
        vesselKpiType,
        dashboard_type,
        formikContextValue: values,
        kpiTypeChart,
        onChangeKpiType,
        mode,
        kpiType,
    }
}

export default useChartSection
