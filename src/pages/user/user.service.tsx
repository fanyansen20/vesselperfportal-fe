import { useEffect, useRef, useState } from 'react'
import { useAppDispatch } from 'store'
import {
    userDataSelector,
    userFetchParamSelector,
    userMetaSelector,
    userSelectedTabItemSelector,
    userTabItemsSelector,
    setData,
    setFetchParam,
    setSelectedTabItem,
    setSelectedTabItemHelper,
    setTabItems,
} from './user.slice'
import { useSelector } from 'react-redux'
import { ITabItem, Toast, useOverlay } from 'loglines-component'
import { useNavigate } from 'react-router-dom'
import { IFetchParams } from 'common/common.interface'
import { useModal } from 'loglines-component'
import { generateSimpleReport } from 'loglines-component'
import moment from 'moment'
import { ITableColumn } from 'loglines-component'
import { IUserCount } from 'repository/interface/user.interface'
import { getCountUser, getUser } from 'repository/user.repository'
import { useTranslation } from 'react-i18next'
import { getUserSummaryHeader } from './user.static'
const useUser = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const exportModalService = useModal()
    const filterOverlay = useOverlay()
    const { t } = useTranslation()

    // selectors
    const fetchParam = useSelector(userFetchParamSelector)
    const userData = useSelector(userDataSelector)
    const userMeta = useSelector(userMetaSelector)
    const tabItems = useSelector(userTabItemsSelector)
    const selectedTabItem = useSelector(userSelectedTabItemSelector)
    const componentRef = useRef(null)

    // states
    const [loading, setLoading] = useState<boolean>(false)
    const [exportLoading, setExportLoading] = useState<boolean>(false)

    useEffect(() => {
        loadData({ ...fetchParam, page: 1, size: 50 })
    }, [fetchParam])

    const reactToPrintContent = () => {
        return componentRef.current
    }

    // Get Data Function
    const loadData = async (parameters: IFetchParams) => {
        const { recountingData, ...params } = parameters
        try {
            setLoading(true)
            const response = await getUser(params, true)
            if (!response) {
                setLoading(false)
                dispatch(
                    setData({
                        data: [],
                        meta: {
                            start: 0,
                            size: 0,
                            page: 0,
                            data_count: 0,
                            end: 50,
                            is_first: true,
                            is_last: false,
                            total_data: 50,
                            total_page: 0,
                        },
                    }),
                )
                return
            }
            getTabItems(params)
            dispatch(setData(response))
            dispatch(
                setSelectedTabItemHelper((params.status as string) ?? 'All'),
            )
            setLoading(false)
        } catch (e) {
            setLoading(false)
            const errorMessage = typeof e !== 'string' ? 'Something wrong' : e
            console.error(errorMessage)
        }
    }

    const exportLoadData = async (filter: IFetchParams): Promise<void> => {
        const params = { ...filter, fileExportType: undefined }
        const fileExportType = filter.fileExportType
        const response = await getUser(params, true)
        if (!response) {
            setLoading(false)
            return
        }
        const data = response.data
        const date = moment().format('DD-MM-YYYY HH:mm')
        const generateReport = generateSimpleReport({
            headers: getUserSummaryHeader(t) as ITableColumn[],
            data: data,
            fileName: `user_${date}`,
            title: 'User Report',
        })

        if (fileExportType === 'xls') {
            generateReport.exportToXLS()
        } else if (fileExportType === 'pdf') {
            generateReport.exportToPDF({
                jsPDFOptions: {
                    orientation: 'l',
                    unit: 'px',
                    format: 'a4',
                },
                options: {
                    margin: { top: 5, right: 5, bottom: 5, left: 5 },
                    columnStyles: {
                        0: { cellWidth: 30 },
                        1: { cellWidth: 100 },
                    },
                },
            })
        }
        return
    }

    const handleSearch = (values: string) => {
        const fParams: IFetchParams = {
            ...fetchParam,
            recountingData: true,
            size: 50,
            page: 1,
            Name: values,
            Email: values,
        }
        dispatch(setFetchParam(fParams))
    }

    const handlePagination = (values: number) => {
        const fParams: IFetchParams = {
            ...fetchParam,
            recountingData: false,
            size: 50,
            page: values,
        }
        loadData(fParams)
    }

    const handleFilter = (values: IFetchParams) => {
        const fParams: IFetchParams = {
            ...fetchParam,
            ...values,
            recountingData: true,
            size: 50,
            page: 1,
            fileExportType: undefined,
        }
        dispatch(setFetchParam(fParams))
    }

    // generate tab Items
    const getTabItems = async (fParams: IFetchParams) => {
        let data: IUserCount[]
        let totalData = 0
        let totalActive = 0
        let totalWaitingApprovement = 0
        let totalInactive = 0

        const { Email, Name } = fParams

        const responseData = await getCountUser({
            // ...fParams,
            // size: 1,
            Email,
            Name,
        })

        data = responseData?.data || []
        data.forEach((item) => {
            switch (item.status) {
                case 'All':
                    totalData = item.total
                    break
                case 'Active':
                    totalActive = item.total
                    break
                case 'Pending':
                    totalWaitingApprovement = item.total
                    break
                case 'Inactive':
                    totalInactive = item.total
                    break
                default:
                    break
            }
        })

        const tItems: ITabItem[] = tabItems.map((d) => {
            let count
            if (d.value === 'all') count = totalData
            else if (d.value === 'Active') count = totalActive
            else if (d.value === 'Pending') count = totalWaitingApprovement
            else if (d.value === 'Inactive') count = totalInactive
            else count = 0

            return { ...d, totalData: count }
        })

        const translatedTabs = tItems.map((item) => ({
            ...item,
            label:
                item.value === 'all'
                    ? t('user.all_user')
                    : item.value === 'Active'
                      ? t('user.active')
                      : item.value === 'Pending'
                        ? t('user.pending')
                        : item.value === 'Inactive'
                          ? t('user.inactive')
                          : item.label,
        }))

        dispatch(setTabItems(translatedTabs))
    }

    const setTabFilter = (data: ITabItem) => {
        dispatch(setSelectedTabItem(data))
    }

    const modalActionConfirmation = useModal()

    const [modalData, setModalData] = useState<{
        title: string
        description: string
        action?: () => Promise<void> | void
    }>({
        title: '',
        description: '',
        action: undefined,
    })

    const executeAction = async (action?: () => Promise<void> | void) => {
        if (!action) return
        try {
            await action()
            loadData({ ...fetchParam, page: 1, size: 50 })
        } catch (err) {
            console.error('Failed to execute action', err)
        } finally {
            modalActionConfirmation.closeModalHandling()
        }
    }

    return {
        setTabItems,
        userMeta,
        userData,
        tabItems,
        loading,
        selectedTabItem,
        fetchParam,
        exportModalService,
        filterOverlay,
        exportLoading,
        componentRef,
        reactToPrintContent,
        setExportLoading,
        loadData,
        exportLoadData,
        setTabFilter,
        handleSearch,
        handleFilter,
        navigate,
        handlePagination,
        setLoading,
        modalData,
        setModalData,
        modalActionConfirmation,
        executeAction,
        t,
    }
}

export default useUser
