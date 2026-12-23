import { useCallback, useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import i18n from '@/i18n';

export type SupportedLocale = 'en' | 'ms';

export const AVAILABLE_LANGUAGES: ReadonlyArray<{
    code: SupportedLocale;
    name: string;
    flag: string;
}> = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾' },
];

function normalizeLocale(value?: string | null): SupportedLocale {
    const low = (value ?? '').toLowerCase();
    return low.startsWith('ms') || low.startsWith('id') ? 'ms' : 'en';
}

function applyClientLocale(locale: SupportedLocale) {
    if (typeof document !== 'undefined') {
        document.documentElement.lang = locale;
        document.cookie = `locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    }
    if (i18n.language !== locale) {
        void i18n.changeLanguage(locale);
    }
}

export function useLanguageSwitcher() {
    const pageProps = usePage().props as unknown as { locale?: { current?: string } };
    const currentLocale: SupportedLocale = normalizeLocale(
        pageProps.locale?.current ?? i18n.language,
    );
    const [switching, setSwitching] = useState(false);

    const switchLanguage = useCallback(
        (targetLocale?: SupportedLocale) => {
            const nextLocale: SupportedLocale =
                targetLocale ?? (currentLocale === 'en' ? 'ms' : 'en');

            if (switching || nextLocale === currentLocale) {
                return;
            }

            const previousLocale = currentLocale;
            setSwitching(true);
            applyClientLocale(nextLocale);

            router.post(
                route('language.switch'),
                { locale: nextLocale },
                {
                    preserveScroll: true,
                    preserveState: true,
                    onError: () => {
                        applyClientLocale(previousLocale);
                    },
                    onFinish: () => {
                        setSwitching(false);
                    },
                },
            );
        },
        [currentLocale, switching],
    );

    return {
        currentLocale,
        switching,
        languages: AVAILABLE_LANGUAGES,
        switchLanguage,
    };
}
