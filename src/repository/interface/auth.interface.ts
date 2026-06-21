import { IRole, IStatusUser } from 'common/common.interface'

export interface IUserAuth {
    id: string
    email: string
    token: string
    refreshToken: string
    role: IRole | null
    roleId: number | null
    userId: number | null
    userName?: string
    accessTokenExpiry: string
    status: IStatusUser
}

export interface IAuth {
    // change
    data: IUserAuth
    message: string
    isSuccess: boolean
}

export interface ICallback {
    data: {
        accessToken: string
        email: string
        name: string
        refreshToken: string
        role: {
            id: number
            role: IRole
        }
        userId: number
        userStatus: IStatusUser
    }
    message: string
    isSuccess: boolean
}

export interface ICallbackParams {
    code: string
    state: string
}

export interface ILogin {
    data: string
    message: string
    isSuccess: boolean
}

export interface ILogout {
    code: string
    state: string
}

export type IFormRequestToken = string
export type IRequestToken = string

export interface IRefreshToken {
    accessToken: string
    refreshToken: string
}
