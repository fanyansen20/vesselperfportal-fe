import { useFormik } from 'formik'
import {
    chartStyleTranslateMap,
    chartTypeTranslateMap,
    chartValueTranslateMap,
    createChart,
    dashboardInitialValues,
} from './dashboard.static'
import {
    IChartSectionsData,
    IDashboardInitialValues,
    IUseDashboardService,
} from './dashboard.interface'
import { useEffect, useRef, useState } from 'react'
import { useModal } from 'loglines-component'
import { IFormSaveTemplate } from './component/modal/save-template.interface'
import {
    getTemplate,
    getTemplateChart,
    saveTemplate,
    submitDefaultTemplates,
} from 'repository/template.repository'
import { useSelector } from 'react-redux'
import { authAccessSelector } from 'pages/login/login.slice'
import { IAuth } from 'repository/interface/auth.interface'
import {
    IChartSaveTemplate,
    ITemplate,
} from 'repository/interface/template.interface'
import {
    mapListChartKpiType,
    mapTemplateToChartSections,
} from 'common/common.service'
import { IResponseData } from 'common/common.interface'
import { generateCostChartSectionsData } from './component/filter/filter.service'
import { generateKpiCostTypeOptions } from 'common/dropdown/dropdown.service'
import { useTranslation } from 'react-i18next'
import { getTheme } from 'repository/theme.repository'

