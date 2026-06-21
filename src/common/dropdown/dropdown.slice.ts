import { IDropdownItem } from 'loglines-component'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from 'store'
import { IUser } from 'repository/interface/user.interface'

interface IDropdownInitial {
    users: IDropdownItem<IUser>[]
}

const initialState: IDropdownInitial = {
    users: [],
}

const dropdownSlice = createSlice({
    name: 'common',
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<IDropdownItem<IUser>[]>) => {
            state.users = action.payload
        },
    },
})

export const { setUsers } = dropdownSlice.actions

export const dropdownUsersSelector = (state: RootState) => state.dropdown.users

export default dropdownSlice.reducer
