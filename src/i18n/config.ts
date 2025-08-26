import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import enJSON from './locales/en'
import viJSON from './locales/vi'
import LanguageDetector from 'i18next-browser-languagedetector'

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'en-US': { translation: enJSON },
      'vi-VN': { translation: viJSON },
    },
    fallbackLng: 'en-US',
    debug: true,
    interpolation: {
      escapeValue: false,
      format: function (value, format) {
        if (format === 'uppercase') return value.toUpperCase()
        if (format === 'lowercase') return value.toLowerCase()
        if (format === 'capitalize')
          return `${value.substr(0, 1).toUpperCase()}${value.substr(1)}`
        return value
      },
    },
  })

export default i18next
