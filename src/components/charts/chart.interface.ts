import { ICustomThemesForm } from 'pages/custom-themes/custom-themes.interface'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'

export interface IFormattedData {
    name: string
    value?: number
    fill?: string
    percentage?: number
    valueTooltip?: number
}

export type ChartContext = IDashboardInitialValues & Partial<ICustomThemesForm>
