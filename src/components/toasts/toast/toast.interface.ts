export interface IToastProps {
    header: string
    message?: string
    type:
        | 'success'
        | 'error'
        | 'info'
        | 'warning'
        | 'success-2'
        | 'error-2'
        | 'info-2'
        | 'warning-2'
        | 'default'
    dataTestId?: string
}
export interface IToastService {
    show: boolean
    toast: IToastProps
}
