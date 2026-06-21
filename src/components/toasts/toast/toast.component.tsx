import React from 'react'
import { ToastOptions, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './toast.style.css'
import { IToastProps } from './toast.interface'

const CustomToast: React.FC<IToastProps> = ({
    header,
    message,
    dataTestId,
}) => {
    return (
        <div
            className={`css-custom-toast-container flex ml-3 p-2 themes-bg-white text-gray-700`}
            data-testid={dataTestId}
        >
            <div>
                <div className="css-custom-toast-header font-bold text-size-M">
                    <span>{header}</span>
                </div>
                {message && (
                    <div className="css-custom-toast-message !text-size-xs">
                        <span>
                            {message.split('\n').map((str) => (
                                <p key={str}>{str}</p>
                            ))}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export const Toast = ({ header, message, type }: IToastProps) => {
    const getBackgroundColor = () => {
        switch (type) {
            case 'success':
                return '#07bc0c' // Green for success
            case 'error':
                return '#e74c3c' // Red for error
            case 'info':
                return '#3498db' // Blue for info
            case 'warning':
                return '#f1c40f' // Yellow for warning
            case 'success-2':
                return '#C7D495' // Green for success
            case 'error-2':
                return '#DAB7AA' // Red for error
            case 'warning-2':
                return '#E7DAB0' // Yellow for warning
            default:
                return '#343a40' // Default background color
        }
    }
    const getIconColor = () => {
        switch (type) {
            case 'success-2':
                return 'toast-success-2-icon' // Green for success
            case 'error-2':
                return 'toast-error-2-icon' // Red for error
            case 'warning-2':
                return 'toast-warning-2-icon' // Yellow for warning
            default:
                return 'toast-white-icon' // Default icon color
        }
    }

    const getIcon = () => {
        let iconClass = ''
        let colorClass = ''

        switch (type) {
            case 'success-2':
                iconClass = 'ri-checkbox-circle-line'
                colorClass = 'text-[#5a6c19]'
                break
            case 'error-2':
                iconClass = 'ri-close-circle-line'
                colorClass = 'text-[#8e4a32]'
                break
            case 'warning-2':
                iconClass = 'ri-error-warning-line'
                colorClass = 'text-[#8d762e]'
                break
            default:
                return undefined
        }

        return (
            <div className="flex items-center justify-center">
                <i className={`${iconClass} text-[22px] ${colorClass}`} />
            </div>
        )
    }

    const getProgressBarColor = () => {
        switch (type) {
            case 'success-2':
                return 'toast-progress-success-2'
            case 'error-2':
                return 'toast-progress-error-2'
            case 'warning-2':
                return 'toast-progress-warning-2'
            default:
                return undefined
        }
    }

    const toastOptions: ToastOptions = {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        bodyStyle: {
            backgroundColor: getBackgroundColor(),
        },
        closeButton: false,
        icon: getIcon(),
        className: getIconColor(),
        progressClassName: getProgressBarColor(),
    }

    switch (type) {
        case 'success':
            toast.success(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'SUCCESS_TOAST'}
                />,
                toastOptions,
            )
            break
        case 'error':
            toast.error(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'ERROR_TOAST'}
                />,
                toastOptions,
            )
            break
        case 'info':
            toast.info(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'INFO_TOAST'}
                />,
                toastOptions,
            )
            break
        case 'warning':
            toast.warning(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'WARNING_TOAST'}
                />,
                toastOptions,
            )
            break
        case 'success-2':
            toast.success(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'SUCCESS_TOAST_2'}
                />,
                toastOptions,
            )
            break
        case 'error-2':
            toast.error(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'ERROR_TOAST_2'}
                />,
                toastOptions,
            )
            break
        case 'warning-2':
            toast.warning(
                <CustomToast
                    header={header}
                    message={message}
                    type={type}
                    dataTestId={'WARNING_TOAST_2'}
                />,
                toastOptions,
            )
            break
        case 'default':
            toast(
                <CustomToast header={header} message={message} type={type} />,
                toastOptions,
            )
            break
        default:
            break
    }
}
