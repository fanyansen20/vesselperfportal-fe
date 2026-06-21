import { IFLogin, useLoginValidation } from 'form-validation/login.validation'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { authAccessSelector, setLoginData } from './login.slice'
import { useNavigate } from 'react-router-dom'
import { callback, login } from 'repository/auth.repository'
import { getSetting } from 'repository/setting.repository'
import { calculateAccessTokenExpiry } from 'common/common.service'

export const useLogin = () => {
    const dispatch = useDispatch()
    const nav = useNavigate()

    // state
    const [isRememberMe, setIsRememberMe] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [loginResponse, setLoginResponse] = useState<string | undefined>()
    const [sessionExpiredResponse] = useState<string | undefined>()
    const authSelector = useSelector(authAccessSelector)

    const url = new URL(window.location.href.split('#')[0])
    const codeParams = url.searchParams.get('code')

    // formik
    const validation = useLoginValidation()
    const formik = useFormik<IFLogin>({
        validationSchema: validation.schema,
        initialValues: validation.initialLoginValues,
        enableReinitialize: true,
        onSubmit: (values) => {
            loginHandling()
        },
    })

    const loginHandling = async () => {
        setIsLoading(true)
        const loginData = await login()
        if (loginData?.data) {
            window.location.href = loginData.data
        }
        setIsLoading(false)
    }
    useEffect(() => {
        if (authSelector.data?.token) {
            nav('/')
        }
    }, [authSelector])

    useEffect(() => {
        const handleCallback = async () => {
            setIsLoading(true)

            if (codeParams) {
                const callbackData = await callback({
                    code: codeParams,
                    state: '12345',
                })

                if (callbackData?.data) {
                    dispatch(
                        setLoginData({
                            message: '',
                            isSuccess: true,
                            data: {
                                id: 'yansen-id',
                                email: callbackData.data.email,
                                token: callbackData.data.accessToken,
                                accessTokenExpiry: calculateAccessTokenExpiry(),
                                refreshToken: callbackData.data.refreshToken,
                                role: callbackData.data.role.role,
                                roleId: callbackData.data.role.id,
                                userId: callbackData.data.userId,
                                userName: callbackData.data.name,
                                status: callbackData.data.userStatus,
                            },
                        }),
                    )
                    window.history.replaceState(
                        {},
                        '',
                        window.location.origin +
                            window.location.pathname +
                            '#/',
                    )
                    nav('/')
                    return
                } else {
                    window.history.replaceState(
                        {},
                        '',
                        window.location.origin +
                            window.location.pathname +
                            '#/',
                    )
                    nav('/login')
                }
            }
            setIsLoading(false)
        }

        handleCallback()
    }, [codeParams])

    return {
        formik,
        isLoading,
        loginResponse,
        sessionExpiredResponse,
        isRememberMe,
        setIsRememberMe,
        loginHandling,
    }
}
