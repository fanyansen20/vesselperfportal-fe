import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import Backend from 'i18next-http-backend'

const prefferedLanguage = localStorage.getItem('i18nextLng') || 'en'

i18n.use(Backend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        lng: prefferedLanguage,
        supportedLngs: ['en', 'de', 'es', 'fr', 'id', 'ja', 'pl', 'zh'],
        debug: false,
        fallbackLng: 'en',
        nonExplicitSupportedLngs: true,
        backend: {
            loadPath: '/locales/{{lng}}/translation.json?v={{cacheBust}}',
            queryStringParams: { v: new Date().getTime() },
        },
    })

i18n.on('languageChanged', (lng) => {
    localStorage.setItem('i18nextLng', lng)
})

export default i18n
