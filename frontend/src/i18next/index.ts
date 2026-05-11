import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { LANGUAGES } from '@/utils/Constants'
import LanguageDetector from 'i18next-browser-languagedetector'

// Import translation files
import en from './locales/en'
import vi from './locales/vi'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { ...en },
      vi: { ...vi },
    },
    // lng: LANGUAGES.ENGLISH,
    fallbackLng: LANGUAGES.ENGLISH,
    ns: [...Object.keys(en), ...Object.keys(vi)],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
  })

export default i18n
