import { useFormik } from 'formik'
import {
    initialValues,
    singleChartInitialValue,
    stackedChartInitialValue,
} from './custom-themes.static'
import { useEffect, useState } from 'react'
import { IDropdownItem, useModal, useOverlay } from 'loglines-component'
import { useTranslation } from 'react-i18next'
import { IActionName, ICustomThemesForm } from './custom-themes.interface'
import {
    createTheme,
    deleteTheme,
    getTheme,
    updateTheme,
    updateThemeDefault,
} from 'repository/theme.repository'
import { ITheme, IUpdateTheme } from 'repository/interface/theme.interface'
import {
    errorAxiosToast,
    hexToRgba,
    hexToRgbOnly,
    rgbaToHex,
} from 'common/common.service'
import { updateUserThemeDefault } from 'repository/template.repository'
import { Toast } from 'components/toasts/toast/toast.component'

const useCustomThemes = () => {
    const formik = useFormik<ICustomThemesForm>({
        initialValues,
        onSubmit: async (values) => {
            try {
                const payload: IUpdateTheme = {
                    color1: rgbaToHex(values.chartTheme.colors[0]),
                    color2: rgbaToHex(values.chartTheme.colors[1]),
                    color3: rgbaToHex(values.chartTheme.colors[2]),
                    color4: rgbaToHex(values.chartTheme.colors[3]),
                    color5: rgbaToHex(values.chartTheme.colors[4]),
                    themeName: values.themeName,
                    tag: 'custom',
                }

                if (actionName === 'create') {
                    await createTheme(payload, t)
                } else if (actionName === 'edit' || actionName === 'rename') {
                    await updateTheme(
                        { ...payload, id: Number(values.chartTheme.name) },
                        t,
                    )
                } else if (actionName === 'default') {
                    try {
                        await updateThemeDefault(values.themeName, t)
                        await updateUserThemeDefault(chartThemeDetail?.id!, t)
                        modalActionConfirmation.closeModalHandling()
                        Toast({
                            message: t(
                                'toast.update_theme_default_success_message',
                            ),
                            header: t('toast.update_success'),
                            type: 'success-2',
                        })
                    } catch (error) {
                        errorAxiosToast(error, {
                            header: 'Failed Update',
                            message: 'Failed to Update Theme',
                        })
                    }
                } else if (actionName === 'delete') {
                    await deleteTheme(Number(formik.values.chartTheme.name), t)
                    modalActionConfirmation.closeModalHandling()
                }

                setActionName(null)
                getThemeDropdown()
            } catch (error: any) {
                console.error('Failed to submit theme:', error)
                throw error // biar bisa ditangkap di component lain
            }
        },
    })

    const formikValues = formik.values
    const { chartType } = formikValues

    useEffect(() => {
        const singleChartTypes = [
            'single_column',
            'line',
            'line_area',
            'pie',
            'doughnut',
            'single_progress',
        ]

        if (singleChartTypes.includes(chartType!)) {
            formik.setFieldValue('chartSectionsData', [singleChartInitialValue])
        } else {
            formik.setFieldValue('chartSectionsData', [
                stackedChartInitialValue,
            ])
        }
    }, [chartType])

    const settingOptionOverlay = useOverlay()
    const [actionName, setActionName] = useState<IActionName>(null)
    const [chartThemeData, setChartThemeData] = useState<
        IDropdownItem<ITheme>[]
    >([])
    const [chartThemeDetail, setChartThemeDetail] = useState<ITheme>()

    const [loading, setLoading] = useState<boolean>(false)

    const { t } = useTranslation()

    const handleEdit = () => {
        setActionName('edit')
        settingOptionOverlay.closeOverlayHandling()
    }
    const handleRename = () => {
        setActionName('rename')
        modalRenameTemplate.openModalHandling()
        settingOptionOverlay.closeOverlayHandling()
    }
    const handleDelete = async () => {
        setActionName('delete')

        modalActionConfirmation.openModalHandling()
        settingOptionOverlay.closeOverlayHandling()
    }
    const handleDefault = () => {
        setActionName('default')
        modalActionConfirmation.openModalHandling()
        settingOptionOverlay.closeOverlayHandling()
    }

    const optionList = [
        {
            label: t('button.edit'),
            handling: () => handleEdit(),
            disable: chartThemeDetail?.tag === 'default',
        },
        {
            label: t('button.rename'),
            handling: () => handleRename(),
            disable: chartThemeDetail?.tag === 'default',
        },
        {
            label: t('button.set_as_default'),
            handling: () => handleDefault(),
            disable: chartThemeDetail?.isGlobalDefault === true,
        },
        {
            label: t('button.delete'),
            handling: () => handleDelete(),
            disable:
                chartThemeDetail?.tag === 'default' ||
                chartThemeDetail?.isGlobalDefault === true,
        },
    ]

    const modalActionConfirmation = useModal()
    const modalRenameTemplate = useModal()

    const getThemeDropdown = async () => {
        try {
            setLoading(true)

            const response = await getTheme()
            if (!response) return

            const data = (response as { data: ITheme[] }).data

            const result: Record<string, string[]> = {}

            data.forEach((t) => {
                const colors = [
                    t.color1,
                    t.color2,
                    t.color3,
                    t.color4,
                    t.color5,
                ]

                result[t.themeName] = colors.map((c) => `!bg-[${c}]`)
            })

            formik.setFieldValue('chartColorThemesBgClassNames', result)

            const dropdown: IDropdownItem<ITheme>[] = data.map((d) => ({
                label: d.isGlobalDefault
                    ? `${d.themeName} (Default)`
                    : d.themeName!,
                value: d.id,
                additionalData: d,
            }))

            dropdown.push({
                label: 'Custom',
                value: -1,
                iconClassName: 'ri-add-fill',
            })

            setChartThemeData(dropdown)
            const defaultTheme = data.find((t) => t.isGlobalDefault)
            setChartThemeDetail(defaultTheme)

            if (defaultTheme) {
                const colors = [
                    hexToRgba(defaultTheme.color1),
                    hexToRgba(defaultTheme.color2),
                    hexToRgba(defaultTheme.color3),
                    hexToRgba(defaultTheme.color4),
                    hexToRgba(defaultTheme.color5),
                ]

                const tempColors = [
                    hexToRgbOnly(defaultTheme.color1),
                    hexToRgbOnly(defaultTheme.color2),
                    hexToRgbOnly(defaultTheme.color3),
                    hexToRgbOnly(defaultTheme.color4),
                    hexToRgbOnly(defaultTheme.color5),
                ]

                formik.setFieldValue('chartTheme.name', defaultTheme.id)
                formik.setFieldValue('chartTheme.colors', colors)
                formik.setFieldValue('tempColors', tempColors)
            }
        } catch (error) {
            console.error(error)
            const dropdown: IDropdownItem<ITheme>[] = []

            dropdown.push({
                label: 'Custom',
                value: -1,
            })

            setChartThemeData(dropdown)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getThemeDropdown()
    }, [])

    return {
        formik,
        settingOptionOverlay,
        handleEdit,
        handleRename,
        handleDelete,
        handleDefault,
        actionName,
        optionList,
        modalActionConfirmation,
        modalRenameTemplate,
        setActionName,
        chartThemeData,
        loading,
        chartThemeDetail,
        setChartThemeDetail,
        getThemeDropdown,
    }
}

export default useCustomThemes
