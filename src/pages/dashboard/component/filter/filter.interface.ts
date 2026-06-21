import { IDropdownItem } from 'loglines-component'

export interface ISetFilterCheckbox {
    vesselNames?: IDropdownItem[] | null
    vesselTypes?: IDropdownItem[] | null
    vesselManagers?: IDropdownItem[] | null
    superIntendents?: IDropdownItem[] | null
    shipyardSelections?: IDropdownItem[] | null
    setFilter?: React.Dispatch<React.SetStateAction<any>>
}
