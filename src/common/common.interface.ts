import React from 'react'
import { IMeta3 } from 'loglines-component'
import { TranslationCode } from 'types/translation-code'
import { DateRange } from 'react-day-picker'

export type IRole = 'Admin' | 'Superadmin' | 'Regular'
export type IStatusUser = 'Active' | 'Inactive' | 'Pending'

export interface IMenu {
    active?: boolean
    showName?: boolean
    action: (props: string) => void
}

export interface IFetch<T> {
    endpoint: string
    params?: T | any
}

export interface IDelete<T> {
    endpoint: string
    params?: T | any
    payload?: T | any
}

export interface IBlob<T> {
    endpoint: string
    params?: T
}

export interface IFetchOptions {
    endpoint: string
}

export interface IPost<T> {
    baseURL?: string
    endpoint: string
    payload?: any
    params?: T
    isFormData?: boolean
}

export interface IRoute {
    icon?: string
    text: string
    breadcrumbText?: string // additional change for breadcrumb
    customBreadcrumbText?: (
        stateNav?: Record<string, React.ReactNode>,
    ) => React.ReactNode
    textTranslationCode?: TranslationCode
    path: string
    Content?: () => JSX.Element
    show?: boolean
    expandable?: boolean
    sub?: IRoute[]
    isSubMenu?: boolean
    index?: number
    openSideBar?: Function
    showSearch?: boolean
    parentId?: string
    code?: string
    roles?: IRole[]
}

export interface IResponseData<T> {
    message?: string
    data: T
    search?: string
    isSuccess?: boolean
    success?: boolean
    meta: IMeta3
    links?: IMetaLinks
    additionals?: any
    errors?: any
}

export interface IMeta {
    current_page: number
    last_page: number
    per_page: number
    total_page: number
    total_Items?: number
    from: number
    to: number
    index_end: number
    index_start: number
}

export interface IMetaLinks {
    next_page: string | null
    previous_page: string | null
    first_page: string | null
    last_page: string | null
}

export interface ITableTabs {
    header: string
    body: number
    className: string
}

export interface IAdditionals {
    stats: [
        {
            status: string
            count: number
            childStatus?: [{ status: string; count: number }]
        },
    ]
}

export interface IAdditionalss {
    status: string
    count: number
}

export type ThemeType =
    | 'dark-sapphire-blue-themes'
    | 'bright-sky-blue-themes'
    | 'dark-teal-themes'
    | 'loglines-themes'
    | 'ifb-themes'
    | 'dark'
    | 'light'
    | undefined

export interface IFetchParams {
    Name?: string
    Email?: string
    filter_type?: string[]
    pageIndex?: number
    pageSize?: number
    role?: string | string[]
    size?: number
    doc_type?: string
    search?: string
    keyword?: string
    status?: string
    email?: string
    uuid?: string
    page?: number
    sort?: string
    order?: 'desc' | 'asc'
    fileExportType?: 'xls' | 'pdf'
    country?: string
    state?: string
    city?: string[] | string
    province?: string
    active?: boolean
    created_by?: string[] | string
    created_at?: string
    date_range?: DateRange
    job_category?: string[] | string
    category?: string
    pack_types?: string
    siteUUID?: string
    isActive?: boolean
    isVerified?: boolean

    site?: string[] | string
    storage_area?: string
    storage_type?: string
    jobCategory?: string
    username?: string
    name?: string

    // Helper to initiate recounting status / data each module in tabmaster
    recountingData?: boolean
}
export interface ICommonDropdown {
    code: string
    label: string
}

export interface IStatusTabs {
    status?: string
    total?: number
}

export interface ILog {
    id: number
    username: string
    activity: string
    datetime: string
}

export interface ISortValueProps<T = any> {
    value: Array<T>
    sortOrder: 'asc' | 'desc'
    formatDate?: moment.MomentFormatSpecification
}

export type CallApiStatus = 'idle' | 'loading' | 'succeeded' | 'failed'
