<?php

namespace Database\Seeders;

use App\Enums\LinkType;
use App\Enums\ProductBadge;
use App\Enums\ProductType;
use App\Enums\TagType;
use App\Models\Category;
use App\Models\HeroSlide;
use App\Models\Page;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Tag;
use App\Support\MastermindContent;
use Illuminate\Database\Seeder;

/**
 * Mastermind demo catalogue: electronics and digital products (EN / AR).
 * Products ship without photos; the storefront renders a clean monochrome
 * placeholder until images are uploaded in the admin.
 */
class CatalogSeeder extends Seeder
{
    /** @var array<string, Category> */
    protected array $cat = [];

    /** @var array<string, Tag> */
    protected array $tag = [];

    public function run(): void
    {
        $this->seedCategories();
        $this->seedTags();
        $this->seedProducts();
        $this->seedHeroSlides();
        $this->seedPages();
        $this->seedSettings();
    }

    protected function makeCategory(string $key, array $name, ?string $parentKey = null, ?array $description = null): Category
    {
        $category = new Category(['name' => $name, 'description' => $description, 'is_active' => true]);

        if ($parentKey && isset($this->cat[$parentKey])) {
            $this->cat[$parentKey]->appendNode($category);
        } else {
            $category->save();
        }

        return $this->cat[$key] = $category;
    }

    protected function seedCategories(): void
    {
        $this->makeCategory('electronics', ['en' => 'Electronics', 'ar' => 'الإلكترونيات'], null, [
            'en' => 'Genuine devices and accessories with official warranty.',
            'ar' => 'أجهزة وإكسسوارات أصلية بضمان رسمي.',
        ]);
        $this->makeCategory('digital', ['en' => 'Digital Products', 'ar' => 'المنتجات الرقمية'], null, [
            'en' => 'Software licences, subscriptions and gift cards — delivered in minutes.',
            'ar' => 'تراخيص برامج واشتراكات وبطاقات هدايا — تصلك خلال دقائق.',
        ]);

        $this->makeCategory('laptops', ['en' => 'Laptops', 'ar' => 'لابتوبات'], 'electronics');
        $this->makeCategory('phones', ['en' => 'Phones & Tablets', 'ar' => 'موبايلات وتابلت'], 'electronics');
        $this->makeCategory('audio', ['en' => 'Audio', 'ar' => 'صوتيات'], 'electronics');
        $this->makeCategory('wearables', ['en' => 'Wearables', 'ar' => 'ساعات ذكية'], 'electronics');
        $this->makeCategory('gaming', ['en' => 'Gaming', 'ar' => 'ألعاب'], 'electronics');
        $this->makeCategory('accessories', ['en' => 'Accessories', 'ar' => 'إكسسوارات'], 'electronics');

        $this->makeCategory('software', ['en' => 'Software & Licences', 'ar' => 'برامج وتراخيص'], 'digital');
        $this->makeCategory('subscriptions', ['en' => 'Subscriptions', 'ar' => 'اشتراكات'], 'digital');
        $this->makeCategory('giftcards', ['en' => 'Gift Cards', 'ar' => 'بطاقات هدايا'], 'digital');
    }

    protected function makeTag(string $key, TagType $type, array $name): void
    {
        $this->tag[$key] = Tag::create(['type' => $type, 'name' => $name, 'is_active' => true]);
    }

    protected function seedTags(): void
    {
        foreach (['apple' => 'Apple', 'samsung' => 'Samsung', 'lenovo' => 'Lenovo', 'sony' => 'Sony', 'microsoft' => 'Microsoft', 'anker' => 'Anker'] as $key => $brand) {
            $this->makeTag($key, TagType::Brand, ['en' => $brand, 'ar' => $brand]);
        }

        $this->makeTag('windows', TagType::Platform, ['en' => 'Windows', 'ar' => 'ويندوز']);
        $this->makeTag('macos', TagType::Platform, ['en' => 'macOS', 'ar' => 'ماك']);
        $this->makeTag('playstation', TagType::Platform, ['en' => 'PlayStation', 'ar' => 'بلايستيشن']);
        $this->makeTag('steam', TagType::Platform, ['en' => 'Steam', 'ar' => 'ستيم']);

        $this->makeTag('anc', TagType::Feature, ['en' => 'Noise cancelling', 'ar' => 'عزل الضوضاء']);
        $this->makeTag('wireless', TagType::Feature, ['en' => 'Wireless', 'ar' => 'لاسلكي']);
        $this->makeTag('5g', TagType::Feature, ['en' => '5G', 'ar' => '5G']);
        $this->makeTag('fast-charging', TagType::Feature, ['en' => 'Fast charging', 'ar' => 'شحن سريع']);
        $this->makeTag('instant', TagType::Feature, ['en' => 'Instant delivery', 'ar' => 'تسليم فوري']);
    }

