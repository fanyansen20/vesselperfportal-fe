import { IDropdownItem } from 'loglines-component'

export const Duration: IDropdownItem[] = [
    { label: '5 Minutes', value: 5 * 60 }, // 300 s
    { label: '15 Minutes', value: 15 * 60 }, // 900 s
    { label: '30 Minutes', value: 30 * 60 }, // 1800 s
]

export const VesselName: IDropdownItem[] = [
    { label: 'All vessel name', value: 'default' },
    { label: 'yansen Aconcagua', value: 'yansen_aconcagua' },
    { label: 'yansen Annapurna', value: 'yansen_annapurna' },
    { label: 'yansen Annupuri', value: 'yansen_annupuri' },
    { label: 'yansen Asahidake', value: 'yansen asahidake' },
]

export const VesselType: IDropdownItem[] = [
    { label: 'All vessel type', value: 'default' },
    { label: 'Capesize', value: 'capesize' },
    { label: 'Handy', value: 'handy' },
    { label: 'Newcastlemax', value: 'newcastlemax' },
    { label: 'Ultramax', value: 'ultramax' },
]

export const VesselManager: IDropdownItem[] = [
    { label: 'All vessel manager', value: 'default' },
    { label: 'Anmol Bahtia', value: 'anmol_bahtia' },
    { label: 'Aparajita Ray', value: 'aparajita_ray' },
    { label: 'Arunkumar Nambia', value: 'arunkumar_nambia' },
    { label: 'Jay Roman Torres', value: 'jay_roman_torres' },
]

export const FleetGroup: IDropdownItem[] = [
    { label: 'All fleet group', value: 'default' },
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'C', value: 'C' },
    { label: 'D', value: 'D' },
    { label: 'E', value: 'E' },
]

export const Superintendent: IDropdownItem[] = [
    { label: 'All fleet group', value: 'default' },
    { label: 'Anmol Bahtia', value: 'anmol_bahtia' },
    { label: 'Aoarajita Ray', value: 'aoarajita_ray' },
    { label: 'Arunkumar Nambia', value: 'arunkumar_nambia' },
    { label: 'Jay Roman Torres', value: 'jay_roman_torres' },
]

export const Shipyard: IDropdownItem[] = [
    { label: 'All fleet group', value: 'default' },
    { label: 'Bohai Heavy Shipbuilding', value: 'anmol_bahtia' },
    { label: 'Dalian Cosoco KHI Ship Engineering', value: 'aoarajita_ray' },
    { label: 'Dalian Shipbuilding Internasional', value: 'arunkumar_nambia' },
    { label: 'Guangzhou Shipyard Internasional', value: 'jay_roman_torres' },
]
