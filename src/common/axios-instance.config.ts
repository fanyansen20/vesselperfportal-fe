import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import dayjs from 'dayjs'
import qs from 'qs'

import { store } from 'store'
import {
    calculateAccessTokenExpiry,
    errorAxiosToast,
    getBaseUrl,
} from './common.service'
import { yansenEndpoints } from './endpoints/yansen.endpoints'
import { removeSession, setLoginData } from 'pages/login/login.slice'
import { IRefreshToken } from 'repository/interface/auth.interface'
import { IResponseData } from './common.interface'
let isRefreshing = false
let subscribers: ((token: string) => void)[] = []

const subscribeTokenRefresh = (cb: (token: string) => void) => {
    subscribers.push(cb)
}

const onTokenRefreshed = (newToken: string) => {
    subscribers.forEach((cb) => cb(newToken))
    subscribers = []
}

const axiosInstance = axios.create({
    paramsSerializer: (params) =>
        qs.stringify(params, { arrayFormat: 'repeat' }),
})

// Add request interceptor
axiosInstance.interceptors.request.use(async (config) => {
    const authState = store.getState().login.data
    const token = authState?.token
    const accessTokenExpiry = authState?.accessTokenExpiry

    // Skip if no token
    if (!token || !accessTokenExpiry) return config

    const isExpired = dayjs().isAfter(dayjs(accessTokenExpiry))

    if (!isExpired) {
        config.headers.set('Authorization', `Bearer ${token}`)
        return config
    }

    // "loglines-component": "file:/Users/obo/Developments/new repo/loglines-component-development/dist-local",

    return new Promise((resolve) => {
        subscribeTokenRefresh((newToken) => {
            config.headers.set('Authorization', `Bearer ${newToken}`)
            resolve(config)
        })

        if (!isRefreshing) {
            isRefreshing = true
            const {
                refreshToken,
                email,
                role,
                userId,
                userName,
                roleId,
                status,
            } = store.getState().login.data

            axios
                .post(
                    getBaseUrl() + yansenEndpoints.auth.refreshToken,
                    `"${refreshToken}"`,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    },
                )
                .then((response) => {
                    const refreshTokenData: IRefreshToken = response.data.data

                    store.dispatch(
                        setLoginData({
                            message: '',
                            isSuccess: true,
                            data: {
                                id: 'yansen-id',
                                email,
                                token: refreshTokenData.accessToken,
                                role,
                                roleId,
                                accessTokenExpiry: calculateAccessTokenExpiry(),
                                refreshToken: refreshTokenData.refreshToken,
                                userId,
                                userName,
                                status,
                            },
                        }),
                    )

                    onTokenRefreshed(refreshTokenData.accessToken)
                })
                .catch((err) => {
                    const axiosError = err as AxiosError
                    const errorFetchResponse = axiosError?.response
                        ?.data as IResponseData<unknown>

                    console.log(err)

                    errorAxiosToast(err, {
                        header: 'Failed Refresh Token',
                        message:
                            'Your session has expired. Please log in again.',
                    })
                    removeSession()
                })
                .finally(() => {
                    isRefreshing = false
                })
        }
    })
})

// Add response interceptor for retrying failed requests due to expired tokens
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const axiosError = error as AxiosError
        const originalRequest = axiosError.config as AxiosRequestConfig & {
            _retry?: boolean
        }

        // Skip retry if already tried or not 401
        if (
            axiosError.response?.status !== 401 ||
            originalRequest._retry ||
            originalRequest.url?.includes(yansenEndpoints.auth.refreshToken)
        ) {
            // const errorFetchResponse = axiosError.response
            //     ?.data as IResponseData<unknown>

            // ToastError(
            //     `${axiosError.response?.status ? `${axiosError.response.status} Error: ${errorFetchResponse?.message}` : errorFetchResponse?.message || axiosError?.message}`,
            // )

            return Promise.reject(axiosError)
        }

        originalRequest._retry = true

        return new Promise((resolve) => {
            subscribeTokenRefresh((newToken) => {
                if (originalRequest.headers) {
                    originalRequest.headers['Authorization'] =
                        `Bearer ${newToken}`
                }
                resolve(axiosInstance(originalRequest))
            })
        })
    },
)

export default axiosInstance
