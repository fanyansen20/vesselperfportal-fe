export interface IList {
    data: IListData
    message: string
    isSuccess: boolean
}

export interface IListData {
    average: number
    vessels: IVesselData[]
}

export interface IVesselData {
    vesselName: string
    value: number
    vesselId: number
}

export interface IListParams {
    KpiType: string
    Year: string
    spesificKpiTypeValue?: string
    VesselType?: string[]
    VesselManager?: string[]
    VesselSuperintendent?: string[]
    VesselShipyard?: string[]
    VesselFleetGroup?: string[]
    SisterVessel?: string[]
    VesselId?: string[]
}

export interface IVesselDetailsParams {
    VesselId: string
    year: string
}

export interface IOverallIndex {
    selectedYear: number
    previouseYear: number
}

export interface IVesselDetails {
    vesselId?: number
    overallSafetyIndex?: IOverallIndex
    overallQualityIndex?: IOverallIndex
    overallReliabilityIndex?: IOverallIndex
    overallCostIndex?: IOverallIndex
    overallEmissionIndex?: IOverallIndex
    averageOverallVesselScoring?: IOverallIndex
    vesselName?: string
    vesselType?: string
    deadweightTonnage?: number
    dateBuilt?: string
    dateReceived?: string
    sisterVessel?: string
    vesselAge?: number
    dryDocking?: string
    dryDockingType?: string
    yearsFromLastDryDocking?: number
    manager?: string
    superIntendent?: string
    fleetGroup?: string
    shipyard?: string
}
