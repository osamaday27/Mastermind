<?php

use App\Models\Setting;
use App\Support\MastermindContent;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Rebrands an existing installation from the former cosmetics store to
 * Mastermind (electronics + digital products):
 *  - products.product_type (physical | digital)
 *  - tag groups skin_type/concern/highlight → brand/feature
 *  - contact & brand settings, CMS About / Contact / legal pages
 * Catalog rows (products, categories, slides) are left untouched; reseed them
 * with `php artisan db:seed --class=CatalogSeeder` after clearing demo data.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('products', 'product_type')) {
            Schema::table('products', function (Blueprint $table) {
                $table->string('product_type', 20)->default('physical')->after('sku')->index();
            });
        }

        DB::table('tags')->where('type', 'skin_type')->update(['type' => 'brand']);
        DB::table('tags')->whereIn('type', ['concern', 'highlight'])->update(['type' => 'feature']);
        Schema::table('tags', function (Blueprint $table) {
            $table->string('type')->default('feature')->change();
        });

        foreach (MastermindContent::settings() as $key => $value) {
            Setting::set($key, $value);
        }
        Setting::query()->whereIn('key', MastermindContent::obsoleteSettings())->delete();

        $now = now();
        foreach (MastermindContent::pages() as $slug => $page) {
            $exists = DB::table('pages')->where('slug', $slug)->exists();
            DB::table('pages')->updateOrInsert(
                ['slug' => $slug],
                [
                    'title' => json_encode($page['title'], JSON_UNESCAPED_UNICODE),
                    'body' => json_encode($page['body'], JSON_UNESCAPED_UNICODE),
                    'meta_title' => json_encode($page['meta_title'], JSON_UNESCAPED_UNICODE),
                    'meta_description' => json_encode($page['meta_description'], JSON_UNESCAPED_UNICODE),
                    'is_published' => true,
                    'updated_at' => $now,
                    ...($exists ? [] : ['created_at' => $now]),
                ],
            );
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('products', 'product_type')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropIndex(['product_type']);
                $table->dropColumn('product_type');
            });
        }

        DB::table('tags')->where('type', 'brand')->update(['type' => 'skin_type']);
        DB::table('tags')->whereIn('type', ['feature', 'platform'])->update(['type' => 'concern']);
        Schema::table('tags', function (Blueprint $table) {
            $table->string('type')->default('concern')->change();
        });
        // Settings and page content are not restored: the previous brand copy is gone.
    }
};
