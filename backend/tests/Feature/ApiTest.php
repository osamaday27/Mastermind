<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_health_reports_negotiated_locale(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertJsonPath('data.status', 'ok')
            ->assertJsonPath('data.locale', 'en');

        $this->getJson('/api/v1/health', ['Accept-Language' => 'ar'])
            ->assertOk()
            ->assertJsonPath('data.locale', 'ar');
    }

    public function test_categories_returns_nested_active_tree(): void
    {
        $res = $this->getJson('/api/v1/categories')->assertOk();

        $res->assertJsonStructure([
            'data' => [['id', 'slug', 'name', 'product_count', 'children']],
        ]);

        $electronics = collect($res->json('data'))->firstWhere('slug', 'electronics');
        $this->assertNotEmpty($electronics['children']);

        $childSlugs = collect($electronics['children'])->pluck('slug')->all();
        $this->assertContains('laptops', $childSlugs);
        $this->assertContains('phones-tablets', $childSlugs);
        $this->assertContains('audio', $childSlugs);
        $this->assertContains('gaming', $childSlugs);

        $digital = collect($res->json('data'))->firstWhere('slug', 'digital-products');
        $this->assertContains('gift-cards', collect($digital['children'])->pluck('slug')->all());
    }

    public function test_category_show_has_breadcrumbs_children_and_products(): void
    {
        $res = $this->getJson('/api/v1/categories/laptops')->assertOk();

        $res->assertJsonStructure([
            'data' => [
                'category' => ['slug', 'name'],
                'breadcrumbs',
                'children',
                'products' => [['slug', 'name', 'price']],
            ],
        ]);

        $this->assertSame('electronics', $res->json('data.breadcrumbs.0.slug'));
        $this->assertNotEmpty($res->json('data.products'));
    }

    public function test_products_index_envelope_and_pagination(): void
    {
        $res = $this->getJson('/api/v1/products')->assertOk();

        $res->assertJsonStructure([
            'data' => [[
                'id', 'slug', 'name', 'price', 'currency', 'egp_price',
                'egp_compare_at_price', 'usd_to_egp_rate', 'product_type', 'badges', 'image',
            ]],
            'links' => ['first', 'last', 'prev', 'next'],
            'meta' => ['current_page', 'last_page', 'per_page', 'total'],
        ]);

        $this->assertSame(12, $res->json('meta.total'));
        $this->assertSame(49.5, $res->json('data.0.usd_to_egp_rate'));
    }

    public function test_products_filters(): void
    {
        $this->assertSame(5, $this->getJson('/api/v1/products?featured=1')->json('meta.total'));

        // Parent categories include their whole subtree.
        $this->assertSame(8, $this->getJson('/api/v1/products?category=electronics')->json('meta.total'));
        $this->assertSame(4, $this->getJson('/api/v1/products?category=digital-products')->json('meta.total'));

        $this->assertSame(4, $this->getJson('/api/v1/products?tag=instant-delivery')->json('meta.total'));

        $this->assertSame(4, $this->getJson('/api/v1/products?badge=bestseller')->json('meta.total'));
        // Unknown badges are ignored rather than matching nothing.
        $this->assertSame(12, $this->getJson('/api/v1/products?badge=bogus')->json('meta.total'));

        $unknown = $this->getJson('/api/v1/products?category=does-not-exist')->assertOk();
        $this->assertSame(0, $unknown->json('meta.total'));
    }

    public function test_product_type_distinguishes_digital_goods(): void
    {
        $types = collect($this->getJson('/api/v1/products?per_page=48')->json('data'))
            ->pluck('product_type', 'slug');

        $this->assertSame('digital', $types['windows-11-pro-lifetime-licence-key']);
        $this->assertSame('physical', $types['samsung-galaxy-s25-256gb']);
        $this->assertSame(4, $types->filter(fn ($t) => $t === 'digital')->count());
    }

    public function test_products_search_and_sort(): void
    {
        // Case-insensitive name match (EN).
        $this->assertSame(1, $this->getJson('/api/v1/products?q=MACBOOK')->json('meta.total'));

        // Matches short_description, not just name.
        $this->assertSame(1, $this->getJson('/api/v1/products?q=compact%20brick')->json('meta.total'));

        // Localised search: Arabic term against the AR translation.
        $ar = $this->getJson('/api/v1/products?q='.urlencode('بطاقة'), ['Accept-Language' => 'ar']);
        $this->assertSame(2, $ar->json('meta.total'));

        $sorted = $this->getJson('/api/v1/products?sort=price')->assertOk();
        $prices = collect($sorted->json('data'))->pluck('price')->all();
        $this->assertSame($prices, collect($prices)->sort()->values()->all());
    }

    public function test_tags_grouped_by_type(): void
    {
        $res = $this->getJson('/api/v1/tags')->assertOk();

        $res->assertJsonStructure([
            'data' => [['type', 'label', 'tags' => [['id', 'type', 'slug', 'name']]]],
        ]);

        $types = collect($res->json('data'))->pluck('type')->all();
        $this->assertSame(['brand', 'platform', 'feature'], $types);

        // Names resolve to the negotiated locale.
        $ar = $this->getJson('/api/v1/tags', ['Accept-Language' => 'ar'])->json('data');
        $arTags = collect($ar)->pluck('tags')->flatten(1)->pluck('name');
        $this->assertTrue($arTags->contains('عزل الضوضاء'));
    }

    public function test_product_show_full_payload(): void
    {
        $res = $this->getJson('/api/v1/products/playstation-store-gift-card-50-us')->assertOk();

        $res->assertJsonStructure([
            'data' => [
                'slug', 'sku', 'description', 'ingredients', 'benefits', 'how_to_use',
                'gallery', 'variants' => [['name', 'sku', 'egp_price', 'is_default']],
                'tags', 'categories', 'meta' => ['title', 'description'], 'related',
            ],
        ]);

        $this->assertIsArray($res->json('data.benefits'));
        $this->assertCount(4, $res->json('data.variants'));
        $this->assertSame('digital', $res->json('data.product_type'));
        $this->assertEquals(2475.0, $res->json('data.egp_price'));
    }

    public function test_translatable_fields_resolve_per_locale(): void
    {
        $slug = 'samsung-galaxy-s25-256gb';

        $this->assertSame(
            'Samsung Galaxy S25 — 256GB',
            $this->getJson("/api/v1/products/{$slug}", ['Accept-Language' => 'en'])->json('data.name')
        );
        $this->assertSame(
            'سامسونج جالاكسي S25 — 256 جيجا',
            $this->getJson("/api/v1/products/{$slug}", ['Accept-Language' => 'ar'])->json('data.name')
        );

        // French is no longer offered: it falls back to the default locale.
        $this->assertSame(
            'Samsung Galaxy S25 — 256GB',
            $this->getJson("/api/v1/products/{$slug}", ['Accept-Language' => 'fr'])->json('data.name')
        );

        // ?locale= fallback when no Accept-Language header is sent.
        $this->assertSame(
            'سامسونج جالاكسي S25 — 256 جيجا',
            $this->getJson("/api/v1/products/{$slug}?locale=ar")->json('data.name')
        );
    }

    public function test_home_composite_payload(): void
    {
        $res = $this->getJson('/api/v1/home')->assertOk();

        $res->assertJsonStructure([
            'data' => ['hero', 'featured', 'newest', 'categories'],
        ]);

        $this->assertCount(3, $res->json('data.hero'));
        $this->assertNotEmpty($res->json('data.featured'));
        $this->assertNotEmpty($res->json('data.categories'));
    }

    public function test_page_and_settings_endpoints(): void
    {
        $this->getJson('/api/v1/pages/our-story')
            ->assertOk()
            ->assertJsonPath('data.slug', 'our-story')
            ->assertJsonPath('data.title', 'About Mastermind');

        $this->getJson('/api/v1/pages/refund-policy', ['Accept-Language' => 'ar'])
            ->assertOk()
            ->assertJsonPath('data.title', 'سياسة الاستبدال والاسترجاع');

        $settings = $this->getJson('/api/v1/settings')
            ->assertOk()
            ->assertJsonPath('data.site_name', 'Mastermind')
            ->assertJsonPath('data.contact_email', 'osamaday27@gmail.com')
            ->assertJsonPath('data.contact_phone', '+201090718857')
            ->assertJsonPath('data.whatsapp_number', '+201090718857')
            ->assertJsonPath('data.address', 'Cairo, Egypt')
            ->assertJsonPath('data.usd_to_egp_rate', '49.5')
            ->json('data');

        $this->assertArrayNotHasKey('egypt_phone', $settings);
    }

    public function test_contact_message_is_validated_and_stored(): void
    {
        $payload = [
            'name' => 'Amina Ndiaye',
            'email' => 'amina@example.com',
            'phone' => '+221 77 000 0000',
            'subject' => 'Product question',
            'message' => 'I would like help choosing the right laptop for design work.',
        ];

        $this->postJson('/api/v1/contact', $payload)
            ->assertCreated()
            ->assertJsonStructure(['data' => ['id', 'message']]);

        $this->assertDatabaseHas(ContactMessage::class, [
            'email' => 'amina@example.com',
            'locale' => 'en',
            'is_read' => false,
        ]);

        $this->postJson('/api/v1/contact', [
            'name' => '',
            'email' => 'not-an-email',
            'message' => 'short',
        ])->assertUnprocessable()->assertJsonValidationErrors([
            'name',
            'email',
            'message',
        ]);
    }

    public function test_missing_resources_return_404(): void
    {
        $this->getJson('/api/v1/products/nope')->assertNotFound();
        $this->getJson('/api/v1/categories/nope')->assertNotFound();
        $this->getJson('/api/v1/pages/nope')->assertNotFound();
    }
}
