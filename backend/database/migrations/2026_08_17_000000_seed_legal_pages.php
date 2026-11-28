<?php

use App\Support\MastermindContent;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Seeds the three legal CMS pages (Refund Policy, Privacy Policy, Terms of
 * Service). Idempotent (updateOrInsert by slug) so it is safe to re-run and
 * the pages stay editable afterwards in the Filament admin. Content comes from
 * database/data/legal-pages.json (shared with the storefront).
 */
return new class extends Migration
{
    public function up(): void
    {
        $now = now();

        foreach (MastermindContent::legalPages() as $slug => $page) {
            DB::table('pages')->updateOrInsert(
                ['slug' => $slug],
                [
                    'title' => json_encode($page['title'], JSON_UNESCAPED_UNICODE),
                    'body' => json_encode($page['body'], JSON_UNESCAPED_UNICODE),
                    'meta_title' => json_encode($page['title'], JSON_UNESCAPED_UNICODE),
                    'meta_description' => json_encode($page['summary'], JSON_UNESCAPED_UNICODE),
                    'is_published' => true,
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
            );
        }
    }

    public function down(): void
    {
        DB::table('pages')
            ->whereIn('slug', ['refund-policy', 'privacy-policy', 'terms-of-service'])
            ->delete();
    }
};
