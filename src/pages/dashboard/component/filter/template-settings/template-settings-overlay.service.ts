import { useEffect, useState } from 'react'
import { useFormikContext } from 'formik'
import {
    IChartSectionsData,
    IDashboardInitialValues,
} from 'pages/dashboard/dashboard.interface'
import { useModal, useOverlay } from 'loglines-component'
import { IAuth } from 'repository/interface/auth.interface'
import { useSelector } from 'react-redux'
import { authAccessSelector } from 'pages/login/login.slice'
import {
    duplicateTemplate,
    getTemplate,
    getTemplateChart,
    updateTemplate,
} from 'repository/template.repository'
import { ITemplate } from 'repository/interface/template.interface'
import { createChart } from 'pages/dashboard/dashboard.static'
import { listSectionsData as listSectionDataStatic } from 'pages/dashboard/dashboard.static'
import {
    errorAxiosToast,
    mapListChartKpiType,
    mapTemplateToChartSections,
} from 'common/common.service'
import { useTranslation } from 'react-i18next'
import { setDashboardType } from 'pages/dashboard/dashboard.slice'
import { useAppDispatch } from 'store'

const useTemplateSettingsOverlay = () => {
    const { t } = useTranslation()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [openMenuId, setOpenMenuId] = useState<string | null>(null)
    const [template, setTemplate] = useState<ITemplate[]>()
    const [menuId, setMenuId] = useState<string | null>(null)
    const [activeTemplate, setActiveTemplate] = useState<ITemplate>()
    const [initialChartTemplate, setInitialChartTemplate] =
        useState<IChartSectionsData[]>()
    const [initialListTemplate, setInitialListTemplate] = useState<string>()
    const [actionName, setActionName] = useState<
        'duplicate' | 'rename' | 'delete' | null
    >(null)

    const settingOptionOverlay = useOverlay()
    const modalConfrimReset = useModal()
    const modalDuplicate = useModal()
    const [loading, setLoading] = useState<boolean>(false)
    const auth: IAuth = useSelector(authAccessSelector)
    const userId = auth?.data?.userId
    const dispatch = useAppDispatch()

    const handleToggleModal = (): void => {
        setIsModalOpen((prevState) => !prevState)
    }

    const handleCloseModal = (): void => {
        handleToggleModal()
    }

    const handleSelectTemplate = (value: ITemplate) => {
        setActiveTemplate(value)
    }
    const handleOptionClick = (id: string) => {
        setOpenMenuId((prev) => (prev === id ? null : id))
        setMenuId(id)
    }

    const getTemplateMenu = (template: ITemplate) => {
        const isDefault = template.tag === 'Default'
        const isActive = template.isActive

        return [
            {
                label: t('button.duplicate'),
                onClick: handleDuplicate,
                disabled: false,
            },
            {
                label: t('button.edit'),
                onClick: handleEdit,
                disabled: isDefault,
            },
            {
                label: t('button.rename'),
                onClick: handleRename,
                disabled: isDefault,
            },
            {
                label: t('button.delete'),
                onClick: handleDelete,
                disabled: isDefault || isActive,
            },
        ]
    }

    const loadCharts = async (id: number) => {
        try {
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
            // console.log(chartSectionData)
            setFieldValue('mode', 'editor')
            setFieldValue(`chartSectionsData`, chartSectionDataModified)
            setFieldValue('defaultChartSectionsData', chartSectionDataModified)
            setFieldValue(`listSectionsData`, listData)
            setFieldValue('defaultListSectionsData', listData)
            setFieldValue(`dashboard_type`, {
                name: responseChart.data.dashboardName,
                id: responseChart.data.id,
            })
        } catch (e) {
            const errorMessage = typeof e !== 'string' ? 'Something wrong' : e
            console.error(errorMessage)
        }
    }

    // Contoh handler function
    const handleDuplicate = async (id: string) => {
        setOpenMenuId(null)

        await duplicateTemplate(
            {
                dashboardId: Number(openMenuId),
            },
            t,
        )
        loadData(userId!)

        // setActionName('duplicate')
        // modalDuplicate.openModalHandling()
    }
    const handleEdit = (id: string) => {
        loadCharts(Number(id))

        setOpenMenuId(null)
        setIsModalOpen(false)
    }
    const handleRename = (id: string) => {
        setOpenMenuId(null)
        setActionName('rename')
        modalDuplicate.openModalHandling()
    }
    const handleDelete = (id: string) => {
        setOpenMenuId(null)
        setActionName('delete')
        modalDuplicate.openModalHandling()
    }

    const { values, setFieldValue } =
        useFormikContext<IDashboardInitialValues>()
    const {
        mode,
        chartSectionsData,
        dashboard_type,
        listSectionsData,
        resetableChartTemplate,
        defaultChartSectionsData,
        defaultListSectionsData,
    } = values

    const loadData = async (userId: number) => {
        try {
            setLoading(true)
            const response = await getTemplate(userId)

            if (!response) {
                setLoading(false)
                return
            }

            const activeTemp = response?.data.find(
                (item) => item.isActive === true,
            )
            setActiveTemplate(activeTemp)

            setTemplate([...response?.data])
            setLoading(false)
        } catch (e) {
            setLoading(false)
            const errorMessage = typeof e !== 'string' ? 'Something wrong' : e
            console.error(errorMessage)
        }
    }

    useEffect(() => {
        loadData(userId!)
    }, [isModalOpen])

    useEffect(() => {
        dispatch(
            setDashboardType({
                name: values.dashboard_type.name,
                id: values.dashboard_type.id,
                mode: values.mode,
            }),
        )
    }, [values.dashboard_type, values.mode])

    const handleCreateTemplate = (): void => {
        setFieldValue(`dashboard_type`, {
            name: 'null',
            id: 0,
        })

        setFieldValue('mode', 'editor')
        setFieldValue(`chartSectionsData`, createChart)
        setFieldValue(`listSectionsData`, listSectionDataStatic)
        handleCloseModal()
    }

    const handleUseTemplate = async () => {
        try {
            setFieldValue('resetableChartTemplate', false)

            await updateTemplate(
                {
                    id: Number(activeTemplate?.id),
                    isActive: true,
                    userId: userId!,
                },
                t,
            )

            // const responseChart = await getTemplateChart(
            //     Number(activeTemplate?.id!),
            // )
            // if (!responseChart) return

            // const chartSectionData = mapTemplateToChartSections(responseChart.data)
            // const listData = mapListChartKpiType(responseChart.data)
            // setFieldValue(`chartSectionsData`, chartSectionData)
            // setFieldValue(`listSectionsData.value_type`, listData)

            setFieldValue(`dashboard_type`, {
                name: activeTemplate?.dashboardName,
                id: activeTemplate?.id,
            })

            handleCloseModal()
        } catch (error: any) {
            errorAxiosToast(error, {
                header: 'Failed Update',
                message: 'Failed to update template',
            })
        }
    }

    const resetChartSettings = () => {
        const updatedData = values.chartSectionsData.map((chart, idx) => ({
            ...chart,
            value_type: defaultChartSectionsData?.[idx]?.value_type,
            chart_settings: defaultChartSectionsData?.[idx]?.chart_settings,
        }))
        setFieldValue('chartSectionsData', updatedData)
        setFieldValue(
            'listSectionsData.value_type',
            defaultListSectionsData?.value_type,
        )
        setFieldValue('resetableChartTemplate', false)

        modalConfrimReset.closeModalHandling()
    }

    const isResetDisabled = (() => {
        const isChartSame = values.chartSectionsData.every((chart, idx) => {
            const resetChart = initialChartTemplate?.[idx]
            if (!resetChart) return true

            return (
                chart?.value_type === resetChart?.value_type &&
                JSON.stringify(chart.chart_settings) ===
                    JSON.stringify(resetChart.chart_settings)
            )
        })

        const isListSame =
            values.listSectionsData?.value_type === initialListTemplate

        return isListSame && isChartSame
    })()

    useEffect(() => {
        setInitialChartTemplate(chartSectionsData)
        setInitialListTemplate(listSectionsData?.value_type)
    }, [dashboard_type.id])

    return {
        isModalOpen,
        resetChartSettings,
        isResetDisabled,
        setIsModalOpen,
        handleToggleModal,
        handleCloseModal,
        activeTemplate,
        handleSelectTemplate,
        setOpenMenuId,
        openMenuId,
        getTemplateMenu,
        handleOptionClick,
        handleCreateTemplate,
        setFieldValue,
        mode,
        handleUseTemplate,
        settingOptionOverlay,
        modalConfrimReset,
        modalDuplicate,
        actionName,
        menuId,
        template,
        loading,
        loadData,
        resetableChartTemplate,
    }
}

export default useTemplateSettingsOverlay
