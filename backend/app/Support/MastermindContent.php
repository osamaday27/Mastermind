<?php

namespace App\Support;

/**
 * Canonical Mastermind brand content shared by the rebrand migration and the
 * database seeders: contact settings, the About / Contact CMS pages and the
 * legal pages. Legal bodies live in database/data/legal-pages.json, generated
 * from the storefront's src/content/legal.ts so both stay word-for-word equal.
 */
class MastermindContent
{
    public const EMAIL = 'osamaday27@gmail.com';

    public const PHONE = '+201090718857';

    public const PHONE_DISPLAY = '+20 109 071 8857';

    /** @return array<string, string> Setting key => value. */
    public static function settings(): array
    {
        return [
            'site_name' => 'Mastermind',
            'tagline' => 'Genuine electronics and instant digital products.',
            'contact_email' => self::EMAIL,
            'contact_phone' => self::PHONE,
            'whatsapp_number' => self::PHONE,
            'address' => 'Cairo, Egypt',
            'instagram_url' => '',
            'facebook_url' => '',
            'tiktok_url' => '',
        ];
    }

    /** Settings from the previous brand that no longer apply. */
    public static function obsoleteSettings(): array
    {
        return ['egypt_phone'];
    }

    /**
     * CMS pages keyed by slug: title / body / meta per locale.
     *
     * @return array<string, array{title: array<string,string>, body: array<string,string>, meta_title: array<string,string>, meta_description: array<string,string>}>
     */
    public static function pages(): array
    {
        $email = self::EMAIL;
        $phone = self::PHONE_DISPLAY;
        $tel = self::PHONE;

        $pages = [
            'our-story' => [
                'title' => ['en' => 'About Mastermind', 'ar' => 'عن Mastermind'],
                'body' => [
                    'en' => '<p>Mastermind is an online store for genuine electronics and instant digital products. We bring together laptops, phones, audio, wearables and accessories with official software licences, subscriptions and gift cards — in one clear, honest catalogue.</p>'
                        .'<h2>What we promise</h2><ul><li>Genuine products from authorised distributors, with full manufacturer warranty.</li><li>Digital keys delivered by email or WhatsApp within minutes.</li><li>Clear prices in USD with an EGP estimate, and no hidden fees.</li><li>Real people who help you choose before you buy.</li></ul>',
                    'ar' => '<p>Mastermind متجر إلكتروني للإلكترونيات الأصلية والمنتجات الرقمية الفورية. نجمع اللابتوبات والموبايلات والصوتيات والساعات الذكية والإكسسوارات مع تراخيص البرامج الرسمية والاشتراكات وبطاقات الهدايا — في كتالوج واحد واضح وصادق.</p>'
                        .'<h2>وعدنا لك</h2><ul><li>منتجات أصلية من موزّعين معتمدين بضمان الشركة المصنّعة الكامل.</li><li>مفاتيح رقمية تصلك بالبريد أو واتساب خلال دقائق.</li><li>أسعار واضحة بالدولار مع تقدير بالجنيه، بدون رسوم مخفية.</li><li>فريق حقيقي يساعدك تختار قبل الشراء.</li></ul>',
                ],
                'meta_title' => ['en' => 'About Mastermind', 'ar' => 'عن Mastermind'],
                'meta_description' => [
                    'en' => 'Mastermind — genuine electronics and instant digital products.',
                    'ar' => 'Mastermind — إلكترونيات أصلية ومنتجات رقمية فورية.',
                ],
            ],
            'contact' => [
                'title' => ['en' => 'Contact us', 'ar' => 'تواصل معنا'],
                'body' => [
                    'en' => "<p>Questions about a product, an order or a licence key? The Mastermind team is here to help.</p><ul><li><strong>Email:</strong> <a href=\"mailto:{$email}\">{$email}</a></li><li><strong>Phone / WhatsApp:</strong> <a href=\"tel:{$tel}\">{$phone}</a></li><li><strong>Location:</strong> Cairo, Egypt</li></ul>",
                    'ar' => "<p>عندك سؤال عن منتج أو طلب أو مفتاح ترخيص؟ فريق Mastermind جاهز لمساعدتك.</p><ul><li><strong>البريد الإلكتروني:</strong> <a href=\"mailto:{$email}\">{$email}</a></li><li><strong>الهاتف / واتساب:</strong> <a href=\"tel:{$tel}\">{$phone}</a></li><li><strong>الموقع:</strong> القاهرة، مصر</li></ul>",
                ],
                'meta_title' => ['en' => 'Contact Mastermind', 'ar' => 'تواصل مع Mastermind'],
                'meta_description' => [
                    'en' => 'Reach the Mastermind team by email, phone or WhatsApp.',
                    'ar' => 'تواصل مع فريق Mastermind عبر البريد أو الهاتف أو واتساب.',
                ],
            ],
        ];

        foreach (self::legalPages() as $slug => $legal) {
            $pages[$slug] = [
                'title' => $legal['title'],
                'body' => $legal['body'],
                'meta_title' => $legal['title'],
                'meta_description' => $legal['summary'],
            ];
        }

        return $pages;
    }

    /** @return array<string, array{title: array<string,string>, summary: array<string,string>, body: array<string,string>}> */
    public static function legalPages(): array
    {
        $path = database_path('data/legal-pages.json');

        return json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);
    }
}
