import { useEffect, useState } from 'react'
import { IDropdownItem, useOverlay } from 'loglines-component'
import { useFormikContext } from 'formik'

import {
    IChartSectionsData,
    IDashboardInitialValues,
} from 'pages/dashboard/dashboard.interface'
import { generateKpiCostTypeOptions } from 'common/dropdown/dropdown.service'
import { useAppDispatch } from 'store'
import {
    fetchFleetGroupDropdown,
    fetchShipyardDropdown,
    fetchSisterVesselDropdown,
    fetchSuperintendentDropdown,
    fetchVesselManagerDropdown,
    fetchVesselNameDropdown,
    fetchVesselTypeDropdown,
} from 'repository/dropdown.repository'
import { useSelector } from 'react-redux'
import {
    fleetGroupDropdownSelector,
    resetVesselNameSearchValue,
    shipyardDropdownSelector,
    superintendentDropdownSelector,
    vesselManagerDropdownSelector,
    vesselNameDropdownSelector,
    vesselSisterDropdownSelector,
    vesselTypeDropdownSelector,
} from 'repository/slice/dropdown.slice'
import {
    filterTranslateMap,
    reverseFilterTranslateMap,
} from 'common/common.service'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { dashboardInitialValues } from 'pages/dashboard/dashboard.static'
import {
    getGlobalFilter,
    submitGlobalFilter,
} from 'repository/filter.repository'
import { IAuth } from 'repository/interface/auth.interface'
import { authAccessSelector } from 'pages/login/login.slice'
import { ISubmitGlobalFilter } from 'repository/interface/filter.interface'
import { useTranslation } from 'react-i18next'

export const generateCostChartSectionsData = (
    chartSectionsData: IChartSectionsData[],
    currentYear: string,
) => {
    const allOpexYearLength = chartSectionsData.filter((data) =>
        data.value_type?.includes('NormActualOpex'),
    ).length

    const opexYears = Array.from(
        { length: allOpexYearLength },
        (_, i) => Number(currentYear) - i,
    )
    return chartSectionsData.map((sectionsData, sectionsDataIdx) => {
        const getValueType = () => {
            if (
                sectionsDataIdx === 2 &&
                !sectionsData.value_type?.includes('NormActualOpex')
            ) {
                return 'NormAverageOpex'
            }
            if (sectionsData.value_type?.includes('NormActualOpex')) {
                const currentOpexYearNumber =
                    opexYears[
                        sectionsDataIdx -
                            (chartSectionsData.length - allOpexYearLength)
                    ]

                return `NormActualOpex${currentOpexYearNumber}`
            }

            return sectionsData.value_type
        }

        return {
            ...sectionsData,
            value_type: getValueType(),
        }
    })
}

