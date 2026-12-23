import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ms from './locales/ms.json';
import landingEn from './locales/landing-en.json';
import landingMs from './locales/landing-ms.json';

const resources = {
    en: { translation: en, landing: landingEn },
    ms: { translation: ms, landing: landingMs },
};

const documentLocale =
    typeof document !== 'undefined'
        ? (document.documentElement.lang || 'en').split('-')[0].toLowerCase()
        : 'en';

const normalizedDoc = documentLocale === 'id' ? 'ms' : documentLocale;
const initialLocale = ['en', 'ms'].includes(normalizedDoc) ? normalizedDoc : 'en';

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: initialLocale,
        fallbackLng: 'en',
        supportedLngs: ['en', 'ms'],
        ns: ['translation', 'landing'],
        defaultNS: 'translation',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;

export const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'ms', name: 'Bahasa Melayu', nativeName: 'Bahasa Melayu' },
];
