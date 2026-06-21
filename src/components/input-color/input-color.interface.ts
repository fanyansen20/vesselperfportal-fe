import { IFormInput } from 'loglines-component'
import { IActionName } from 'pages/custom-themes/custom-themes.interface'
import { ITheme } from 'repository/interface/theme.interface'

export interface IInputColorProps extends IFormInput {
    parentClassName?: string
    chartThemeDetail?: ITheme
    actionName?: IActionName
    index?: number
    form?: any
}