const useFilter = () => {
    const navigate = useNavigate()
    const filterOverlay = useOverlay()
    const transitionOverlay = useOverlay()
    const dispatch = useAppDispatch()
    const vesselNameDropdownState = useSelector(vesselNameDropdownSelector)
    const vesselTypeDropdownState = useSelector(vesselTypeDropdownSelector)
    const vesselManagerDropdownState = useSelector(
        vesselManagerDropdownSelector,
    )
    const superintendentDropdownState = useSelector(
        superintendentDropdownSelector,
    )
    const shipyardDropdownState = useSelector(shipyardDropdownSelector)
    const fleetGroupDropdownState = useSelector(fleetGroupDropdownSelector)
    const vesselSisterDropdownState = useSelector(vesselSisterDropdownSelector)

    const [filterTypes, setFilterTypes] = useState<string[]>()
    const [searchParams] = useSearchParams()
    const type = searchParams.get('type') as string
    const is4k = window.innerWidth! >= 2880
    const auth: IAuth = useSelector(authAccessSelector)
    const userId = auth?.data?.userId
    const [isGlobalFilterLoaded, setIsGlobalFilterLoaded] = useState(false)
    const { t } = useTranslation()
    const { setFieldValue, values } =
        useFormikContext<IDashboardInitialValues>()
    const {
        year: dashboardYear,
        chartSectionsData,
        filterItemSelected,
        filterTypeItems,
        filterValueSelected,
        year,
        mode,
        dashboard_type,
        defaultListSectionsData,
    } = values

    const [isFirstLoad, setIsFirstLoad] = useState(true)

    // useEffect(() => {
    //     if (isFirstLoad) {
    //         if (is4k) {
    //             setFieldValue('dashboard_type', 'Overall')
    //         } else if (!is4k && type) {
    //             setFieldValue('dashboard_type', type)
    //         } else {
    //             setFieldValue('dashboard_type', 'Safety')
    //         }
    //         setIsFirstLoad(false)
    //     } else {
    //         if (!type) {
    //             if (is4k) {
    //                 setFieldValue('dashboard_type', 'Overall')
    //             } else {
    //                 setFieldValue('dashboard_type', 'Safety')
    //             }
    //         } else {
    //             setFieldValue('dashboard_type', type)
    //         }
    //     }
    // }, [type])

    const {
        fleetGroup,
        shipyard,
        superintendent,
        vesselManager,
        vesselName,
        vesselType,
        sisterGroup,
    } = filterItemSelected

    const [dropdownKeys, setDropdownKeys] = useState({
        fleetGroup: 0,
        vesselType: 0,
        vesselName: 0,
        vesselManager: 0,
        shipyard: 0,
        superintendent: 0,
        sisterGroup: 0,
    })

    const incrementKeyExcept = (exclude: keyof typeof dropdownKeys) => {
        setDropdownKeys((prev) => {
            const updated: typeof prev = { ...prev }
            for (const key in updated) {
                if (key !== exclude) {
                    updated[key as keyof typeof updated] += 1
                }
            }
            return updated
        })
    }

    const [fleetGroupOptions, setFleetGroupOptions] = useState<IDropdownItem[]>(
        [],
    )
    const [sisterGroupOptions, setSisterVesselOptions] = useState<
        IDropdownItem[]
    >([])
    const [superintendentOptions, setSuperintendentOptions] = useState<
        IDropdownItem[]
    >([])
    const [vesselTypeOptions, setVesselTypeOptions] = useState<IDropdownItem[]>(
        [],
    )
    const [vesselNameOptions, setVesselNameOptions] = useState<IDropdownItem[]>(
        [],
    )
    const [shipyardOptions, setShipyardOptions] = useState<IDropdownItem[]>([])
    const [vesselManagerOptions, setVesselManagerOptions] = useState<
        IDropdownItem[]
    >([])

    interface Props {
        formikKey: string
        options: IDropdownItem[]
        searchValue?: string
    }

    const resetVesselNameInputSearch = () => {
        dispatch(resetVesselNameSearchValue())
    }
    function useSyncSelectedWithOptions({
        formikKey,
        options,
        searchValue,
    }: Props) {
        const { values, setFieldValue } = useFormikContext<any>()

        useEffect(() => {
            if (!options.length) return
            if (searchValue?.length) return

            const selectedFromFormik =
                (values?.filterItemSelected?.[formikKey] as IDropdownItem[]) ||
                []

            const filtered = selectedFromFormik.filter((selected) =>
                options.some((opt) => opt.value === selected.value),
            )

            const isDifferent =
                filtered.length !== selectedFromFormik.length ||
                filtered.some(
                    (item, idx) =>
                        item.value !== selectedFromFormik[idx]?.value,
                )

            if (isDifferent) {
                setFieldValue(`filterItemSelected.${formikKey}`, filtered)
                setFieldValue(
                    `filterValueSelected.${formikKey}`,
                    filtered.map((item) => item.value),
                )
            }
        }, [options])
    }

    useSyncSelectedWithOptions({
        formikKey: 'fleetGroup',
        options: fleetGroupOptions,
        searchValue: fleetGroupDropdownState.searchValue,
    })

    useSyncSelectedWithOptions({
        formikKey: 'sisterGroup',
        options: sisterGroupOptions,
        searchValue: vesselSisterDropdownState.searchValue,
    })

    useSyncSelectedWithOptions({
        formikKey: 'vesselName',
        options: vesselNameOptions,
        searchValue: vesselNameDropdownState.searchValue,
    })

    useSyncSelectedWithOptions({
        formikKey: 'vesselType',
        options: vesselTypeOptions,
        searchValue: vesselTypeDropdownState.searchValue,
    })
    useSyncSelectedWithOptions({
        formikKey: 'vesselManager',
        options: vesselManagerOptions,
        searchValue: vesselManagerDropdownState.searchValue,
    })

    useSyncSelectedWithOptions({
        formikKey: 'superintendent',
        options: superintendentOptions,
        searchValue: superintendentDropdownState.searchValue,
    })

    useSyncSelectedWithOptions({
        formikKey: 'shipyard',
        options: shipyardOptions,
        searchValue: shipyardDropdownState.searchValue,
    })

    // Vessel Name Dropdown
    const loadVesselNameOptions = async (inputValue: string) => {
        const responseOptions = await dispatch(
            fetchVesselNameDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setVesselNameOptions(options)
            return options
        })

        const sortedOptionsByChecked = [...responseOptions]
        if (!inputValue) {
            sortedOptionsByChecked.sort((a, b) => {
                const aChecked = vesselName?.some(
                    (item) => item.value === a.value,
                )
                const bChecked = vesselName?.some(
                    (item) => item.value === b.value,
                )
                if (aChecked) return -1
                if (bChecked) return 1
                return 0
            })
        } else {
            sortedOptionsByChecked.sort((a, b) => {
                const aChecked = vesselName?.some(
                    (item) => item.value === a.value,
                )
                const bChecked = vesselName?.some(
                    (item) => item.value === b.value,
                )
                if (aChecked) return 1
                if (bChecked) return -1
                return 0
            })
        }

        return sortedOptionsByChecked
    }

    // Vessel Type Dropdown
    const loadVesselTypeOptions = (inputValue: string) =>
        dispatch(
            fetchVesselTypeDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setVesselTypeOptions(options)
            return options
        })

    // Vessel Manager Dropdown
    const loadVesselManagerOptions = (inputValue: string) =>
        dispatch(
            fetchVesselManagerDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setVesselManagerOptions(options)
            return options
        })

    // Shipyard Dropdown
    const loadShipyardOptions = (inputValue: string) =>
        dispatch(
            fetchShipyardDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setShipyardOptions(options)
            return options
        })

    // Superintendent Dropdown
    const loadSuperintendentOptions = (inputValue: string) =>
        dispatch(
            fetchSuperintendentDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setSuperintendentOptions(options)
            return options
        })

    // Fleet Group Dropdown
    const loadFleetGroupOptions = (inputValue: string) =>
        dispatch(
            fetchFleetGroupDropdown({
                SearchString: inputValue,
                SisterVessel: sisterGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setFleetGroupOptions(options)
            return options
        })

    // Sister Group Dropdown
    const loadSisterVesselOptions = (inputValue: string) =>
        dispatch(
            fetchSisterVesselDropdown({
                SearchString: inputValue,
                VesselFleetGroup: fleetGroup?.map((item) => String(item.value)),
                VesselId: vesselName?.map((item) => String(item.value)),
                VesselType: vesselType?.map((item) => String(item.value)),
                VesselManager: vesselManager?.map((item) => String(item.value)),
                VesselSuperintendent: superintendent?.map((item) =>
                    String(item.value),
                ),
                VesselShipyard: shipyard?.map((item) => String(item.value)),
            }),
        ).then((res) => {
            const options = res.payload as IDropdownItem[]
            setSisterVesselOptions(options)
            return options
        })

    const handleOnChangeDashboardType = (selected: any) => {
        const params = new URLSearchParams(searchParams)
        params.set('type', selected?.value)

        // Reset Chart Settings to Default when Dashboard Type is changed
        const currentChartSectionsData = chartSectionsData.map((item, idx) => ({
            ...item,
            chart_settings:
                dashboardInitialValues(t).chartSectionsData?.[idx]
                    .chart_settings,
        }))

        setFieldValue('chartSectionsData', currentChartSectionsData)

        navigate({
            pathname: window.location.pathname,
            search: `?${params.toString()}`,
        })
    }

    const handleOnChangeYear = (item: unknown) => {
        const selectedItem = item as IDropdownItem

        setFieldValue(
            'chartSectionsData',
            dashboard_type.name === 'Cost'
                ? generateCostChartSectionsData(
                      chartSectionsData,
                      selectedItem.value as string,
                  )
                : chartSectionsData,
        )
        setFieldValue('year', selectedItem.value)

        if (dashboard_type.name === 'Cost') {
            setFieldValue(
                'vesselKpiType.Cost',
                generateKpiCostTypeOptions(Number(selectedItem.value), t),
            )
            setFieldValue(
                'listSectionsData.value_type',
                defaultListSectionsData.value_type,
            )
        }
    }

    const fetchAndMapGlobalFilter = async () => {
        try {
            const globalFilter = await getGlobalFilter({ UserId: userId! })

            if (!globalFilter || !Array.isArray(globalFilter.data)) return

            const grouped: Record<string, Set<string>> = {}

            globalFilter.data.forEach((row: any) => {
                const rawType = row.filterType || ''

                const normalizedType = reverseFilterTranslateMap[rawType]

                if (!grouped[normalizedType])
                    grouped[normalizedType] = new Set()

                if (row.filterItem && row.filterItem !== 'NULL') {
                    grouped[normalizedType].add(row.filterItem)
                }
            })

            const filterTypeItems = Object.keys(grouped)
                .filter((key) => key !== 'year')
                .map((type) => {
                    const label =
                        type.charAt(0).toUpperCase() +
                        type
                            .slice(1)
                            .replace(/([A-Z])/g, ' $1')
                            .trim()
                    return { label, value: type }
                })

            const allKeys = [
                'vesselName',
                'vesselType',
                'vesselManager',
                'superintendent',
                'shipyard',
                'fleetGroup',
                'sisterGroup',
            ]

            const filterValueSelected: Record<string, string[]> = {}
            const filterItemSelected: Record<
                string,
                { value: string; label: string }[]
            > = {}

            allKeys.forEach((key) => {
                const set = grouped[key] ?? new Set<string>()
                const values = Array.from(set)
                filterValueSelected[key] = values
                filterItemSelected[key] = values.map((v) => ({
                    value: v,
                    label: v,
                }))
            })

            const yearValuesArray = Array.from(grouped['year'] ?? [])
            const yearValue =
                yearValuesArray.length > 0
                    ? yearValuesArray[0]
                    : new Date().getFullYear().toString()

            setFieldValue('filterTypeItems', filterTypeItems)
            setFieldValue('filterValueSelected', filterValueSelected)
            setFieldValue('filterItemSelected', filterItemSelected)
            setFieldValue('year', yearValue)
            setFieldValue(
                'chartSectionsData',
                dashboard_type.name === 'Cost'
                    ? generateCostChartSectionsData(
                          chartSectionsData,
                          yearValue,
                      )
                    : chartSectionsData,
            )
            setIsGlobalFilterLoaded(true)
        } catch (err) {
            console.error('Failed to fetch and map global filter:', err)
        }
    }

    useEffect(() => {
        fetchAndMapGlobalFilter()
    }, [])

    useEffect(() => {
        if (!isGlobalFilterLoaded) return
        const run = async () => {
            try {
                // if (
                //     !filterTypeItems ||
                //     (filterTypeItems.length === 0 && !isFirstLoad)
                // ) {
                //     await deleteGlobalFilter(userId!)
                //     return
                // }

                const payload: ISubmitGlobalFilter[] = filterTypeItems.flatMap(
                    (type) => {
                        const selectedValues: string[] =
                            // @ts-ignore
                            filterValueSelected[type.value] ?? []

                        if (selectedValues.length > 0) {
                            return selectedValues.map((item) => ({
                                id: null,
                                userId: userId!,
                                filterType:
                                    filterTranslateMap[type.value.toString()],
                                filterItem: item,
                            }))
                        }
                        return [
                            {
                                id: null,
                                userId: userId!,
                                filterType:
                                    filterTranslateMap[type.value.toString()],
                            },
                        ]
                    },
                )

                // Tambahkan filter Year
                if (year) {
                    payload.push({
                        id: null,
                        userId: userId!,
                        filterType: 'Year',
                        filterItem: year,
                    })
                }

                await submitGlobalFilter(payload)
                return
            } catch (err) {
                console.error('Error while processing global filter:', err)
            }
        }

        run()
    }, [filterTypeItems, filterValueSelected, year])

    useEffect(() => {
        Object.keys(dropdownKeys).forEach((key) => {
            incrementKeyExcept(key as keyof typeof dropdownKeys)
        })
    }, [filterTypeItems])

    return {
        filterOverlay,
        transitionOverlay,
        filterTypes,
        setFilterTypes,
        vesselNameDropdownState,
        handleOnChangeYear,
        loadVesselNameOptions,
        loadVesselTypeOptions,
        loadVesselManagerOptions,
        loadShipyardOptions,
        loadSuperintendentOptions,
        loadFleetGroupOptions,
        loadSisterVesselOptions,
        setFieldValue,
        filterItemSelected,
        dropdownKeys,
        incrementKeyExcept,
        handleOnChangeDashboardType,
        filterTypeItems,
        mode,
        resetVesselNameInputSearch,
    }
}

export default useFilter