export const useDashboardService = (): IUseDashboardService => {
    const { t } = useTranslation()

    // refs
    const dashboardChartRef = useRef<HTMLDivElement>(null)
    const modalSaveTemplate = useModal()
    const modalCancelConfirmation = useModal()

    // states
    const [heightDashboardChartClass, setHeightDashboardChartClass] =
        useState<string>('')
    // formik
    const formik = useFormik<IDashboardInitialValues>({
        initialValues: dashboardInitialValues(t),
        onSubmit: () => {},
    })
    const { values, setFieldValue } = formik
    const {
        chartSectionsData,
        listSectionsData,
        mode,
        dashboard_type,
        year: dashboardYear,
        maxOpexYear,
        chartThemesMenu,
        chartColorThemes,
        chartColorThemesBgClassNames,
        chartColorThemesBorderClassNames,
        customChartThemes,
    } = values
    const auth: IAuth = useSelector(authAccessSelector)
    const userId = auth?.data?.userId

    useEffect(() => {
        if (!auth.data?.email) {
            setFieldValue('resetableChartTemplate', false)
        }
    }, [auth.data?.email])

    useEffect(() => {
        const opexCharts = chartSectionsData.filter((chart) =>
            chart.value_type?.includes('NormActualOpex'),
        )
        if (opexCharts.length > 0)
            setFieldValue(
                'maxOpexYear',
                Math.max(
                    ...opexCharts.map((chart) =>
                        Number(chart.value_type?.replace('NormActualOpex', '')),
                    ),
                ),
            )
    }, [chartSectionsData])

    useEffect(() => {
        if (dashboard_type.name === 'Cost') {
            setFieldValue(
                'vesselKpiType.Cost',
                generateKpiCostTypeOptions(Number(dashboardYear), t),
            )
        } else {
            setFieldValue(
                'vesselKpiType.Cost',
                generateKpiCostTypeOptions(maxOpexYear, t),
            )
        }
    }, [dashboard_type.name, maxOpexYear])

    // useEffects
    useEffect(() => {
        if (dashboardChartRef.current) {
            let heightPerContent: number
            if (window.innerWidth < 768) {
                heightPerContent = 453
            } else if (window.innerWidth < 2880) {
                heightPerContent =
                    values.mode === 'editor'
                        ? (dashboardChartRef.current.offsetHeight - 65) / 2
                        : dashboardChartRef.current.offsetHeight / 2
            } else {
                heightPerContent =
                    values.mode === 'editor'
                        ? dashboardChartRef.current.offsetHeight / 2
                        : dashboardChartRef.current.offsetHeight / 2
            }

            setHeightDashboardChartClass(`${heightPerContent}px`)
        }
    }, [values.mode])

    useEffect(() => {
        const getUpdatedTheme = async () => {
            const updatedThemes = await getTheme()

            if (!updatedThemes?.data?.length) return

            updatedThemes.data.forEach((theme) => {
                // Updating chartThemesMenu
                for (const chartThemeKey in chartThemesMenu) {
                    chartThemesMenu[
                        chartThemeKey as keyof typeof chartThemesMenu
                    ].push({ label: theme.themeName, value: theme.themeName })
                }

                // Adding theme to chartColorThemes
                chartColorThemes[theme.themeName] = {
                    light: [
                        theme.color1,
                        theme.color2,
                        theme.color3,
                        theme.color4,
                        theme.color5,
                    ],
                    dark: [
                        theme.color1,
                        theme.color2,
                        theme.color3,
                        theme.color4,
                        theme.color5,
                    ],
                }

                // Adding theme to chartColorThemesBgClassNames
                chartColorThemesBgClassNames[theme.themeName] = [
                    `!bg-[${theme.color1}]`,
                    `!bg-[${theme.color2}]`,
                    `!bg-[${theme.color3}]`,
                    `!bg-[${theme.color4}]`,
                    `!bg-[${theme.color5}]`,
                ]

                // Adding theme to chartColorThemesBorderClassNames
                chartColorThemesBorderClassNames[theme.themeName] = [
                    `!border-s-[${theme.color1}]`,
                    `!border-s-[${theme.color2}]`,
                    `!border-s-[${theme.color3}]`,
                    `!border-s-[${theme.color4}]`,
                    `!border-s-[${theme.color5}]`,
                ]
            })

            await Promise.all([
                setFieldValue('chartThemesMenu', chartThemesMenu),
                setFieldValue('chartColorThemes', chartColorThemes),
                setFieldValue(
                    'chartColorThemesBgClassNames',
                    chartColorThemesBgClassNames,
                ),
                setFieldValue(
                    'chartColorThemesBorderClassNames',
                    chartColorThemesBorderClassNames,
                ),
                setFieldValue('customChartThemes', updatedThemes.data),
            ])
        }
        getUpdatedTheme()
    }, [])

    const mapChartSectionsToSaveTemplate = (
        chartSectionsData: IChartSectionsData[],
        // dashboardId: number,
    ): IChartSaveTemplate[] => {
        const generateKpiType = (kpiType: string) => {
            if (kpiType?.includes('NormActualOpex')) return 'NormActualOpex'

            return kpiType
        }
        const generateSpecificKpiTypeValue = (specificKpiType: string) => {
            if (specificKpiType?.includes('NormActualOpex'))
                return specificKpiType.replace('NormActualOpex', '')

            return undefined
        }

        const charts = chartSectionsData.map((section, idx) => {
            const themeItem = customChartThemes.find(
                (item) => item.themeName === section.chart_settings.theme,
            )

            return {
                id: dashboard_type.id === 0 ? 0 : section.idx,
                dashboardId: dashboard_type.id === 0 ? 0 : dashboard_type.id,
                kpiType: generateKpiType(section.value_type!),
                specificKpiTypeValue: generateSpecificKpiTypeValue(
                    section.value_type!,
                ),
                chartValue:
                    chartValueTranslateMap[section.chart_settings.chartValue],
                chartType:
                    chartStyleTranslateMap[section.chart_settings.style!],
                chartStyle:
                    chartTypeTranslateMap[section.chart_settings.style!],
                seriesType: section.chart_settings.seriesType,
                series: section.chart_settings.seriesValue ?? [],
                xAxisLabel: section.chart_settings.xAxisLabel,
                xAxisType: section.chart_settings.xAxisType,
                xAxisToggle: section.chart_settings.xAxisLabelSwitch ?? false,
                yAxisLabel: section.chart_settings.yAxisLabel,
                yAxisType: section.chart_settings.yAxisType,
                yAxisToggle: section.chart_settings.yAxisLabelSwitch ?? false,
                theme: section.chart_settings.theme,
                position: idx + 1,
                selectedData: section.chart_settings.selectedData ?? [],

                themeEntityId: Number(themeItem?.id ?? 0),

                themeDetails: {
                    id: Number(themeItem?.id ?? 0),
                    isGlobalDefault: true,
                    // isGlobalDefault: Boolean(themeItem?.isGlobalDefault),
                    themeName: themeItem?.themeName ?? '',
                    tag: themeItem?.tag ?? '',
                    color1: themeItem?.color1 ?? '#ffffff',
                    color2: themeItem?.color2 ?? '#ffffff',
                    color3: themeItem?.color3 ?? '#ffffff',
                    color4: themeItem?.color4 ?? '#ffffff',
                    color5: themeItem?.color5 ?? '#ffffff',
                },
            }
        })
        return [
            {
                id: dashboard_type.id === 0 ? 0 : listSectionsData.idx,
                dashboardId: dashboard_type.id === 0 ? 0 : dashboard_type.id,
                kpiType: generateKpiType(listSectionsData.value_type!),
                specificKpiTypeValue: generateSpecificKpiTypeValue(
                    listSectionsData.value_type!,
                ),
                chartValue: 'Score',
                chartType: 'Single',
                chartStyle: 'List',
                seriesType: null,
                series: [],
                xAxisLabel: 'Score Range',
                xAxisType: 'scoreRange',
                xAxisToggle: true,
                yAxisLabel: 'Amount of Vessel',
                yAxisType: 'amountOfVessel',
                yAxisToggle: true,
                theme: '',
                position: 0,
                selectedData: [],
                themeEntityId: charts?.[0].themeEntityId,
                themeDetails: charts?.[0].themeDetails,
            },
            ...charts,
        ]
    }

    const submitTemplate = async (payload?: IFormSaveTemplate) => {
        try {
            let response
            if (dashboard_type.id === 0 && payload) {
                response = await saveTemplate(
                    {
                        id: 0,
                        userId: userId!,
                        dashboardName: payload.template_name,
                        isActive: true,
                        charts: mapChartSectionsToSaveTemplate(
                            chartSectionsData,
                        ),
                    },
                    t,
                )
            } else {
                const payload = {
                    id: dashboard_type.id,
                    userId: userId!,
                    // dashboardName: dashboard_type.name,
                    isActive: true,
                    charts: mapChartSectionsToSaveTemplate(chartSectionsData),
                }
                response = await saveTemplate(payload, t)
            }
            setFieldValue('mode', 'view')
            modalSaveTemplate.closeModalHandling()
        } catch (err) {
            throw err
        } finally {
        }
    }

    const loadData = async (userId: number) => {
        try {
            let responseTemplate: IResponseData<ITemplate[]> | undefined

            responseTemplate = await getTemplate(userId)

            if (!responseTemplate) return

            if (responseTemplate.data.length === 0) {
                await submitDefaultTemplates({ userId })
                responseTemplate = await getTemplate(userId)
            }

            const activeTemplate = responseTemplate?.data.find(
                (item) => item.isActive === true,
            )

            const responseChart = await getTemplateChart(
                Number(activeTemplate?.id!),
            )

            if (!responseChart) return

            const chartSectionData = mapTemplateToChartSections(
                responseChart.data,
            )

            const MIN_CHART = 6

            let chartSectionDataModified =
                chartSectionData.length < MIN_CHART
                    ? [
                          ...chartSectionData,
                          ...createChart.slice(
                              chartSectionData.length,
                              MIN_CHART,
                          ),
                      ]
                    : chartSectionData

            chartSectionDataModified = chartSectionDataModified.map((item) => ({
                ...item,
            }))

            const listData = mapListChartKpiType(responseChart.data)

            setFieldValue(
                `chartSectionsData`,
                dashboard_type.name === 'Cost'
                    ? generateCostChartSectionsData(
                          chartSectionDataModified,
                          dashboardYear,
                      )
                    : chartSectionDataModified,
            )
            setFieldValue(
                'defaultChartSectionsData',
                dashboard_type.name === 'Cost'
                    ? generateCostChartSectionsData(
                          chartSectionDataModified,
                          dashboardYear,
                      )
                    : chartSectionDataModified,
            )
            setFieldValue(`listSectionsData`, listData)
            setFieldValue(`defaultListSectionsData`, listData)
            setFieldValue(`dashboard_type`, {
                name: responseChart.data.dashboardName,
                id: Number(responseChart.data.id),
            })
        } catch (e) {
            const errorMessage = typeof e !== 'string' ? 'Something wrong' : e
            console.error(errorMessage)
        }
    }

    useEffect(() => {
        if (mode === 'view') {
            loadData(userId!)
        }
    }, [mode, dashboard_type.id])

    const isDisable =
        !values?.listSectionsData?.value_type ||
        values?.chartSectionsData?.some((item) => !item?.value_type)

    const isAnyData =
        !!values?.listSectionsData?.value_type ||
        values?.chartSectionsData?.some((item) => !!item?.value_type)

    return {
        formik,
        // ref
        dashboardChartRef,

        // states
        heightDashboardChartClass,

        modalSaveTemplate,
        submitTemplate,
        isDisable,
        isAnyData,
        modalCancelConfirmation,
    }
}
