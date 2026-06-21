import { useFormikContext } from 'formik'
import {
    DashboardFilter,
    IDashboardInitialValues,
} from 'pages/dashboard/dashboard.interface'
import { useCallback, useEffect, useMemo } from 'react'
import { getList } from 'repository/list.repository'
import debounce from 'lodash/debounce'

import { getAllVesselKpiDropdown } from 'common/common.service'
import { IDropdownItem } from 'loglines-component'
import { useTranslation } from 'react-i18next'

const useListSection = () => {
    const { values, setFieldValue } =
        useFormikContext<IDashboardInitialValues>()
    const {
        listSectionsData,
        dashboard_type,
        filterValueSelected,
        mode,
        vesselKpiType,
    } = values
    const debounceTime: number = 1200
    const kpiType = values.listSectionsData?.value_type ?? ''
    const vesselType = values.dashboard_type
    const year = values.year
    const { t } = useTranslation()

    const getDetailList = async ({
        kpiType,
        year,
        spesificKpiTypeValue,
        filterValueSelected,
    }: {
        kpiType: string
        year: string
        spesificKpiTypeValue?: string
        filterValueSelected: Record<DashboardFilter, string[]>
    }) => {
        const {
            fleetGroup,
            sisterGroup,
            vesselName,
            vesselType: vesselTypeSelected,
            vesselManager,
            shipyard,
            superintendent,
        } = filterValueSelected

        setFieldValue(`listSectionsData.isLoading`, true)

        try {
            let response
            response = await getList(
                {
                    KpiType: kpiType,
                    Year: year,
                    spesificKpiTypeValue,
                    VesselType: vesselTypeSelected,
                    VesselManager: vesselManager,
                    VesselSuperintendent: superintendent,
                    VesselShipyard: shipyard,
                    VesselFleetGroup: fleetGroup,
                    SisterVessel: sisterGroup,
                    VesselId: vesselName,
                },
                true,
            )

            // console.log(response)

            if (response) {
                setFieldValue(`listSectionsData.list`, response?.data)
            } else {
                setFieldValue(`listSectionsData.list`, undefined)
            }
        } catch (error) {
            console.error('Error fetching data:', error)
        } finally {
            setFieldValue(`listSectionsData.isLoading`, false)
        }
    }

    useEffect(() => {
        setFieldValue(`listSectionsData.isLoading`, true)
    }, [kpiType, dashboard_type.id, year, filterValueSelected])

    const getBackgroundColor = (score: number) => {
        if (score <= 2.0) return 'themes-bg-burnorange-v1'
        if (score <= 4.0) return 'themes-bg-burnorange-v2'
        if (score <= 6.0) return 'themes-bg-yansen-yellow-v3'
        if (score <= 8.0) return 'themes-bg-leafgreen-v2'
        if (score > 8.0) return 'themes-bg-leafgreen-v3'
        return 'themes-bg-burnorange-v3'
    }

    const getTextColor = (score: number) => {
        if (score <= 2.0)
            return 'text-[--yansen-burnorange-v3] dark:!text-[#FF703F]'
        if (score <= 4.0)
            return 'text-[--yansen-burnorange-v4] dark:!text-[#EEAF99]'
        if (score <= 6.0)
            return 'text-[--yansen-yellow-v5] dark:!text-[#FFD757]'
        if (score <= 8.0)
            return 'text[--yansen-leafgreen-v4] dark:!text-[#CEE381]'
        if (score > 8.0)
            return 'text[--yansen-leafgreen-v5] dark:!text-[#B6D252]'
        return 'text-[--yansen-burnorange-v3] dark:!text-[#FF703F]'
    }

    const onChangeKpiType = (
        selectedOption:
            | IDropdownItem<undefined>
            | IDropdownItem<undefined>[]
            | undefined,
    ) => {
        const currentSelectedOption = selectedOption as IDropdownItem<undefined>
        const selectedOptionValue = currentSelectedOption?.value

        setFieldValue('listSectionsData.value_type', selectedOptionValue)
        setFieldValue('resetableChartTemplate', mode !== 'editor')
    }

    const fetchListData = useCallback(() => {
        if (!kpiType) {
            return
        }

        const normOpex = 'NormActualOpex'
        const kpiTypeValue = kpiType.includes(normOpex) ? normOpex : kpiType
        const spesificKpiTypeValue = kpiType.includes(normOpex)
            ? kpiType.replace(normOpex, '')
            : undefined

        getDetailList({
            kpiType: kpiTypeValue,
            year,
            spesificKpiTypeValue,
            filterValueSelected,
        })
    }, [kpiType, vesselType, year, filterValueSelected])

    // Debounce fetch saat ada perubahan filter/input
    const debouncedFetchList = useMemo(
        () => debounce(fetchListData, debounceTime),
        [vesselType, kpiType, year, filterValueSelected],
    )

    useEffect(() => {
        debouncedFetchList()
        return () => debouncedFetchList.cancel()
    }, [debouncedFetchList])

    useEffect(() => {
        const interval = setInterval(
            () => {
                fetchListData()
            },
            60 * 60 * 1000,
        )

        return () => clearInterval(interval)
    }, [kpiType])

    const kpiTypeOptions = (
        mode === 'view' && vesselKpiType[dashboard_type.name]
            ? vesselKpiType[dashboard_type.name]
            : getAllVesselKpiDropdown(vesselKpiType)
    )?.filter((item) => item.value !== 'OverallKpi')

    return {
        getBackgroundColor,
        getTextColor,
        setFieldValue,
        listSectionsData,
        dashboard_type,
        selectedYear: values.year,
        formikContextValue: values,
        vesselType,
        kpiType,
        mode,
        kpiTypeOptions,
        onChangeKpiType,
        t,
    }
}

export default useListSection
