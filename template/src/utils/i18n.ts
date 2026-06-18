import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { storage } from './secureStorage';
import en from '../assets/locales/en.json';
import bn from '../assets/locales/bn.json';

const STORED_LANGUAGE_KEY = 'language_store';

const getInitialLanguage = (): string => {
  try {
    const saved = storage.getString(STORED_LANGUAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.language || 'en';
    }
  } catch (e) {
    // Fallback to English
  }
  return 'en';
};

i18next
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      en: { translation: en },
      bn: { translation: bn },
    },
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18next;
