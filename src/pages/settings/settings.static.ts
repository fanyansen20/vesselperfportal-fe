import { IDropdownItem } from 'loglines-component'
import { ISettings } from './settings.interface'

export const languageOptions: IDropdownItem[] = [
    { label: 'English', value: 'en' },
    { label: 'Chinese', value: 'zh' },
]

export const initialValues: ISettings = {
    visualPreference: 'light',
    notification: true,
    language: 'en',
}

export const visualPreferenceMap: Record<string, string> = {
    light: 'Light',
    dark: 'Dark',
}

export const visualPreferenceReverseMap: Record<string, string> =
    Object.entries(visualPreferenceMap).reduce(
        (acc, [key, value]) => {
            acc[value] = key
            return acc
        },
        {} as Record<string, string>,
    )
