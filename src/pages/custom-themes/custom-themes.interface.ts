import { ChartStyle } from 'pages/dashboard/dashboard.interface'

export interface ICustomThemesForm {
    chartType: ChartStyle
    themeName: string
    chartTheme: {
        name: string
        colors: string[]
    }
    tempColors: string[]
    chartSectionsData: Object[]
    chartColorThemes: Record<string, { light: string[]; dark: string[] }>
    chartColorThemesBgClassNames: Record<string, string[]>
    chartColorThemesBorderClassNames: Record<string, string[]>
}

export type IActionName =
    | 'edit'
    | 'rename'
    | 'delete'
    | 'create'
    | 'default'
    | null
