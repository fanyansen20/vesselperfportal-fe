import axios, { AxiosResponse } from 'axios'
import {
    IBlob,
    IDelete,
    IFetch,
    IFetchOptions,
    IPost,
    IRoute,
    ISortValueProps,
} from './common.interface'
import moment from 'moment'
import { useEffect } from 'react'
import { removeSession } from 'pages/login/login.slice'
import { getConfig } from 'config/config.service'
import i18n from 'config/config-i18n.service'
import { TranslationCode } from 'types/translation-code'
import { routes } from './routes/routes'
import axiosInstance from './axios-instance.config'
import { IDropdownItem, JsonType } from 'loglines-component'
import numeral from 'numeral'
import { vesselTypeDetailsNumberFormat } from 'pages/dashboard/dashboard-details/vessels-score-details/vessels-score-details.static'
import { Toast } from 'components/toasts/toast/toast.component'
import {
    IChartSectionsData,
    VesselKpiType,
} from 'pages/dashboard/dashboard.interface'
import { ITemplate } from 'repository/interface/template.interface'
import {
    chartTypeApiTranslateMap,
    chartTypeReverseMap,
    chartValueReverseMap,
} from 'pages/dashboard/dashboard.static'

export const getBaseUrl = () => {
    const config = getConfig()
    return config.apiUrl
}

export const fetch = async <D, T>(props: IFetch<T>) => {
    try {
        const response: AxiosResponse<D> = await axiosInstance.get(
            getBaseUrl() + props.endpoint,
            {
                params: props.params,
            },
        )
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            removeSession()
            throw new Error('Unauthorized Access: Please log in')
        } else if (axios.isAxiosError(error) && error?.message) {
            throw new Error(error?.message)
        } else {
            throw new Error('Something error')
        }
    }
}

export const postWithHeader = async <D, T>(
    props: IPost<T>,
    headers: JsonType,
) => {
    const response: AxiosResponse<D> = await axiosInstance.post(
        getBaseUrl() + props.endpoint,
        props?.payload,
        {
            headers: {
                ...headers,
                'Content-Type': props?.isFormData
                    ? 'multipart/form-data'
                    : 'application/json',
            },
            params: props?.params,
        },
    )

    if (response.status === 401) {
        removeSession()
    }
    return response.data
}

export const fetchOptions = async <D>(props: IFetchOptions) => {
    try {
        const response: AxiosResponse<D> = await axiosInstance.get(
            getBaseUrl() + props.endpoint,
        )
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            removeSession()
            throw new Error('Unauthorized Access: Please log in')
        } else if (axios.isAxiosError(error) && error?.message) {
            throw new Error(error?.message)
        } else {
            throw new Error('Something error')
        }
    }
}

export const post = async <D, T>(props: IPost<T>) => {
    let url: string
    if (props.baseURL) {
        url = props.baseURL = props.baseURL + props.endpoint
    } else {
        url = getBaseUrl() + props.endpoint
    }
    const response: AxiosResponse<D> = await axiosInstance.post(
        url!,
        props?.payload,
        {
            headers: {
                'Content-Type': props?.isFormData
                    ? 'multipart/form-data'
                    : 'application/json',
            },
            params: props?.params,
        },
    )

    if (response.status === 401) {
        removeSession()
    }
    return response.data
}

export const put = async <D, T>(props: IPost<T>) => {
    const response: AxiosResponse<D> = await axiosInstance.put(
        getBaseUrl() + props.endpoint,
        props?.payload,
    )

    if (response.status === 401) {
        removeSession()
    }
    return response.data
}

export const deleteRequest = async <D, T>(props: IDelete<T>) => {
    const response: AxiosResponse<D> = await axiosInstance.delete(
        getBaseUrl() + props.endpoint,
        { params: props.params, data: props.payload },
    )

    if (response.status === 401) {
        removeSession()
    }
    return response.data
}