    protected function seedProducts(): void
    {
        foreach ($this->products() as $data) {
            $product = Product::create([
                'product_type' => $data['type'] ?? ProductType::Physical,
                'name' => $data['name'],
                'short_description' => $data['short'],
                'description' => $data['description'],
                'ingredients' => $data['specs'],
                'benefits' => $data['highlights'],
                'how_to_use' => $data['setup'],
                'price' => $data['price'],
                'compare_at_price' => $data['compare_at'] ?? null,
                'currency' => 'USD',
                'is_active' => true,
                'is_featured' => $data['featured'] ?? false,
                'badges' => $data['badges'] ?? [],
                'primary_category_id' => $this->cat[$data['category']]->id,
            ]);

            $product->categories()->sync([
                $this->cat[$data['category']]->id,
                $this->cat[$data['category']]->parent_id,
            ]);
            $product->tags()->sync(collect($data['tags'])->map(fn ($k) => $this->tag[$k]->id)->all());

            foreach ($data['variants'] ?? [] as $i => $variant) {
                $product->variants()->create([
                    'name' => $variant['name'],
                    'sku' => $variant['sku'] ?? null,
                    'price' => $variant['price'] ?? null,
                    'sort_order' => $i,
                    'is_default' => $i === 0,
                    'is_active' => true,
                ]);
            }
        }
    }

