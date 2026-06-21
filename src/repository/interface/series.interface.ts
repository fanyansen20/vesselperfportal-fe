import { IDropdownItem } from 'loglines-component'

export interface ISeriesUserParams {
    type: string
    VesselFleetGroup?: string[]
    VesselId?: string[]
    VesselSuperintendent?: string[]
    VesselManager?: string[]
    VesselShipyard?: string[]
    SisterVessel?: string[]
}

export interface ISeriesVesselParams {
    type: string
    VesselFleetGroup?: string[]
    VesselId?: string[]
    VesselType?: string[]
    VesselSuperintendent?: string[]
    VesselManager?: string[]
    VesselShipyard?: string[]
    SisterVessel?: string[]
    year?: number
}

export interface ISeriesUser {
    // change
    data: IDropdownItem[]
    message: string
    isSuccess: boolean
}