export const fecthBlob = async <D, T>(props: IBlob<T>) => {
    try {
        const response: AxiosResponse<D> = await axiosInstance.get(
            getBaseUrl() + props.endpoint,
            {
                params: props?.params,
                responseType: 'blob',
            },
        )
        return response
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            removeSession()
            throw new Error('Unauthorized Access: Please log in')
        } else {
            throw new Error('No Data Available')
        }
    }
}

export const formatDateTime = (dateString: string) => {
    const formattedDate = moment(dateString).format('DD/MM/YYYY, HH:mm')
    return formattedDate
}

export const formatDate = (dateString: string, typeFormat?: string) => {
    const formattedDate = moment(dateString).format(
        typeFormat ? typeFormat : 'DD/MM/YYYY',
    )
    return formattedDate
}

export const formatDateDash = (dateString: string) => {
    const formattedDate = moment(dateString).format('DD-MM-YYYY')
    return formattedDate
}

export const formatDateDay = (
    dateString: string,
    typeFormat = 'ddd, DD/MM/YY',
) => {
    const formattedDate = moment(dateString).format(typeFormat)
    return formattedDate
}

export const getModuleParentId = () => {
    let parentIds: string[] = []

    routes.forEach((dt) => {
        if (!dt.parentId) {
            return
        }

        parentIds.push(dt.parentId)

        let sub: IRoute[] | undefined = dt.sub
        if (sub) {
            sub?.forEach((dtSub) => {
                if (!dtSub.parentId) {
                    return
                }
                parentIds.push(dtSub.parentId)
            })
        }
    })

    return parentIds
}

export const toCamelCase = (str: string) => {
    // Split kata-kata berdasarkan spasi atau underscore
    const words = str.split(/\s|_/)

    // Ubah setiap kata menjadi camelCase
    const camelCaseWords = words.map((word, index) => {
        // Pada kata pertama, gunakan huruf kecil
        if (index === 0) {
            return word.toLowerCase()
        }

        // Pada kata lainnya, gunakan huruf besar di awal
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })

    // Gabungkan kata-kata menjadi satu string
    return camelCaseWords.join('')
}

