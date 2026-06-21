export interface ISetting {
    id?: number
    displayMode: string
    language: string
    isNotificationActive: boolean
    isAutoScrollActive: boolean
    isChartLabelActive: boolean
    userId: number
}

export interface ISubmitSetting {
    id?: number
    displayMode?: string
    language?: string
    isNotificationActive?: boolean
    isAutoScrollActive?: boolean
    isChartLabelActive?: boolean
    userId?: number
}

export interface ISubmitDefaultSettings {
    userId: number
}
