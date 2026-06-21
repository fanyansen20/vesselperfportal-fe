import { CallApiStatus } from 'common/common.interface'
import { DashboardType } from 'pages/dashboard/dashboard.interface'

export type SafetyDetails = Record<string, number>
export type CostDetails = Record<
    string,
    number | Record<string, number | string>[]
>

export type VesselTypeDetails =
    | IVesselSafetyDetailsData
    | IVesselCostDetailsData

export interface IVesselSafetyDetailsData {
    permanentTotalDisability: number
    lostTimeInjuries: number
    restrictedWorkingCondition: number
    medicalTreatmentCase: number
    firstAidCase: number
    nearMisses: number
    normPermanentTotalDisability: number
    normLostTimeInjuries: number
    normRestrictedWorkingConditions: number
    normMedicalTreatmentCase: number
    normFirstAidCase: number
    normNearMisses: number
    overallSafetyIndex: number
}

export interface IVesselCostDetailsData {
    opexYears: OpexYear[]
    cagr: number
    avgDailyCost: number
    pctChange: number
    normCagr: number
    normOpex: number
    normPctChange: number
    normAvgOpex: number
    overallCostIndex: number
    permanentTotalDisability: number
    lostTimeInjuries: number
    restrictedWorkingCondition: number
    medicalTreatmentCase: number
    firstAidCase: number
    nearMisses: number
    normPermanentTotalDisability: number
    normLostTimeInjuries: number
    normRestrictedWorkingConditions: number
    normMedicalTreatmentCase: number
    normFirstAidCase: number
    normNearMisses: number
    overallSafetyIndex: number
}

export interface OpexYear {
    opex: number
    year: string
}

export interface IVesselTypeDetailsParams {
    VesselId: string
    vesselType: DashboardType | string
    Year: string
    RangeYear?: string
}

// Vessel Name Dropdown
export interface IVesselTypeDetailsState {
    data?: VesselTypeDetails
    status: CallApiStatus
    error?: string | unknown
}
