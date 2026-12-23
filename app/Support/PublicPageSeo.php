<?php

namespace App\Support;

class PublicPageSeo
{
    /**
     * Build server-side SEO metadata for a public marketing page.
     *
     * @return array{
     *     title: string,
     *     description: string,
     *     locale: string,
     *     ogLocale: string,
     *     ogLocaleAlternate: string,
     *     canonical: string,
     *     alternates: array{en: string, ms: string, 'x-default': string},
     *     image: string,
     *     imageWidth: int,
     *     imageHeight: int,
     *     imageAlt: string,
     *     schema: array<string, mixed>
     * }
     */
    public static function for(string $page): array
    {
        $locale = in_array(app()->getLocale(), ['en', 'ms'], true) ? app()->getLocale() : 'en';
        $path = match ($page) {
            'home' => '/',
            'features' => '/features',
            'documentation' => '/documentation',
            'roadmap' => '/roadmap',
            'contributing' => '/contributing',
        };

        $site = rtrim(url('/'), '/');
        $base = $path === '/' ? $site.'/' : $site.$path;
        $canonical = $locale === 'ms' ? $base.'?lang=ms' : $base;
        $translationKey = "seo.pages.{$page}";

        return [
            'title' => __("{$translationKey}.title"),
            'description' => __("{$translationKey}.description"),
            'locale' => $locale,
            'ogLocale' => $locale === 'ms' ? 'ms_MY' : 'en_MY',
            'ogLocaleAlternate' => $locale === 'ms' ? 'en_MY' : 'ms_MY',
            'canonical' => $canonical,
            'alternates' => [
                'en' => $base,
                'ms' => $base.'?lang=ms',
                'x-default' => $base,
            ],
            'image' => $site.'/images/og-image.png',
            'imageWidth' => 1200,
            'imageHeight' => 630,
            'imageAlt' => __('seo.image_alt'),
            'schema' => self::schema($locale),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private static function schema(string $locale): array
    {
        $site = rtrim(url('/'), '/').'/';
        $authorId = $site.'#author';

        return [
            '@'.'context' => 'https://schema.org',
            '@graph' => [
                [
                    '@type' => 'WebSite',
                    '@id' => $site.'#website',
                    'name' => 'KiraPOS',
                    'url' => $site,
                    'inLanguage' => $locale,
                    'publisher' => ['@id' => $authorId],
                ],
                [
                    '@type' => 'Person',
                    '@id' => $authorId,
                    'name' => 'Ashraf Syahmie',
                    'url' => $site,
                    'sameAs' => ['https://github.com/ashrafsyhmie'],
                ],
                [
                    '@type' => 'SoftwareApplication',
                    'name' => 'KiraPOS',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web',
                    'url' => $site,
                    'author' => ['@id' => $authorId],
                    'creator' => ['@id' => $authorId],
                    'codeRepository' => 'https://github.com/ashrafsyhmie/kirapos',
                    'license' => 'https://www.gnu.org/licenses/agpl-3.0.html',
                    'offers' => [
                        '@type' => 'Offer',
                        'price' => '0',
                        'priceCurrency' => 'MYR',
                    ],
                ],
            ],
        ];
    }
}
