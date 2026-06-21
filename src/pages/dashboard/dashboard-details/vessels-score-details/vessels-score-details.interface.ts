export interface SafetyItem {
    label: string
    key: string
    tooltipText?: string
}

export interface QualityItem {
    label: string
    key: string
    tooltipText?: string
}
export interface ReliabilityItem {
    label: string
    key: string
    tooltipText?: string
}

export interface CostItem {
    label: string
    index?: number
    key: string
    keyObjValue?: string
    filterObjByValue?: string | number
    tooltipText?: string
}

export type VesselScore = {
    Safety: SafetyItem[]
    Quality: QualityItem[]
    Reliability: ReliabilityItem[]
    Cost: CostItem[]
}
