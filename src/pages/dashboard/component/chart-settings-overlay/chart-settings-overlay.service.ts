import { useEffect, useState } from 'react'
import {
    IChartSettingsForm,
    IChartSettingsOverlayProps,
} from './chart-settings-overlay.interface'
import { useFormik, useFormikContext } from 'formik'
import {
    ChartType,
    IDashboardInitialValues,
} from 'pages/dashboard/dashboard.interface'
import {
    allChartStyleMenu,
    averageChartStyleMenu,
    chartFallbackMap,
    chartStyleTypeDefault,
    overallChartStyleMenu,
    stackedOrGroupCharts,
} from './chart-settings-overlay.static'
import { getUserSeries, getVesselSeries } from 'repository/series.repository'
import { IDropdownItem } from 'loglines-component'
import { chartSettingsSchema } from './chart-settings-overlay.validation'
import { useTranslation } from 'react-i18next'

const useChartSettingsOverlay = (props: IChartSettingsOverlayProps) => {
    const { sectionIdx } = props
    const formikContext = useFormikContext<IDashboardInitialValues>()
    const {
        chartSectionsData,
        defaultChartSectionsData,
        filterTypeItems,
        filterItemSelected,
        filterValueSelected,
        dashboard_type,
        year,
        chartThemesMenu,
        chartColorThemes,
        chartColorThemesBgClassNames,
    } = formikContext.values
    const { chart_settings: chartSettings, value_type: kpiType } =
        chartSectionsData[sectionIdx]

    const { t, i18n } = useTranslation()

    const formik = useFormik<IChartSettingsForm>({
        initialValues: {
            ...chartSettings,
            // filterTypeItems,
        },
        validationSchema: chartSettingsSchema(t),
        onSubmit: (values) => {
            const prevSettings =
                formikContext.values.chartSectionsData[sectionIdx]
                    ?.chart_settings

            if (JSON.stringify(values) === JSON.stringify(prevSettings)) {
                handleToggleModal()
                return
            }

            const currentChartSectionsData = [...chartSectionsData]

            currentChartSectionsData[sectionIdx].isLoading = true
            formikContext.setFieldValue(
                'chartSectionsData',
                currentChartSectionsData,
            )
            formikContext.setFieldValue('resetableChartTemplate', true)

            setTimeout(() => {
                const updatedSections = [
                    ...formikContext.values.chartSectionsData,
                ]
                updatedSections[sectionIdx].chart_settings = values
                formikContext.setFieldValue(
                    'chartSectionsData',
                    updatedSections,
                )
                handleToggleModal()
            }, 0)
        },
    })
    const {
        values,
        setFieldValue,
        handleSubmit,
        setErrors,
        errors,
        touched,
        setValues,
    } = formik

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [seriesData, setSeriesData] = useState<IDropdownItem[]>()

    // useEffect(() => {
    //     setFieldValue('filterTypeItems', filterTypeItems)
    // }, [filterTypeItems])

    useEffect(() => {
        setValues({
            ...chartSettings,
            // filterTypeItems,
        })
    }, [chartSettings, dashboard_type.id, year])

    useEffect(() => {
        if (!seriesData?.length || !year) return

        const { style, chartValue } = chartSettings
        const isStackedOrGroup = stackedOrGroupCharts.includes(style!)
        const isAverageScore =
            chartValue === 'averageScore' && kpiType !== 'OverallKpi'

        if (
            isStackedOrGroup &&
            chartSettings.seriesType === values.seriesType
        ) {
            const selectedItems = seriesData.filter((item) =>
                values.seriesValue.includes(item.value.toString()),
            )

            formikContext.setFieldValue(
                `chartSectionsData[${sectionIdx}].chart_settings.seriesValue`,
                selectedItems.map((item) => item.value),
            )
        }

        if (
            isAverageScore &&
            chartSettings.yAxisType === values.yAxisType &&
            chartSettings.xAxisType === values.xAxisType
        ) {
            const selectedItems = seriesData.filter((item) =>
                values.selectedData.includes(item.value.toString()),
            )

            formikContext.setFieldValue(
                `chartSectionsData[${sectionIdx}].chart_settings.selectedData`,
                selectedItems.map((item) => item.value),
            )

            formikContext.setFieldValue(
                `chartSectionsData[${sectionIdx}].chart_settings.selectedDataLabel`,
                selectedItems.map((item) => item.label),
            )
        }
    }, [
        seriesData,
        kpiType,
        sectionIdx,
        year,
        filterValueSelected,
        defaultChartSectionsData,
    ])

    const handleToggleModal = (): void => {
        setIsModalOpen((prevState) => {
            const nextState = !prevState
            if (nextState) {
                formik.resetForm({ values: chartSettings })
            }
            return nextState
        })
    }

    const isVerticalChart = values.type === 'progress'
    const isPieChart = values.type === 'pie'
    const handleChangeChartType = (chartType: ChartType): void => {
        setFieldValue('type', chartType)
        setFieldValue('style', chartStyleTypeDefault[chartType])
        setFieldValue('seriesType', '')
        setFieldValue('seriesValue', [])
        const isVerticalChartChange = chartType === 'progress'

        if (kpiTypeChart === 'overall') {
            if (!isVerticalChartChange) {
                setFieldValue('yAxisType', 'averageScore')
                setFieldValue('yAxisLabel', 'Average Score')
                setFieldValue('xAxisType', 'vesselKpis')
                setFieldValue('xAxisLabel', 'Vessel KPIs')
                setFieldValue('chartValue', 'averageScore')
            } else if (isVerticalChartChange) {
                setFieldValue('yAxisLabel', 'Vessel KPIs')
                setFieldValue('yAxisType', 'vesselKpis')
                setFieldValue('xAxisType', 'averageScore')
                setFieldValue('xAxisLabel', 'Average Score')
                setFieldValue('chartValue', 'averageScore')
            }
        } else if (kpiTypeChart === 'kpi') {
            if (values.chartValue === 'amountOfVessel') {
                if (isVerticalChartChange) {
                    setFieldValue('xAxisType', 'amountOfVessel')
                    setFieldValue('xAxisLabel', 'Amount of Vessel')
                    setFieldValue('yAxisType', 'scoreRange')
                    setFieldValue('yAxisLabel', 'Score Range')
                } else {
                    setFieldValue('yAxisType', 'amountOfVessel')
                    setFieldValue('yAxisLabel', 'Amount of Vessel')
                    setFieldValue('xAxisType', 'scoreRange')
                    setFieldValue('xAxisLabel', 'Score Range')
                }
            } else if (values.chartValue === 'averageScore') {
                if (isVerticalChartChange) {
                    if (isVerticalChart === isVerticalChartChange) {
                        setFieldValue('xAxisType', 'averageScore')
                        setFieldValue('xAxisLabel', 'Average Score')
                    } else {
                        setFieldValue('yAxisType', values.xAxisType)
                        setFieldValue('yAxisLabel', values.xAxisLabel)
                        setFieldValue('xAxisType', 'averageScore')
                        setFieldValue('xAxisLabel', 'Average Score')
                    }
                } else if (!isVerticalChartChange) {
                    if (isVerticalChart === isVerticalChartChange) {
                        setFieldValue('yAxisType', 'averageScore')
                        setFieldValue('yAxisLabel', 'Average Score')
                    } else {
                        setFieldValue('xAxisType', values.yAxisType)
                        setFieldValue('xAxisLabel', values.yAxisLabel)
                        setFieldValue('yAxisType', 'averageScore')
                        setFieldValue('yAxisLabel', 'Average Score')
                    }
                }
            }
        }

        setErrors({})
    }

    const handleApplySettings = (): void => {
        handleSubmit()
    }

    const handleCloseModal = (): void => {
        // setFieldValue('filterTypeItems', filterTypeItems, false)
        handleToggleModal()
    }

    // function refetchSeriesData() {
    //     const currentChartSectionsData = [...chartSectionsData]
    //     currentChartSectionsData[sectionIdx].chart_settings.seriesValue =
    //         seriesData
    //             ?.filter((option) =>
    //                 values.seriesValue.includes(option?.value?.toString()),
    //             )
    //             .map((option) => option.value as string) || []
    //     formikContext.setFieldValue(
    //         'chartSectionsData',
    //         currentChartSectionsData,
    //     )
    // }
    // useEffect(() => {
    //     if (chartSectionsData[sectionIdx].chart) {
    //         if (values.chartValue === 'averageScore') {
    //             if (!isVerticalChart && values.xAxisType) {
    //                 refetchSeriesData()
    //             } else if (isVerticalChart && values.yAxisType) {
    //                 refetchSeriesData()
    //             }
    //         } else {
    //             refetchSeriesData()
    //         }
    //     }
    // }, [filterValueSelected, seriesData, values.xAxisType, values.yAxisType])

    const fetchSeriesData = async (type: string) => {
        const typeMap = {
            fleetGroup: {
                type: 'FleetGroup',
                key: 'VesselFleetGroup',
                value: filterValueSelected.fleetGroup,
            },
            vesselType: {
                type: 'VesselType',
                key: 'VesselType',
                value: filterValueSelected.vesselType,
            },
            vesselName: {
                type: 'VesselName',
                key: 'VesselId',
                value: filterValueSelected.vesselName,
            },
            shipyard: {
                type: 'Shipyard',
                key: 'VesselShipyard',
                value: filterValueSelected.shipyard,
            },
            sisterGroup: {
                type: 'SisterVessel',
                key: 'SisterVessel',
                value: filterValueSelected.sisterGroup,
            },
            year: {
                type: 'Year',
                key: 'Year',
                value: [year],
            },
        }

        const selected = typeMap[type as keyof typeof typeMap]

        try {
            if (type === 'vesselManager' || type === 'superintendent') {
                const data = await getUserSeries({
                    type:
                        type === 'vesselManager' ? 'Manager' : 'Superintendent',
                    VesselFleetGroup: filterValueSelected.fleetGroup,
                    SisterVessel: filterValueSelected.sisterGroup,
                    VesselId: filterValueSelected.vesselName,
                    VesselManager: filterValueSelected.vesselManager,
                    VesselShipyard: filterValueSelected.shipyard,
                    VesselSuperintendent: filterValueSelected.superintendent,
                })

                setSeriesData(data?.data ?? [])
            } else if (selected?.value) {
                const data = await getVesselSeries({
                    type: selected.type,
                    [selected.key]: selected.value,
                    VesselFleetGroup: filterValueSelected.fleetGroup,
                    SisterVessel: filterValueSelected.sisterGroup,
                    VesselId: filterValueSelected.vesselName,
                    VesselManager: filterValueSelected.vesselManager,
                    VesselShipyard: filterValueSelected.shipyard,
                    VesselSuperintendent: filterValueSelected.superintendent,
                    VesselType: filterValueSelected.vesselType,
                    year: Number(year),
                })

                setSeriesData(data?.data ?? [])
            } else {
                setSeriesData([])
            }
        } catch (err) {
            console.error('Failed to fetch series data:', err)
            setSeriesData([])
        }
    }

    useEffect(() => {
        if (values.chartValue === 'averageScore') {
            !isVerticalChart
                ? fetchSeriesData(values.xAxisType)
                : fetchSeriesData(values.yAxisType)
        } else {
            fetchSeriesData(values.seriesType)
        }
    }, [
        filterValueSelected,
        values.seriesType,
        values.xAxisType,
        values.yAxisType,
        year,
    ])

    const handleResetSettings = () => {
        formik.setValues({
            ...defaultChartSectionsData[sectionIdx]?.chart_settings,
        })
        setErrors({})
    }

    const isInitialState =
        JSON.stringify(formik.values) ===
        JSON.stringify({
            ...defaultChartSectionsData[sectionIdx]?.chart_settings,
        })

    const kpiTypeChart = kpiType === 'OverallKpi' ? 'overall' : 'kpi'

    const chartStyleMenu =
        values.chartValue === 'averageScore'
            ? averageChartStyleMenu
            : kpiTypeChart === 'kpi'
              ? allChartStyleMenu
              : overallChartStyleMenu

    const handleChartStyleChange = (value: string) => {
        const newValue = stackedOrGroupCharts.includes(value)
            ? chartFallbackMap[value]
            : value

        return newValue
    }

    return {
        formik,
        values,
        setFieldValue,
        handleSubmit,
        isModalOpen,
        filterTypeItems,
        filterItemSelected,
        handleCloseModal,
        handleToggleModal,
        handleApplySettings,
        handleChangeChartType,
        seriesData,
        errors,
        setErrors,
        handleResetSettings,
        isInitialState,
        kpiTypeChart,
        chartStyleMenu,
        isVerticalChart,
        handleChartStyleChange,
        stackedOrGroupCharts,
        touched,
        t,
        isPieChart,
        i18n,
        chartThemesMenu,
        chartColorThemes,
        chartColorThemesBgClassNames,
    }
}

export default useChartSettingsOverlay
