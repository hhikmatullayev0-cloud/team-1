import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import uz from './locales/uz'
import ru from './locales/ru'
import en from './locales/en'

const saved = localStorage.getItem('lang')
const browserLang = (navigator.language || 'uz').slice(0, 2)

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: saved || (browserLang === 'ru' ? 'ru' : browserLang === 'en' ? 'en' : 'uz'),
  fallbackLng: 'uz',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng)
  document.documentElement.setAttribute('lang', lng)
})

export default i18n