export const revertToTitleCase = (str: string) => {
    // Breaks a string into an array of words
    let words = str.match(/[A-Za-z][a-z]*/g) || []

    // Combine words with spaces and change the first letter of each word to uppercase
    return words
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

export const numberWithCommas = (x: string) => {
    return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export const capitalizeFirstLetter = (str: string) => {
    const words = str.split(/\s|_/)

    const CapitalizedFirstLetter = words.map((word) => {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })

    return CapitalizedFirstLetter.join(' ')
}

export const removeUnderscores = (text: string) => text.replace(/_/g, ' ')

/**
 * Hook that alerts clicks outside of the passed refCombine words with spaces and change the first letter of each word to uppercase
 */
export function useOutsideClickHandling(ref: any, func: () => void) {
    useEffect(() => {
        /**
         * Alert if clicked on outside of element
         */
        function handleClickOutside(event: any) {
            if (ref.current && !ref.current.contains(event.target)) {
                func()
            }
        }
        // Bind the event listener
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            // Unbind the event listener on clean up
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [ref])
}

// copy text to clipboard
export const copyTextToClipboard = (
    id: string,
    iconClassNames: string = '',
) => {
    // Mengambil elemen berdasarkan ID
    const getContainer = document.getElementById(id)

    // Mengambil nilai teks dari elemen div
    const inputElement: any = getContainer
        ? getContainer.querySelector('input')
        : null

    const textValue = inputElement
        ? (inputElement as HTMLInputElement).value
        : (getContainer?.textContent as string)

    // Menyalin teks ke clipboard
    navigator.clipboard
        .writeText(textValue)
        .then(() => {
            // Mengubah ikon menjadi tanda centang setelah berhasil disalin ke clipboard
            const iconElement =
                getContainer?.querySelector('.ri-file-copy-line')

            if (iconElement) {
                iconElement.className = `${iconClassNames} ri-check-line`

                // Setelah 1.5 detik, kembalikan ikon ke ikon semula
                setTimeout(() => {
                    iconElement.className = `${iconClassNames} ri-file-copy-line cursor-pointer`
                }, 1500)
            }
        })
        .catch((err) => {
            console.error('Failed to copy text: ', err)
        })
}
export function changeInputValueToZero(id: string, value: string): void {
    // Mendapatkan referensi ke elemen input berdasarkan ID
    const myInput: HTMLInputElement | null = document.getElementById(
        id,
    ) as HTMLInputElement

    // Memastikan elemen ditemukan sebelum mengubah nilai
    if (myInput && value === '') {
        // Mengubah nilai elemen input
        myInput.value = '0'
    }
}

export const mapPath = (path: string) => {
    if (typeof path !== 'string') return []
    const pathArray = path.split('/')?.filter((data) => data)
    return pathArray
}

export const openEmailClient = (emailAddress: string) => {
    var subject = 'Subject'
    var body = '--- Body ---'

    var mailtoUrl =
        'mailto:' +
        encodeURIComponent(emailAddress) +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body)

    window.open(mailtoUrl)
}

export const translate = (value: TranslationCode, options?: any) => {
    // @ts-ignore
    return value && i18n.t(value, options)
}

export const errorAxiosToast = (
    error: any,
    { header, message }: { header: string; message: string },
) => {
    // @ts-ignore
    if (error instanceof Error && error?.response) {
        Toast({
            header: header,
            // @ts-ignore
            message: `${error.response?.data?.message}`,
            type: 'error-2',
        })
    } else {
        Toast({
            header: header,
            message: message,
            type: 'error-2',
        })
    }
    return undefined
}

export const createDataSuccessToast = ({
    moduleName,
    objectName,
}: {
    moduleName: string
    objectName: string
}) => {
    Toast({
        header: `Create ${moduleName} Success`,
        message: `A new ${moduleName},  ${objectName} has been successfully created`,
        type: 'success-2',
    })
    return undefined
}

export const updateDataSuccessToast = ({
    moduleName,
    objectName,
}: {
    moduleName: string
    objectName: string
}) => {
    Toast({
        header: `Update ${moduleName} Success`,
        message: `${moduleName} data,  ${objectName.toUpperCase()} has been successfully updated`,
        type: 'success-2',
    })
    return undefined
}

export const deleteDataSuccessToast = ({
    moduleName,
}: {
    moduleName: string
}) => {
    Toast({
        header: `Delete ${moduleName} Success`,
        message: `${moduleName} data has been successfully deleted`,
        type: 'success-2',
    })
    return undefined
}

export const existingCodeErrorToast = ({
    method,
    moduleName,
}: {
    method: string
    moduleName: string
}) => {
    Toast({
        header: `${method} ${moduleName} Failed`,
        message: `Failed to ${method.toLowerCase()} data.`,
        type: 'error-2',
    })
    return undefined
}

export const calculateAccessTokenExpiry = (): string => {
    const now = new Date()
    const expiryDate = new Date(now.getTime() + 1 * 60 * 60 * 1000) // 2 jam
    return expiryDate.toISOString()
}

// for testing
// export const calculateAccessTokenExpiry = (): string => {
//     const now = new Date()
//     const expiryDate = new Date(now.getTime() + 1 * 1000)
//     return expiryDate.toISOString()
// }

export const formatScoreValue = (value?: number) => {
    if (value === null || value === undefined) return 'N/A'
    return value?.toFixed(2) || '-'
}

export const formatVesselNumber = ({
    key,
    value,
    format,
}: {
    key?: string
    value: number | string
    format?: string
}) => {
    const keyValue = key as string
    const nonDecimal = [...vesselTypeDetailsNumberFormat.nonDecimal]
    const decimal = ['']
    const twoDigitDecimal = [...vesselTypeDetailsNumberFormat.twoDigitDecimal]
    const thousandsTwoDigitDecimal = [
        ...vesselTypeDetailsNumberFormat.thousandsTwoDigitDecimal,
    ]
    const percentageDecimal = [
        ...vesselTypeDetailsNumberFormat.percentageDecimal,
    ]
    const percentageTwoDigitDecimal = [
        ...vesselTypeDetailsNumberFormat.percentageTwoDigitDecimal,
    ]
    const fullMonthDate = [...vesselTypeDetailsNumberFormat.fullMonthDate]

    if (value === null) return 'N/A'

    const comparingLogic = (item: string) =>
        keyValue.includes(item) &&
        keyValue.split(' ')?.[0] === item.split(' ')?.[0]

    if (nonDecimal.find(comparingLogic)) {
        return Number(value)
    }
    if (decimal.find(comparingLogic)) {
        return Number(value)?.toFixed(1)
    }
    if (twoDigitDecimal.find(comparingLogic)) {
        return Number(value)?.toFixed(2)
    }
    if (percentageDecimal.find(comparingLogic)) {
        return Number(value)?.toFixed(1) + '%'
    }
    if (percentageTwoDigitDecimal.find(comparingLogic)) {
        return Number(value)?.toFixed(2) + '%'
    }
    if (thousandsTwoDigitDecimal.find(comparingLogic)) {
        return numeral(value).format('0,0.00')
    }
    if (fullMonthDate.find(comparingLogic)) {
        return moment(value).format('DD MMMM YYYY')
    }

    return numeral(value).format(format)
}

export const filterTranslateMap: Record<string, string> = {
    fleetGroup: 'fleetgroup',
    vesselManager: 'manager',
    shipyard: 'shipyard',
    superintendent: 'superintendent',
    vesselName: 'vesselname',
    vesselType: 'vesseltype',
    sisterGroup: 'sisterVessel',
    year: 'Year',
}

export const reverseFilterTranslateMap: Record<string, string> = {
    FleetGroup: 'fleetGroup',
    Manager: 'vesselManager',
    Shipyard: 'shipyard',
    Superintendent: 'superintendent',
    VesselName: 'vesselName',
    VesselType: 'vesselType',
    Year: 'year',
    SisterVessel: 'sisterGroup',
}

export const sortValue = <T>({
    value,
    formatDate,
    sortOrder,
}: ISortValueProps<T>) =>
    value.sort((valA, valB) => {
        // Cek apakah nilai bisa diparsing sebagai tanggal valid
        const isDate = (value: any): boolean =>
            moment(value, formatDate, true).isValid()

        // Konversi tanggal ke Unix Timestamp (ms)
        const dateToIntSortData = (date: moment.MomentInput) =>
            moment(date, formatDate, true).isValid()
                ? moment(date, formatDate).valueOf()
                : sortOrder === 'asc'
                  ? maxDateValue + 1
                  : 0

        // Ambil nilai maksimum dari timestamp tanggal
        const maxDateValue = Math.max(
            ...value.map((item: any) => {
                const val = item
                return moment(val, formatDate, true).isValid()
                    ? moment(val, formatDate).valueOf()
                    : 0
            }),
        )

        // Null/undefined handling
        if (valA == null && valB != null) return sortOrder === 'asc' ? 1 : -1
        if (valA != null && valB == null) return sortOrder === 'asc' ? -1 : 1
        if (valA == null && valB == null) return 0

        // Sorting Date
        if (isDate(valA) && isDate(valB)) {
            const intA = dateToIntSortData(valA as moment.MomentInput)
            const intB = dateToIntSortData(valB as moment.MomentInput)
            return sortOrder === 'asc' ? intA - intB : intB - intA
        }

        // Sorting String
        if (typeof valA === 'string' && typeof valB === 'string') {
            return sortOrder === 'asc'
                ? valA.trim().localeCompare(valB.trim(), undefined, {
                      sensitivity: 'base',
                  })
                : valB.trim().localeCompare(valA.trim(), undefined, {
                      sensitivity: 'base',
                  })
        }

        // Sorting Number or Other
        if (typeof valA === 'number' && typeof valB === 'number') {
            return sortOrder === 'asc' ? valA - valB : valB - valA
        }

        // Fallback: generic comparison
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1
        if (valA < valB) return sortOrder === 'asc' ? -1 : 1
        return 0
    })

export const getAllVesselKpiDropdown = (
    vesselKpiType: VesselKpiType,
): IDropdownItem[] => {
    const merged = Object.values(vesselKpiType).flat()

    return Array.from(
        new Map(merged.map((item) => [item.value, item])).values(),
    )
}

export const mapTemplateToChartSections = (
    template: ITemplate,
): IChartSectionsData[] => {
    return (
        template?.charts
            ?.filter((chart) => chart?.chartStyle !== 'List')
            .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
            .map((chart, idx) => ({
                idx: chart.id,
                value_type: chart.kpiType
                    ? `${chart.kpiType}${chart.specificKpiTypeValue || ''}`
                    : '',
                chart_settings: {
                    style: chartTypeReverseMap[chart?.chartStyle!] ?? null,
                    type:
                        chartTypeApiTranslateMap[
                            chartTypeReverseMap[chart?.chartStyle!]
                        ] ?? null,
                    theme: chart.themeDetails.themeName ?? '',
                    seriesType: chart.seriesType ?? '',
                    seriesValue: chart.series ?? [],
                    chartValue: chartValueReverseMap[chart.chartValue!] ?? '',
                    yAxisType: chart.yAxisType ?? '',
                    yAxisLabel: chart.yAxisLabel ?? '',
                    yAxisLabelSwitch: chart.yAxisToggle ?? false,
                    xAxisType: chart.xAxisType ?? '',
                    xAxisLabel: chart.xAxisLabel ?? '',
                    xAxisLabelSwitch: chart.xAxisToggle ?? false,
                    selectedData: chart.selectedData ?? [],
                    selectedDataLabel: chart?.selectedDataLabel ?? [],
                },
                chart: [],
                isLoading: true,
            })) ?? []
    )
}

export const mapListChartKpiType = (template: ITemplate) => {
    const chart = template?.charts?.find(
        (chart) => chart?.chartStyle === 'List',
    )

    if (!chart) return null

    return {
        idx: chart.id,
        value_type: chart.kpiType ?? null,
        isLoading: true,
        list: null,
    }
}

export const hexToRgba = (hex: string, alpha = 1) => {
    const cleanHex = hex.replace('#', '')

    const r = parseInt(cleanHex.substring(0, 2), 16)
    const g = parseInt(cleanHex.substring(2, 4), 16)
    const b = parseInt(cleanHex.substring(4, 6), 16)

    return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export const rgbaToHex = (rgba: string): string => {
    const rgbaValues = rgba
        .replace(/^rgba?\(|\s+|\)$/g, '')
        .split(',')
        .map(Number)

    const [r, g, b] = rgbaValues

    return (
        '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')
    ).toLowerCase()
}

export const normalizeToRgba = (value: string) => {
    // Jika input berupa "r, g, b"
    const rgbOnly = value.match(/^(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})$/)
    if (rgbOnly) {
        const [_, r, g, b] = rgbOnly
        return `rgba(${r}, ${g}, ${b}, 1)`
    }

    return value
}

export const hexToRgbOnly = (hex: string) => {
    const clean = hex.replace('#', '')
    const r = parseInt(clean.substring(0, 2), 16)
    const g = parseInt(clean.substring(2, 4), 16)
    const b = parseInt(clean.substring(4, 6), 16)
    return `${r}, ${g}, ${b}`
}
