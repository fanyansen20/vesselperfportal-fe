import { IFetchParams } from 'common/common.interface'
import { useDropdown } from 'common/dropdown/dropdown.service'
import { FilterType } from 'common/dropdown/dropdown.static'
import { useFormik, useFormikContext } from 'formik'
import { IDropdownItem, IUseOverlay } from 'loglines-component'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

// Hold - Still waiting API filter dashboard
interface IDashboardFilter
    extends Pick<IFetchParams, 'fileExportType' | 'date_range'> {
    filter_type?: string[]
    selectedFilterTypeItems: IDropdownItem[]
}

const useDashboardFilter = (
    onFilterSubmit: (data: IFetchParams) => void,
    filterOverlayService: IUseOverlay,
    isGenerateReport?: boolean,
) => {
    const dropdown = useDropdown()

    const initialDashboardFilter: IDashboardFilter = {
        filter_type: undefined,
        selectedFilterTypeItems: [],
    }

    const formik = useFormik<IDashboardFilter>({
        initialValues: initialDashboardFilter,
        onSubmit: (values) => {
            generateFilter(values)
        },
    })
    const { t, i18n } = useTranslation()
    const filterType = FilterType(t)

    const formikContext = useFormikContext<IDashboardInitialValues>()

    const { chartSectionsData, filterTypeItems } = formikContext.values

    const selectedSeriesTypes = chartSectionsData.map((chartSection) =>
        Object.values(chartSection.chart_settings)?.find((settings) =>
            filterType.map((item) => item.value).includes(settings),
        ),
    )

    // useEffect(() => {
    //     const filteredOptions = FilterType.filter((opt) => {
    //         const key = opt.value as keyof typeof selectedFilters
    //         return selectedFilters?.[key] != undefined
    //     })

    //     const valueOptions = filteredOptions.map((opt) => opt.value.toString())
    //     let params: IFetchParams = {
    //         filter_type: valueOptions,
    //     }

    //     onFilterSubmit(params)
    //     formik.setFieldValue('selectedFilterTypeItems', filteredOptions)
    // }, [])

    const generateFilter = async (values: IDashboardFilter) => {
        let params: IFetchParams = { ...values, size: 50, page: 1 }
        if (isGenerateReport) params = { ...values, size: 2000, page: 1 }
        onFilterSubmit(params)

        // ambil data dari formik
        const { filterValueSelected, filterItemSelected } = formikContext.values

        // ambil key yang boleh ada dari filterTypeItems
        const allowedKeys =
            values.selectedFilterTypeItems?.map((f) => f.value) ?? []

        // copy biar nggak mutate langsung
        const newFilterValueSelected = { ...filterValueSelected }
        const newFilterItemSelected = { ...filterItemSelected }

        // kosongkan kalau tidak ada di filterTypeItems
        for (const key of Object.keys(newFilterValueSelected)) {
            if (!allowedKeys.includes(key)) {
                ;(newFilterValueSelected as Record<string, any[]>)[key] = []
                ;(newFilterItemSelected as Record<string, any[]>)[key] = []
            }
        }

        // set lagi ke formik
        formikContext.setFieldValue(
            'filterValueSelected',
            newFilterValueSelected,
        )
        formikContext.setFieldValue('filterItemSelected', newFilterItemSelected)

        // update filterTypeItems
        formikContext.setFieldValue(
            'filterTypeItems',
            values.selectedFilterTypeItems,
        )

        // update chartSectionsData
        formikContext.setFieldValue(
            'chartSectionsData',
            chartSectionsData.map((sectionData) => ({
                ...sectionData,
                chart_settings: {
                    ...sectionData.chart_settings,
                    seriesType: sectionData.chart_settings.seriesValue?.length
                        ? sectionData.chart_settings.seriesType
                        : '',
                    seriesValue: sectionData.chart_settings.seriesValue?.length
                        ? sectionData.chart_settings.seriesValue
                        : [],
                },
            })),
        )
    }

    useEffect(() => {
        formik.setFieldValue(
            'filter_type',
            filterTypeItems.map((item) => item.value),
        )
        formik.setFieldValue('selectedFilterTypeItems', filterTypeItems)
    }, [filterTypeItems])

    useEffect(() => {
        if (filterOverlayService.isOverlayOpen) {
            formik.resetForm({
                values: {
                    filter_type: formikContext.values.filterTypeItems.map(
                        (item) => item.value.toString(),
                    ),
                    selectedFilterTypeItems:
                        formikContext.values.filterTypeItems,
                },
            })
        }
    }, [
        filterOverlayService.isOverlayOpen,
        formikContext.values.filterTypeItems,
    ])

    return {
        formik,
        initialDashboardFilter,
        dropdown,
        selectedSeriesTypes,
        filterType,
        t,
        i18n,
    }
}

export default useDashboardFilter