    protected function products(): array
    {
        $digitalSetup = [
            'en' => ['Complete your order', 'Receive the code by email / WhatsApp within minutes', 'Redeem it on the official platform'],
            'ar' => ['أكمل طلبك', 'استلم الكود بالبريد / واتساب خلال دقائق', 'فعّله على المنصة الرسمية'],
        ];

        return [
            [
                'category' => 'laptops', 'price' => 1148.00, 'compare_at' => 1349.00,
                'featured' => true, 'badges' => [ProductBadge::Bestseller->value],
                'tags' => ['lenovo', 'windows'],
                'name' => ['en' => 'Lenovo ThinkPad E16 Gen 2 — 16" WUXGA, Core Ultra 7', 'ar' => 'لينوفو ثينك باد E16 الجيل الثاني — 16 بوصة، Core Ultra 7'],
                'short' => ['en' => 'Business laptop with a 16" display, 32GB RAM and all-day battery.', 'ar' => 'لابتوب أعمال بشاشة 16 بوصة وذاكرة 32 جيجا وبطارية تدوم طوال اليوم.'],
                'description' => ['en' => 'A dependable 16-inch workhorse with Intel Core Ultra 7, a sharp WUXGA anti-glare display, a spill-resistant keyboard and the security features businesses expect.', 'ar' => 'لابتوب عملي بشاشة 16 بوصة ومعالج Intel Core Ultra 7 وشاشة WUXGA مضادة للانعكاس ولوحة مفاتيح مقاومة للسوائل وميزات أمان تحتاجها الشركات.'],
                'specs' => ['en' => 'Intel Core Ultra 7 155H · 32GB DDR5 · 1TB NVMe SSD · 16" WUXGA IPS 300 nits · Wi-Fi 6E · Windows 11 Pro', 'ar' => 'Intel Core Ultra 7 155H · ذاكرة 32 جيجا DDR5 · تخزين 1 تيرا NVMe · شاشة 16 بوصة WUXGA IPS · Wi-Fi 6E · ويندوز 11 برو'],
                'highlights' => ['en' => ['Intel Core Ultra 7 with AI boost', '32GB RAM for heavy multitasking', 'Spill-resistant keyboard', 'Fingerprint reader & privacy shutter'], 'ar' => ['معالج Intel Core Ultra 7 مع تسريع الذكاء الاصطناعي', 'ذاكرة 32 جيجا لتعدد المهام', 'لوحة مفاتيح مقاومة للسوائل', 'قارئ بصمة وغطاء كاميرا للخصوصية']],
                'setup' => ['en' => ['Charge fully before first use', 'Sign in to Windows and run updates', 'Register warranty on the Lenovo support site'], 'ar' => ['اشحن الجهاز بالكامل قبل أول استخدام', 'سجّل الدخول لويندوز وشغّل التحديثات', 'سجّل الضمان على موقع دعم لينوفو']],
                'variants' => [['name' => '32GB / 1TB', 'sku' => 'LNV-E16G2-32-1T'], ['name' => '16GB / 512GB', 'sku' => 'LNV-E16G2-16-512', 'price' => 949.00]],
            ],
            [
                'category' => 'laptops', 'price' => 1299.00,
                'badges' => [ProductBadge::NewArrival->value],
                'tags' => ['apple', 'macos'],
                'name' => ['en' => 'MacBook Air 13" — M3, 16GB, 512GB', 'ar' => 'ماك بوك إير 13 بوصة — M3، 16 جيجا، 512 جيجا'],
                'short' => ['en' => 'Thin, silent and fast — up to 18 hours of battery life.', 'ar' => 'نحيف وصامت وسريع — بطارية تصل إلى 18 ساعة.'],
                'description' => ['en' => 'The M3 chip makes everyday work and creative apps feel instant, in a fanless design that weighs just 1.24 kg.', 'ar' => 'شريحة M3 تجعل العمل اليومي وتطبيقات الإبداع فورية، بتصميم بدون مروحة ووزن 1.24 كجم فقط.'],
                'specs' => ['en' => 'Apple M3 (8-core CPU, 10-core GPU) · 16GB unified memory · 512GB SSD · 13.6" Liquid Retina · 2× Thunderbolt · MagSafe 3', 'ar' => 'شريحة Apple M3 · ذاكرة موحدة 16 جيجا · تخزين 512 جيجا · شاشة Liquid Retina مقاس 13.6 · منفذا Thunderbolt · MagSafe 3'],
                'highlights' => ['en' => ['Fanless and completely silent', 'Up to 18 hours of battery', 'Supports two external displays (lid closed)'], 'ar' => ['بدون مروحة وصامت تمامًا', 'بطارية حتى 18 ساعة', 'يدعم شاشتين خارجيتين (مع غلق الغطاء)']],
                'setup' => ['en' => ['Open the lid to power on', 'Sign in with your Apple ID', 'Migrate data from your old Mac if needed'], 'ar' => ['افتح الغطاء للتشغيل', 'سجّل الدخول بحساب Apple ID', 'انقل بياناتك من الماك القديم عند الحاجة']],
                'variants' => [['name' => 'Midnight', 'sku' => 'APL-MBA13-M3-MID'], ['name' => 'Starlight', 'sku' => 'APL-MBA13-M3-STL'], ['name' => 'Space Gray', 'sku' => 'APL-MBA13-M3-SG']],
            ],
            [
                'category' => 'phones', 'price' => 899.00, 'compare_at' => 999.00,
                'featured' => true, 'badges' => [ProductBadge::Bestseller->value],
                'tags' => ['samsung', '5g', 'fast-charging'],
                'name' => ['en' => 'Samsung Galaxy S25 — 256GB', 'ar' => 'سامسونج جالاكسي S25 — 256 جيجا'],
                'short' => ['en' => 'Compact flagship with Galaxy AI and a 50MP triple camera.', 'ar' => 'هاتف رائد بحجم مدمج مع Galaxy AI وكاميرا ثلاثية 50 ميجا.'],
                'description' => ['en' => 'A 6.2-inch flagship with Snapdragon 8 Elite, a bright 120Hz display and seven years of OS updates.', 'ar' => 'هاتف رائد بشاشة 6.2 بوصة ومعالج Snapdragon 8 Elite وشاشة 120 هرتز ساطعة وتحديثات نظام لمدة سبع سنوات.'],
                'specs' => ['en' => 'Snapdragon 8 Elite · 12GB RAM · 256GB · 6.2" FHD+ 120Hz AMOLED · 50MP + 12MP + 10MP · 4000 mAh · 25W charging', 'ar' => 'Snapdragon 8 Elite · رام 12 جيجا · 256 جيجا · شاشة AMOLED مقاس 6.2 بتردد 120 هرتز · كاميرات 50 + 12 + 10 ميجا · بطارية 4000 مللي أمبير · شحن 25 واط'],
                'highlights' => ['en' => ['Galaxy AI features built in', '7 years of Android updates', 'IP68 water and dust resistance'], 'ar' => ['ميزات Galaxy AI مدمجة', 'تحديثات أندرويد لمدة 7 سنوات', 'مقاومة الماء والغبار IP68']],
                'setup' => ['en' => ['Insert your SIM and power on', 'Use Smart Switch to transfer data', 'Sign in to your Samsung account'], 'ar' => ['ركّب الشريحة وشغّل الهاتف', 'استخدم Smart Switch لنقل البيانات', 'سجّل الدخول لحساب سامسونج']],
                'variants' => [['name' => 'Navy', 'sku' => 'SMS-S25-256-NV'], ['name' => 'Icy Blue', 'sku' => 'SMS-S25-256-IB'], ['name' => 'Silver Shadow', 'sku' => 'SMS-S25-256-SS']],
            ],
            [
                'category' => 'audio', 'price' => 279.99, 'compare_at' => 399.99,
                'featured' => true, 'badges' => [ProductBadge::Bestseller->value],
                'tags' => ['sony', 'anc', 'wireless'],
                'name' => ['en' => 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones', 'ar' => 'سماعة سوني WH-1000XM5 لاسلكية بعزل الضوضاء'],
                'short' => ['en' => 'Industry-leading noise cancelling with 30-hour battery.', 'ar' => 'عزل ضوضاء رائد وبطارية تدوم 30 ساعة.'],
                'description' => ['en' => 'Eight microphones and two processors cancel noise automatically, while the lightweight design stays comfortable for long flights and workdays.', 'ar' => 'ثمانية ميكروفونات ومعالجان يعزلون الضوضاء تلقائيًا، وتصميم خفيف مريح لرحلات الطيران الطويلة وأيام العمل.'],
                'specs' => ['en' => 'Bluetooth 5.2 · LDAC · 30 h battery (ANC on) · 3-min charge = 3 h playback · USB-C · 250 g', 'ar' => 'بلوتوث 5.2 · LDAC · بطارية 30 ساعة (مع العزل) · شحن 3 دقائق = 3 ساعات تشغيل · USB-C · وزن 250 جرام'],
                'highlights' => ['en' => ['Auto noise-cancelling optimiser', 'Crystal-clear calls with 4 beamforming mics', 'Multipoint: connect two devices at once'], 'ar' => ['ضبط تلقائي لعزل الضوضاء', 'مكالمات واضحة بأربعة ميكروفونات', 'الاتصال بجهازين في نفس الوقت']],
                'setup' => ['en' => ['Hold the power button for 7 seconds to pair', 'Install the Sony Headphones Connect app', 'Update the firmware'], 'ar' => ['اضغط زر التشغيل 7 ثوانٍ للاقتران', 'ثبّت تطبيق Sony Headphones Connect', 'حدّث البرنامج الثابت']],
                'variants' => [['name' => 'Black', 'sku' => 'SNY-XM5-BK'], ['name' => 'Silver', 'sku' => 'SNY-XM5-SL']],
            ],
            [
                'category' => 'audio', 'price' => 179.00, 'compare_at' => 249.00,
                'badges' => [ProductBadge::NewArrival->value],
                'tags' => ['apple', 'anc', 'wireless'],
                'name' => ['en' => 'Apple AirPods Pro (2nd generation) — USB-C', 'ar' => 'أبل إيربودز برو (الجيل الثاني) — USB-C'],
                'short' => ['en' => 'Active noise cancellation, Adaptive Audio and a USB-C case.', 'ar' => 'عزل ضوضاء نشط وصوت تكيّفي وعلبة USB-C.'],
                'description' => ['en' => 'The H2 chip delivers up to 2× more noise cancellation, personalised spatial audio and conversation awareness.', 'ar' => 'شريحة H2 تقدم عزل ضوضاء أقوى حتى الضعف وصوتًا مكانيًا مخصصًا ووعيًا بالمحادثة.'],
                'specs' => ['en' => 'Apple H2 · ANC & Transparency · up to 6 h (30 h with case) · IP54 · USB-C MagSafe case', 'ar' => 'شريحة Apple H2 · عزل ووضع الشفافية · حتى 6 ساعات (30 مع العلبة) · IP54 · علبة USB-C MagSafe'],
                'highlights' => ['en' => ['Adaptive Audio blends ANC and Transparency', 'Find My with speaker in the case', 'Touch volume control'], 'ar' => ['صوت تكيّفي يمزج العزل والشفافية', 'خاصية Find My مع سماعة في العلبة', 'تحكم بالصوت باللمس']],
                'setup' => ['en' => ['Open the case next to your iPhone', 'Tap Connect', 'Run the ear-tip fit test'], 'ar' => ['افتح العلبة بجوار الآيفون', 'اضغط اتصال', 'شغّل اختبار ملاءمة السماعات']],
            ],
            [
                'category' => 'wearables', 'price' => 429.00,
                'tags' => ['apple', 'wireless'],
                'name' => ['en' => 'Apple Watch Series 10 — GPS + Cellular, 42mm', 'ar' => 'ساعة أبل الإصدار 10 — GPS + خلوي، 42 مم'],
                'short' => ['en' => 'The thinnest Apple Watch yet, with a wide-angle OLED display.', 'ar' => 'أنحف ساعة أبل حتى الآن بشاشة OLED واسعة الزاوية.'],
                'description' => ['en' => 'Track workouts, sleep and heart health, take calls without your phone and pay with a tap.', 'ar' => 'تابع التمارين والنوم وصحة القلب، واستقبل المكالمات بدون هاتفك وادفع بلمسة.'],
                'specs' => ['en' => '42mm aluminium case · Always-on wide-angle OLED · S10 SiP · up to 18 h battery · water resistant to 50 m', 'ar' => 'هيكل ألومنيوم 42 مم · شاشة OLED دائمة التشغيل · شريحة S10 · بطارية حتى 18 ساعة · مقاومة للماء حتى 50 متر'],
                'highlights' => ['en' => ['Sleep apnoea notifications', 'Fast charging: 80% in 30 minutes', 'Cellular — calls and data without iPhone'], 'ar' => ['تنبيهات انقطاع النفس أثناء النوم', 'شحن سريع: 80٪ في 30 دقيقة', 'خلوي — مكالمات وبيانات بدون آيفون']],
                'setup' => ['en' => ['Hold the watch near your iPhone', 'Follow the pairing animation', 'Activate the cellular plan with your carrier'], 'ar' => ['قرّب الساعة من الآيفون', 'اتبع خطوات الاقتران', 'فعّل الخط الخلوي مع مزوّد الخدمة']],
            ],
            [
                'category' => 'gaming', 'price' => 499.00, 'compare_at' => 549.00,
                'featured' => true, 'badges' => [ProductBadge::Limited->value],
                'tags' => ['sony', 'playstation'],
                'name' => ['en' => 'PlayStation 5 Slim — Digital Edition', 'ar' => 'بلايستيشن 5 سليم — النسخة الرقمية'],
                'short' => ['en' => 'Slimmer PS5 with 1TB storage and the DualSense controller.', 'ar' => 'بلايستيشن 5 بتصميم أنحف وتخزين 1 تيرا مع يد DualSense.'],
                'description' => ['en' => 'Lightning-fast loading, haptic feedback and 4K gaming in a design 30% smaller than the original.', 'ar' => 'تحميل فائق السرعة واهتزاز تفاعلي وألعاب 4K بتصميم أصغر بنسبة 30٪ من الإصدار الأصلي.'],
                'specs' => ['en' => 'Custom AMD Zen 2 CPU · RDNA 2 GPU · 1TB SSD · 4K up to 120 fps · Wi-Fi 6 · DualSense controller included', 'ar' => 'معالج AMD Zen 2 · كارت RDNA 2 · تخزين 1 تيرا SSD · دقة 4K حتى 120 إطار · Wi-Fi 6 · يد DualSense مرفقة'],
                'highlights' => ['en' => ['1TB of fast SSD storage', 'Haptic feedback & adaptive triggers', 'Disc drive available as an add-on'], 'ar' => ['تخزين سريع 1 تيرا', 'اهتزاز تفاعلي وأزرار تكيّفية', 'إمكانية إضافة مشغل أقراص']],
                'setup' => ['en' => ['Connect HDMI and power', 'Pair the DualSense with the USB cable', 'Sign in to PlayStation Network'], 'ar' => ['وصّل كابل HDMI والكهرباء', 'اربط يد DualSense بكابل USB', 'سجّل الدخول لشبكة PlayStation']],
            ],
            [
                'category' => 'accessories', 'price' => 59.99, 'compare_at' => 79.99,
                'tags' => ['anker', 'fast-charging'],
                'name' => ['en' => 'Anker Prime 100W GaN Charger — 3 ports', 'ar' => 'شاحن أنكر برايم 100 واط GaN — 3 منافذ'],
                'short' => ['en' => 'Charge a laptop, phone and earbuds at once from one compact brick.', 'ar' => 'اشحن اللابتوب والهاتف والسماعات معًا من شاحن واحد صغير.'],
                'description' => ['en' => 'GaN technology packs 100W into a pocket-size charger with intelligent power distribution across two USB-C and one USB-A port.', 'ar' => 'تقنية GaN تضع 100 واط في شاحن بحجم الجيب مع توزيع ذكي للطاقة على منفذي USB-C ومنفذ USB-A.'],
                'specs' => ['en' => '100W max · 2× USB-C + 1× USB-A · PD 3.0 / PPS · foldable plug', 'ar' => 'قدرة حتى 100 واط · منفذا USB-C ومنفذ USB-A · PD 3.0 / PPS · قابس قابل للطي'],
                'highlights' => ['en' => ['Charges a MacBook Air at full speed', 'Safe temperature monitoring', 'Travel-friendly foldable plug'], 'ar' => ['يشحن ماك بوك إير بأقصى سرعة', 'مراقبة آمنة لدرجة الحرارة', 'قابس قابل للطي مناسب للسفر']],
                'setup' => ['en' => ['Plug into the wall', 'Connect your devices with USB-C cables'], 'ar' => ['وصّله بالكهرباء', 'وصّل أجهزتك بكابلات USB-C']],
            ],

            // ---- Digital products -------------------------------------------------
            [
                'type' => ProductType::Digital,
                'category' => 'software', 'price' => 39.00, 'compare_at' => 199.00,
                'featured' => true, 'badges' => [ProductBadge::Bestseller->value],
                'tags' => ['microsoft', 'windows', 'instant'],
                'name' => ['en' => 'Windows 11 Pro — Lifetime Licence Key', 'ar' => 'ويندوز 11 برو — مفتاح ترخيص مدى الحياة'],
                'short' => ['en' => 'Genuine retail key for one PC, delivered in minutes.', 'ar' => 'مفتاح أصلي لجهاز واحد، يصلك خلال دقائق.'],
                'description' => ['en' => 'Upgrade or activate Windows 11 Pro with BitLocker, Remote Desktop and Hyper-V. Lifetime activation on one PC.', 'ar' => 'فعّل أو رقِّ ويندوز 11 برو مع BitLocker وسطح المكتب البعيد وHyper-V. تفعيل مدى الحياة على جهاز واحد.'],
                'specs' => ['en' => 'Licence: retail, 1 PC · Language: all · Region: global · Delivery: email / WhatsApp', 'ar' => 'الترخيص: ريتيل لجهاز واحد · اللغة: كل اللغات · المنطقة: عالمي · التسليم: بريد / واتساب'],
                'highlights' => ['en' => ['Genuine Microsoft licence', 'Works for clean install or upgrade', 'Free activation support'], 'ar' => ['ترخيص مايكروسوفت أصلي', 'يعمل مع التثبيت الجديد أو الترقية', 'دعم مجاني في التفعيل']],
                'setup' => ['en' => ['Open Settings › System › Activation', 'Choose “Change product key”', 'Paste your key and restart'], 'ar' => ['افتح الإعدادات › النظام › التنشيط', 'اختر «تغيير مفتاح المنتج»', 'الصق المفتاح وأعد التشغيل']],
            ],
            [
                'type' => ProductType::Digital,
                'category' => 'subscriptions', 'price' => 69.99, 'compare_at' => 99.99,
                'badges' => [ProductBadge::NewArrival->value],
                'tags' => ['microsoft', 'windows', 'macos', 'instant'],
                'name' => ['en' => 'Microsoft 365 Family — 12 months, up to 6 users', 'ar' => 'مايكروسوفت 365 فاميلي — 12 شهرًا حتى 6 مستخدمين'],
                'short' => ['en' => 'Word, Excel, PowerPoint, Outlook and 1TB OneDrive per person.', 'ar' => 'وورد وإكسل وباوربوينت وأوتلوك و1 تيرا OneDrive لكل شخص.'],
                'description' => ['en' => 'Share premium Office apps and 6TB of cloud storage with up to five other people, across PC, Mac, iOS and Android.', 'ar' => 'شارك تطبيقات أوفيس المميزة و6 تيرا تخزين سحابي مع خمسة أشخاص آخرين على الكمبيوتر والماك وiOS وأندرويد.'],
                'specs' => ['en' => 'Term: 12 months · Users: up to 6 · Storage: 1TB each · Platforms: Windows, macOS, iOS, Android', 'ar' => 'المدة: 12 شهرًا · المستخدمون: حتى 6 · التخزين: 1 تيرا لكل مستخدم · الأنظمة: ويندوز وماك وiOS وأندرويد'],
                'highlights' => ['en' => ['Stacks on an existing subscription', 'Advanced security in Outlook & OneDrive', 'Includes Microsoft Defender'], 'ar' => ['يُضاف إلى اشتراكك الحالي', 'أمان متقدم في أوتلوك وOneDrive', 'يتضمن Microsoft Defender']],
                'setup' => ['en' => ['Go to microsoft.com/redeem', 'Sign in and enter your code', 'Invite family members from your account'], 'ar' => ['ادخل على microsoft.com/redeem', 'سجّل الدخول وأدخل الكود', 'ادعُ أفراد العائلة من حسابك']],
                'variants' => [['name' => '12 months', 'sku' => 'MS365-FAM-12'], ['name' => '24 months', 'sku' => 'MS365-FAM-24', 'price' => 129.99]],
            ],
            [
                'type' => ProductType::Digital,
                'category' => 'giftcards', 'price' => 50.00,
                'tags' => ['playstation', 'instant'],
                'name' => ['en' => 'PlayStation Store Gift Card — $50 (US)', 'ar' => 'بطاقة متجر بلايستيشن — 50 دولار (أمريكي)'],
                'short' => ['en' => 'Add $50 to a US PlayStation Network wallet.', 'ar' => 'أضف 50 دولارًا لمحفظة حساب بلايستيشن أمريكي.'],
                'description' => ['en' => 'Buy games, add-ons and PlayStation Plus on PS5 and PS4. Works with US accounts only.', 'ar' => 'اشترِ الألعاب والإضافات واشتراك PlayStation Plus على PS5 وPS4. يعمل مع الحسابات الأمريكية فقط.'],
                'specs' => ['en' => 'Value: $50 · Region: United States · Platform: PS5 / PS4 · Delivery: digital code', 'ar' => 'القيمة: 50 دولار · المنطقة: الولايات المتحدة · المنصة: PS5 / PS4 · التسليم: كود رقمي'],
                'highlights' => ['en' => ['Instant code delivery', 'No expiry date', 'Guaranteed working code'], 'ar' => ['تسليم فوري للكود', 'بدون تاريخ انتهاء', 'كود مضمون']],
                'setup' => $digitalSetup,
                'variants' => [['name' => '$10', 'sku' => 'PSN-US-10', 'price' => 10.00], ['name' => '$25', 'sku' => 'PSN-US-25', 'price' => 25.00], ['name' => '$50', 'sku' => 'PSN-US-50'], ['name' => '$100', 'sku' => 'PSN-US-100', 'price' => 100.00]],
            ],
            [
                'type' => ProductType::Digital,
                'category' => 'giftcards', 'price' => 25.00,
                'badges' => [ProductBadge::NewArrival->value],
                'tags' => ['steam', 'instant'],
                'name' => ['en' => 'Steam Wallet Gift Card — $25 (Global)', 'ar' => 'بطاقة محفظة ستيم — 25 دولار (عالمية)'],
                'short' => ['en' => 'Top up any Steam account in USD.', 'ar' => 'اشحن أي حساب ستيم بالدولار.'],
                'description' => ['en' => 'Use Steam Wallet funds for games, software and in-game items on the world’s biggest PC gaming store.', 'ar' => 'استخدم رصيد ستيم لشراء الألعاب والبرامج والعناصر داخل الألعاب من أكبر متجر ألعاب للكمبيوتر.'],
                'specs' => ['en' => 'Value: $25 · Region: global (USD wallets) · Platform: Steam · Delivery: digital code', 'ar' => 'القيمة: 25 دولار · المنطقة: عالمي (محافظ بالدولار) · المنصة: ستيم · التسليم: كود رقمي'],
                'highlights' => ['en' => ['Works on any USD Steam wallet', 'Delivered in minutes', 'Guaranteed working code'], 'ar' => ['يعمل على أي محفظة ستيم بالدولار', 'يصلك خلال دقائق', 'كود مضمون']],
                'setup' => $digitalSetup,
                'variants' => [['name' => '$25', 'sku' => 'STEAM-GL-25'], ['name' => '$50', 'sku' => 'STEAM-GL-50', 'price' => 50.00]],
            ],
        ];
    }

    protected function seedHeroSlides(): void
    {
        $slides = [
            [
                'title' => ['en' => 'Upgrade your tech for real performance.', 'ar' => 'طوّر أجهزتك لأداء حقيقي.'],
                'subtitle' => ['en' => 'Save up to 20% on the latest laptops.', 'ar' => 'وفّر حتى ٢٠٪ على أحدث اللابتوبات.'],
                'cta_label' => ['en' => 'Shop laptops', 'ar' => 'تسوّق اللابتوبات'],
                'link_type' => LinkType::Category, 'link_target' => $this->cat['laptops']->slug,
            ],
            [
                'title' => ['en' => 'Digital products, delivered in minutes.', 'ar' => 'منتجات رقمية تصلك خلال دقائق.'],
                'subtitle' => ['en' => 'Official licences, subscriptions and gift cards.', 'ar' => 'تراخيص واشتراكات وبطاقات هدايا رسمية.'],
                'cta_label' => ['en' => 'Shop digital', 'ar' => 'تسوّق الرقمي'],
                'link_type' => LinkType::Category, 'link_target' => $this->cat['digital']->slug,
            ],
            [
                'title' => ['en' => 'Hear more. Track everything.', 'ar' => 'اسمع أكثر. وتابع كل شيء.'],
                'subtitle' => ['en' => 'Headphones, earbuds and smartwatches.', 'ar' => 'سماعات وإيربودز وساعات ذكية.'],
                'cta_label' => ['en' => 'Shop audio', 'ar' => 'تسوّق الصوتيات'],
                'link_type' => LinkType::Category, 'link_target' => $this->cat['audio']->slug,
            ],
        ];

        foreach ($slides as $i => $slide) {
            HeroSlide::create([...$slide, 'sort_order' => $i, 'is_active' => true]);
        }
    }

    protected function seedPages(): void
    {
        foreach (MastermindContent::pages() as $slug => $page) {
            Page::query()->updateOrCreate(['slug' => $slug], [...$page, 'is_published' => true]);
        }
    }

    protected function seedSettings(): void
    {
        foreach (MastermindContent::settings() as $key => $value) {
            Setting::set($key, $value);
        }
        Setting::set('usd_to_egp_rate', '49.5');
    }
}
