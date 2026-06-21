export interface IChart {
    data: IChartData
    message: string
    isSuccess: boolean
}

export interface IChartData {
    name: string
    labelValue: string[]
    value: number[]
    percentageValue?: number[] | null
}

export interface IVessels {
    vesselId: number
    vesselName: string
    value: number
}

export interface IChartParams {
    KpiType: string
    Year: string
    SpesificKpiTypeValue?: string
    VesselType?: string[]
    VesselManager?: string[]
    VesselSuperintendent?: string[]
    VesselShipyard?: string[]
    VesselFleetGroup?: string[]
    SisterVessel?: string[]
    VesselId?: string[]
    SeriesType?: string
    Series?: string[]
    Theme?: string
    ChartType?: string
    VesselNameGroupChart?: string[]
    ChartValue?: string
    XAxisType?: string
    YAxisType?: string
    XAxisSelected?: string[]
    YAxisSelected?: string[]
}
