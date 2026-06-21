import { IDropdownItem } from 'loglines-component'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from 'repository/dropdown.repository'
import { dropdownUsersSelector, setUsers } from './dropdown.slice'
import { IUser } from 'repository/interface/user.interface'
import { TFunction } from 'i18next'

export const useDropdown = () => {
    // Selector & dispatch
    const dispatch = useDispatch()
    const usersData = useSelector(dropdownUsersSelector)

    const getUsers = async () => {
        if (usersData.length > 0) return
        const response = await fetchUsers()
        if (!response) return
        const dropdown: IDropdownItem<IUser>[] = response.data.map(
            (d: IUser) => {
                return {
                    label: `${d.name}`,
                    value: d.id,
                    additionalData: d,
                }
            },
        )
        dispatch(setUsers(dropdown))
    }

    return {
        getUsers,
        usersData,
    }
}

export const generateKpiCostTypeOptions = (
    selectedYear: number,
    t: TFunction,
): IDropdownItem[] => {
    const opexItems: IDropdownItem[] = Array.from({ length: 5 }, (_, i) => ({
        label: t('cost_dropdown.normalised_opex', { year: selectedYear - i }),
        value: `NormActualOpex${selectedYear - i}`,
    }))

    return [
        {
            label: t('cost_dropdown.overall_cost_index'),
            value: 'OverallCostIndex',
        },
        { label: t('cost_dropdown.normalised_cagr_score'), value: 'NormCagr' },
        {
            label: t('cost_dropdown.normalised_percentage_change'),
            value: 'NormChange',
        },
        ...opexItems,
        {
            label: t('cost_dropdown.normalised_average_opex', {
                start: selectedYear - 4,
                end: selectedYear,
            }),
            value: 'NormAverageOpex',
        },
    ]
}
