<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Models\HeroSlide;
use App\Models\Product;
use App\Models\Tag;
use Database\Seeders\CatalogSeeder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

/**
 * Replaces the catalogue (products, variants, categories, tags, hero slides
 * and their media) with the Mastermind demo catalogue. Users, contact
 * messages, settings and pages are kept (pages/settings are refreshed).
 */
class ResetCatalog extends Command
{
    protected $signature = 'mastermind:reset-catalog {--force : Skip the confirmation prompt}';

    protected $description = 'Delete the current catalogue and seed the Mastermind electronics & digital catalogue';

    public function handle(): int
    {
        $counts = sprintf(
            '%d products, %d categories, %d tags, %d hero slides',
            Product::count(), Category::count(), Tag::count(), HeroSlide::count(),
        );

        if (! $this->option('force') && ! $this->confirm("This permanently deletes {$counts} (and their images). Continue?")) {
            $this->info('Aborted — nothing changed.');

            return self::SUCCESS;
        }

        DB::transaction(function () {
            // Delete through Eloquent so Media Library removes the files too.
            Product::query()->with('media')->each(fn (Product $p) => $p->delete());
            HeroSlide::query()->with('media')->each(fn (HeroSlide $s) => $s->delete());
            Tag::query()->each(fn (Tag $t) => $t->delete());
            Category::query()->with('media')->get()->each(fn (Category $c) => $c->forceFill(['parent_id' => null])->saveQuietly());
            Category::query()->with('media')->each(fn (Category $c) => $c->delete());
            DB::table('product_category')->delete();
            DB::table('product_tag')->delete();
            DB::table('product_variants')->delete();

            $this->callSilent('db:seed', ['--class' => CatalogSeeder::class, '--force' => true]);
        });

        Cache::flush();

        $this->info(sprintf(
            'Done: %d products, %d categories, %d tags, %d hero slides.',
            Product::count(), Category::count(), Tag::count(), HeroSlide::count(),
        ));

        return self::SUCCESS;
    }
}
