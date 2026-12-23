<?php

namespace Tests\Feature;

use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicSeoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // The `setup.gate` middleware unlocks public pages only after installation completes.
        Setting::set('app_setup_completed', true);
    }

    public function test_public_page_has_server_rendered_metadata(): void
    {
        $response = $this->get('/features');

        $response->assertOk();
        $response->assertSee(
            '<title data-inertia>POS Features: Checkout, Inventory, CRM &amp; Reports â€” KiraPOS</title>',
            false
        );
        $response->assertSee(
            '<link rel="canonical" href="'.url('/features').'" data-inertia="canonical">',
            false
        );
        $response->assertSee(
            '<link rel="alternate" hreflang="ms" href="'.url('/features').'?lang=ms" data-inertia="alternate-ms">',
            false
        );
    }

    public function test_malay_public_page_uses_malay_metadata(): void
    {
        $response = $this->get('/features?lang=ms');

        $response->assertOk();
        $response->assertSee('<html lang="ms">', false);
        $response->assertSee(
            '<title data-inertia>Ciri KiraPOS: Juruwang, Stok, CRM &amp; Laporan â€” KiraPOS</title>',
            false
        );
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Public/Features')
            ->where('seo.locale', 'ms')
            ->where('seo.canonical', url('/features').'?lang=ms')
        );
    }

    public function test_accept_language_does_not_change_public_page_locale(): void
    {
        $response = $this->withHeader('Accept-Language', 'ms-MY,ms;q=0.9')->get('/features');

        $response->assertOk();
        $response->assertSee('<html lang="en">', false);
        $response->assertInertia(fn (Assert $page) => $page
            ->where('seo.locale', 'en')
            ->where('seo.canonical', url('/features'))
        );
    }

    public function test_login_is_noindex(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow');
    }

    public function test_sitemap_and_robots_are_publishable(): void
    {
        $sitemap = file_get_contents(public_path('sitemap.xml'));
        $robots = file_get_contents(public_path('robots.txt'));

        $this->assertStringContainsString('<loc>https://pos.ashrafsyhmie.my/features</loc>', $sitemap);
        $this->assertStringContainsString('hreflang="ms"', $sitemap);
        $this->assertStringContainsString('Sitemap: https://pos.ashrafsyhmie.my/sitemap.xml', $robots);
        $this->assertStringContainsString('Disallow: /dashboard', $robots);
    }
}
