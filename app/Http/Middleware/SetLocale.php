<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public function handle(Request $request, Closure $next): Response
    {
        $availableLocales = ['en', 'ms'];
        $defaultLocale = 'en';
        $locale = $this->normalize($request->query('lang'));

        if (! in_array($locale, $availableLocales, true)) {
            $locale = null;
        }

        if ($locale === null && ! $this->isPublicPage($request)) {
            if ($request->user() && $request->user()->locale) {
                $locale = $this->normalize($request->user()->locale);
            } elseif ($request->session()->has('locale')) {
                $locale = $this->normalize($request->session()->get('locale'));
            } elseif ($request->cookie('locale')) {
                $locale = $this->normalize($request->cookie('locale'));
            }
        }

        if (! in_array($locale, $availableLocales, true)) {
            $locale = $defaultLocale;
        }

        app()->setLocale($locale);

        return $next($request);
    }

    private function normalize(mixed $locale): ?string
    {
        if (! is_string($locale) || $locale === '') {
            return null;
        }

        $code = strtolower(explode('-', $locale)[0]);

        return $code === 'id' ? 'ms' : $code;
    }

    private function isPublicPage(Request $request): bool
    {
        $path = trim($request->path(), '/');

        return $path === '' || in_array($path, ['features', 'documentation', 'roadmap', 'contributing'], true);
    }
}
