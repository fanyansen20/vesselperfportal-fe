import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { calculateAccessTokenExpiry } from 'common/common.service'
import { IAuth } from 'repository/interface/auth.interface'
import { RootState, store } from 'store'

export const initialState: IAuth = {
    data: {
        email: '',
        token: '',
        role: null,
        roleId: null,
        userId: null,
        userName: '',
        id: '',
        refreshToken: '',
        status: 'Pending',
        accessTokenExpiry: calculateAccessTokenExpiry(),
    },
    message: '',
    isSuccess: false,
}

const loginSlice = createSlice({
    name: 'login',
    initialState,
    reducers: {
        setLoginData(state, action: PayloadAction<IAuth>) {
            return {
                ...state,
                ...action.payload,
            }
        },
        logoutAction(state) {
            return { ...initialState }
        },
        sessionExpired(state) {
            return {
                ...initialState,
            }
        },
        sessionNotExpired(state) {
            return {
                ...state,
            }
        },
    },
})

export const { setLoginData, logoutAction, sessionExpired, sessionNotExpired } =
    loginSlice.actions

export const removeSession = () => {
    store.dispatch(logoutAction())
}
export const sessionTimeOut = () => {
    store.dispatch(sessionExpired())
}
export const authAccessSelector = (state: RootState) => state.login
export const authAccessUserSelector = (state: RootState) => state.login.data
export const authRoleSelector = (state: RootState) => {
    if (!state.login.data) return
    if (!state.login.data?.role) return
    return state.login.data?.role
}

export default loginSlice.reducer
