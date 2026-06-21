import { IRole, IStatusUser } from 'common/common.interface'

export interface IUser {
    id: number
    name?: string
    email?: string
    role?: {
        id: number
        role?: IRole
    }

    status?: IStatusUser
    photoUrl?: string
}

export interface IUserCount {
    total: number
    status: string
}

export interface IUpdateUser {
    userId: number
    status: IStatusUser
    role: IRole
}

export interface IUserDetail {
    id: number
    name?: string
    email?: string
    role?: {
        id: number
        role?: IRole
    }
    status?: IStatusUser
    photoUrl?: string
}
