import { CallApiStatus } from 'common/common.interface'
import { IDropdownItem } from 'loglines-component'

// filter
export interface IFilterParams {
    SearchString?: string
    VesselFleetGroup?: string[]
    VesselId?: string[]
    VesselType?: string[]
    VesselManager?: string[]
    VesselSuperintendent?: string[]
    VesselShipyard?: string[]
    SisterVessel?: string[]
}

// Vessel Name Dropdown
export interface IVesselNameDropdownState {
    data?: IVesselNameDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IVesselNameDropdownParams extends IFilterParams {}
export interface IVesselNameDropdownResponseData extends IDropdownItem {}

// Vessel Type Dropdown
export interface IVesselTypeDropdownState {
    data?: IVesselTypeDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IVesselTypeDropdownParams extends IFilterParams {}
export interface IVesselTypeDropdownResponseData extends IDropdownItem {}

// Vessel Shipyard Dropdown
export interface IShipyardDropdownState {
    data?: IShipyardDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IShipyardDropdownParams extends IFilterParams {}
export interface IShipyardDropdownResponseData extends IDropdownItem {}

// Vessel Manager Dropdown
export interface IVesselManagerDropdownState {
    data?: IVesselManagerDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IVesselManagerDropdownParams extends IFilterParams {}
export interface IVesselManagerDropdownResponseData extends IDropdownItem {}

// Superintendent Dropdown
export interface ISuperintendentDropdownState {
    data?: ISuperintendentDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface ISuperintendentDropdownParams extends IFilterParams {}
export interface ISuperintendentDropdownResponseData extends IDropdownItem {}

// Fleet Group Dropdown
export interface IFleetGroupDropdownState {
    data?: IFleetGroupDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IFleetGroupDropdownParams extends IFilterParams {}
export interface IFleetGroupDropdownResponseData extends IDropdownItem {}

// Fleet Group Dropdown
export interface IFleetGroupDropdownState {
    data?: IFleetGroupDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface IFleetGroupDropdownParams extends IFilterParams {}
export interface IFleetGroupDropdownResponseData extends IDropdownItem {}

// Sister Group Dropdown
export interface ISisterVesselDropdownState {
    data?: ISisterVesselDropdownResponseData[]
    searchValue: string
    status: CallApiStatus
    error?: string | unknown
}
export interface ISisterVesselDropdownParams extends IFilterParams {}
export interface ISisterVesselDropdownResponseData extends IDropdownItem {}
