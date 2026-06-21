export interface ITheme {
    id: number
    isGlobalDefault: boolean
    themeName: string
    color1: string
    color2: string
    color3: string
    color4: string
    color5: string
    tag: string
}

export interface IUpdateTheme {
    id?: number
    isGlobalDefault?: boolean
    themeName?: string
    color1?: string
    color2?: string
    color3?: string
    color4?: string
    color5?: string
    tag: string
}
