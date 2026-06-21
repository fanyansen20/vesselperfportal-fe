export interface IGlobalFilter {
    data: IGlobalFilterData[]
    message: string
    isSuccess: boolean
}

export interface IGlobalFilterData {
    id: number
    userId: number
    filterType: string
    filterItem: string
}

export interface ISubmitGlobalFilter {
    id?: number | null
    userId: number
    filterType: string
    filterItem?: string
}

export interface IGlobalFilterParams {
    Id?: number
    UserId?: number
    FilterItem?: string
    FilterType?: string
}
