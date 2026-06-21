import { useLogin } from './login.service'
import './login.style.css'
import { LoginButton } from './component/login-button.component'
import logo from 'assets/img/icons/yansen-full-logo.svg'
import { useTranslation } from 'react-i18next'

const Login = (): JSX.Element => {
    const { sessionExpiredResponse, isLoading, loginHandling } = useLogin()
    const { t } = useTranslation()
    return (
        <div
            className="background-image flex flex-col justify-center items-center sm:p-4  3k:w-[calc((100vw)/1.5)] 3k:h-[calc((100vh)/1.5)] 3k:transform 3k:scale-[1.5] 
    3k:origin-top-left"
        >
            <div className="sm:mx-4 w-[310px] sm:w-full">
                <div className="w-full themes-bg-white p-5 rounded-[10px]">
                    {/* Logo */}
                    <div className="flex items-center justify-start mb-6 w-full">
                        <img src={logo} alt="logo" className="h-auto w-full" />
                    </div>

                    {/* Form */}
                    <div className="flex flex-col">
                        <LoginButton
                            isLoading={isLoading}
                            loadingLabel={t('login.loading')}
                            onClick={() => {
                                loginHandling()
                            }}
                            t={t}
                        />

                        {sessionExpiredResponse && (
                            <div
                                className="themes-border-yellow-v4 themes-bg-yellow-v1 themes-text-yellow-v4 rounded px-5 py-2 mb-2
                            text-size-M"
                            >
                                {sessionExpiredResponse}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
