/**
 * Mastermind legal pages — owned by the storefront so they always reflect the
 * current business (electronics + digital products). Contact details are
 * interpolated from `lib/contact` so they never drift.
 */
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/lib/contact";

export type LegalSlug = "refund-policy" | "privacy-policy" | "terms-of-service";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

const UPDATED = { en: "Last updated: 29 November 2026", ar: "آخر تحديث: ٢٩ نوفمبر ٢٠٢٦" };

const contactLineEn = `Email ${CONTACT_EMAIL} or call / WhatsApp ${CONTACT_PHONE_DISPLAY}.`;
const contactLineAr = `راسلنا على ${CONTACT_EMAIL} أو تواصل معنا هاتفيًا / واتساب على ${CONTACT_PHONE_DISPLAY}.`;

const en: Record<LegalSlug, LegalDoc> = {
  "refund-policy": {
    title: "Returns & Refund Policy",
    summary:
      "How returns, replacements and refunds work at Mastermind for physical electronics and digital products.",
    updated: UPDATED.en,
    sections: [
      {
        heading: "1. Overview",
        paragraphs: [
          "Mastermind sells two kinds of products: physical electronics (devices and accessories) and digital products (software licences, activation keys, subscriptions, gift cards and downloadable content). Because they are delivered differently, each has its own return rules, set out below.",
        ],
      },
      {
        heading: "2. Physical electronics — 14-day returns",
        bullets: [
          "You may request a return within 14 days of delivery if the item is unused, complete and in its original, undamaged packaging with all accessories, manuals and seals.",
          "Opened items may be returned within the same period if they are in like-new condition; an inspection is carried out and a handling fee of up to 10% may apply for missing packaging or accessories.",
          "Items that arrive damaged, defective or different from what you ordered must be reported within 48 hours of delivery with photos. We will replace the item or refund it in full, including shipping.",
          "After 14 days, faults are handled under the manufacturer’s warranty. We help you file the claim and coordinate with the authorised service centre.",
        ],
      },
      {
        heading: "3. Digital products",
        bullets: [
          "Digital products are delivered instantly or within a short processing window, so they cannot be returned once the code, key or download has been revealed, redeemed or accessed.",
          "If a key or code is invalid, already used, region-locked against what was advertised, or not delivered, report it within 7 days. We will replace it or refund it in full after verification.",
          "Subscriptions can be cancelled at any time to stop renewal; the current paid period is not refunded unless required by law.",
        ],
      },
      {
        heading: "4. Non-returnable items",
        bullets: [
          "In-ear headphones and earbuds once the hygiene seal is broken, unless faulty.",
          "Gift cards, prepaid top-ups and redeemed digital content.",
          "Items damaged by misuse, liquid, unauthorised repair or software modification.",
          "Products marked “final sale” on the product page.",
        ],
      },
      {
        heading: "5. How to request a return",
        paragraphs: [
          `Contact us with your order number, the product name and the reason for the return. ${contactLineEn} We reply within one business day with return instructions.`,
        ],
      },
      {
        heading: "6. Refunds",
        bullets: [
          "Approved refunds are issued to the original payment method within 7–14 business days after we receive and inspect the item (or verify the digital issue).",
          "Original shipping fees are refunded only when the return is due to our error or a defective product.",
          "Cash-on-delivery orders are refunded by bank transfer or mobile wallet.",
        ],
      },
    ],
  },

  "privacy-policy": {
    title: "Privacy Policy",
    summary: "What information Mastermind collects, why we collect it and how we protect it.",
    updated: UPDATED.en,
    sections: [
      {
        heading: "1. Who we are",
        paragraphs: [
          "Mastermind is an online store for electronics and digital products. This policy explains how we handle personal information when you browse our website, contact us or place an order.",
        ],
      },
      {
        heading: "2. Information we collect",
        bullets: [
          "Contact details you give us: name, email address, phone number and delivery address.",
          "Order details: products purchased, prices, payment status and delivery information. We do not store full card numbers; payments are processed by our payment providers.",
          "Messages you send through the contact form, email or WhatsApp.",
          "Technical data: device and browser type, pages visited and approximate location, used to keep the site secure and working well.",
        ],
      },
      {
        heading: "3. How we use it",
        bullets: [
          "To process and deliver your orders, including sending digital keys and download links.",
          "To answer questions, provide support and handle returns and warranty claims.",
          "To prevent fraud and protect our customers and the store.",
          "To send product news and offers — only if you subscribe, and you can unsubscribe at any time.",
        ],
      },
      {
        heading: "4. Sharing",
        paragraphs: [
          "We never sell your personal information. We share only what is necessary with service providers who help us run the store — shipping companies, payment processors, digital-product distributors and hosting providers — and with authorities where the law requires it.",
        ],
      },
      {
        heading: "5. Cookies and local storage",
        paragraphs: [
          "We use essential cookies and your browser’s local storage to remember preferences such as your language and light / dark theme. We do not use third-party advertising cookies.",
        ],
      },
      {
        heading: "6. Retention and security",
        paragraphs: [
          "We keep order records for as long as needed for accounting, warranty and legal obligations, and other data only as long as it is useful to serve you. Data is transmitted over encrypted connections and access is limited to authorised staff.",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          `You can ask us to access, correct or delete your personal information, or to stop marketing messages. ${contactLineEn}`,
        ],
      },
      {
        heading: "8. Changes",
        paragraphs: [
          "We may update this policy as our services change. The date at the top of this page shows the latest version.",
        ],
      },
    ],
  },

  "terms-of-service": {
    title: "Terms of Service",
    summary: "The terms that apply when you use the Mastermind website and buy from us.",
    updated: UPDATED.en,
    sections: [
      {
        heading: "1. Agreement",
        paragraphs: [
          "By using the Mastermind website or placing an order, you agree to these terms. If you do not agree, please do not use the site.",
        ],
      },
      {
        heading: "2. Products and information",
        bullets: [
          "We describe products, specifications and images as accurately as possible. Minor differences in colour or packaging may occur, and manufacturers may change specifications without notice.",
          "All physical products are genuine and sourced from authorised distributors. Digital products are official licences and codes from publishers or authorised resellers.",
        ],
      },
      {
        heading: "3. Prices and orders",
        bullets: [
          "Prices are shown in US dollars with an approximate Egyptian pound equivalent; the final amount is confirmed when your order is placed.",
          "An order is accepted only when we confirm it. We may cancel an order in case of a pricing error, stock shortage or suspected fraud, and will refund any payment in full.",
          "Promotional prices are valid while stock lasts or until the stated end date.",
        ],
      },
      {
        heading: "4. Delivery",
        bullets: [
          "Physical orders are shipped to the address you provide. Delivery times shown are estimates.",
          "Digital products are delivered by email, WhatsApp or on the order page. Keep your codes private — we are not responsible for codes shared or exposed after delivery.",
        ],
      },
      {
        heading: "5. Digital licences",
        paragraphs: [
          "Software, games and subscriptions are licensed, not sold. Their use is governed by the publisher’s licence terms, including any regional or device restrictions stated on the product page.",
        ],
      },
      {
        heading: "6. Warranty and returns",
        paragraphs: [
          "Devices carry the manufacturer’s warranty stated on the product page. Returns and refunds follow our Returns & Refund Policy.",
        ],
      },
      {
        heading: "7. Acceptable use",
        bullets: [
          "Do not misuse the site, attempt to access it without authorisation or interfere with its operation.",
          "Do not buy products for unlawful resale or use stolen payment methods.",
        ],
      },
      {
        heading: "8. Intellectual property",
        paragraphs: [
          "The Mastermind name, logo, design and site content belong to Mastermind. Product names and trademarks belong to their respective owners.",
        ],
      },
      {
        heading: "9. Liability",
        paragraphs: [
          "To the extent permitted by law, Mastermind is not liable for indirect or consequential losses, and our total liability for any order is limited to the amount you paid for it.",
        ],
      },
      {
        heading: "10. Governing law and contact",
        paragraphs: [
          `These terms are governed by the laws of the Arab Republic of Egypt. Questions? ${contactLineEn}`,
        ],
      },
    ],
  },
};

const ar: Record<LegalSlug, LegalDoc> = {
  "refund-policy": {
    title: "سياسة الاستبدال والاسترجاع",
    summary: "كيف يتم الاسترجاع والاستبدال ورد المبالغ في Mastermind للأجهزة الإلكترونية والمنتجات الرقمية.",
    updated: UPDATED.ar,
    sections: [
      {
        heading: "١. نظرة عامة",
        paragraphs: [
          "تبيع Mastermind نوعين من المنتجات: أجهزة إلكترونية فعلية (أجهزة وإكسسوارات) ومنتجات رقمية (تراخيص برامج، مفاتيح تفعيل، اشتراكات، بطاقات هدايا ومحتوى قابل للتنزيل). ولأن طريقة تسليم كل منهما مختلفة، فلكل نوع قواعد استرجاع خاصة موضّحة أدناه.",
        ],
      },
      {
        heading: "٢. الأجهزة الإلكترونية — استرجاع خلال ١٤ يومًا",
        bullets: [
          "يمكنك طلب الاسترجاع خلال ١٤ يومًا من الاستلام إذا كان المنتج غير مستخدم وكاملًا وفي عبوته الأصلية السليمة مع جميع الملحقات والكتيبات والأختام.",
          "يمكن استرجاع المنتجات المفتوحة خلال نفس المدة إذا كانت بحالة الجديد؛ ويتم فحصها وقد تُطبَّق رسوم معالجة تصل إلى ١٠٪ في حال نقص العبوة أو الملحقات.",
          "المنتجات التي تصل تالفة أو معيبة أو مختلفة عن طلبك يجب الإبلاغ عنها خلال ٤٨ ساعة من الاستلام مع صور، وسنستبدلها أو نرد قيمتها كاملة شاملة الشحن.",
          "بعد مرور ١٤ يومًا تُعالَج الأعطال من خلال ضمان الشركة المصنّعة، ونساعدك في تقديم الطلب والتنسيق مع مركز الصيانة المعتمد.",
        ],
      },
      {
        heading: "٣. المنتجات الرقمية",
        bullets: [
          "تُسلَّم المنتجات الرقمية فورًا أو خلال وقت معالجة قصير، لذلك لا يمكن استرجاعها بعد كشف الكود أو المفتاح أو استخدامه أو تنزيل المحتوى.",
          "إذا كان المفتاح أو الكود غير صالح أو مستخدمًا من قبل أو مقيّدًا بمنطقة مختلفة عمّا هو معلن، أو لم يصلك، أبلغنا خلال ٧ أيام وسنستبدله أو نرد قيمته كاملة بعد التحقق.",
          "يمكن إلغاء الاشتراكات في أي وقت لإيقاف التجديد، ولا تُسترد قيمة الفترة الحالية المدفوعة إلا إذا اقتضى القانون ذلك.",
        ],
      },
      {
        heading: "٤. منتجات لا يمكن استرجاعها",
        bullets: [
          "السماعات الداخلية (In-ear) بعد فتح ختم النظافة، ما لم تكن معيبة.",
          "بطاقات الهدايا وكروت الشحن المسبق والمحتوى الرقمي الذي تم استخدامه.",
          "المنتجات المتضررة بسبب سوء الاستخدام أو السوائل أو الإصلاح غير المعتمد أو تعديل البرمجيات.",
          "المنتجات المكتوب عليها «بيع نهائي» في صفحة المنتج.",
        ],
      },
      {
        heading: "٥. طريقة طلب الاسترجاع",
        paragraphs: [
          `تواصل معنا مع رقم الطلب واسم المنتج وسبب الاسترجاع. ${contactLineAr} نرد خلال يوم عمل واحد بتعليمات الاسترجاع.`,
        ],
      },
      {
        heading: "٦. رد المبالغ",
        bullets: [
          "تُرد المبالغ المعتمدة إلى وسيلة الدفع الأصلية خلال ٧–١٤ يوم عمل بعد استلام المنتج وفحصه (أو التحقق من مشكلة المنتج الرقمي).",
          "لا تُرد رسوم الشحن الأصلية إلا إذا كان الاسترجاع بسبب خطأ منا أو عيب في المنتج.",
          "طلبات الدفع عند الاستلام تُرد قيمتها بتحويل بنكي أو عبر المحفظة الإلكترونية.",
        ],
      },
    ],
  },

  "privacy-policy": {
    title: "سياسة الخصوصية",
    summary: "ما المعلومات التي تجمعها Mastermind، ولماذا نجمعها، وكيف نحميها.",
    updated: UPDATED.ar,
    sections: [
      {
        heading: "١. من نحن",
        paragraphs: [
          "Mastermind متجر إلكتروني للأجهزة الإلكترونية والمنتجات الرقمية. توضّح هذه السياسة كيف نتعامل مع بياناتك الشخصية عند تصفّح موقعنا أو التواصل معنا أو تنفيذ طلب.",
        ],
      },
      {
        heading: "٢. المعلومات التي نجمعها",
        bullets: [
          "بيانات التواصل التي تقدّمها: الاسم والبريد الإلكتروني ورقم الهاتف وعنوان التوصيل.",
          "تفاصيل الطلبات: المنتجات والأسعار وحالة الدفع وبيانات الشحن. لا نحتفظ بأرقام البطاقات كاملة؛ إذ تتم المدفوعات عبر مزوّدي الدفع.",
          "الرسائل التي ترسلها عبر نموذج التواصل أو البريد الإلكتروني أو واتساب.",
          "بيانات تقنية: نوع الجهاز والمتصفح والصفحات التي تزورها والموقع التقريبي، لحماية الموقع وضمان عمله بشكل جيد.",
        ],
      },
      {
        heading: "٣. كيف نستخدمها",
        bullets: [
          "لتنفيذ طلباتك وتوصيلها، بما في ذلك إرسال المفاتيح الرقمية وروابط التنزيل.",
          "للرد على استفساراتك وتقديم الدعم ومعالجة طلبات الاسترجاع والضمان.",
          "لمنع الاحتيال وحماية عملائنا والمتجر.",
          "لإرسال أخبار المنتجات والعروض — فقط إذا اشتركت، ويمكنك إلغاء الاشتراك في أي وقت.",
        ],
      },
      {
        heading: "٤. مشاركة البيانات",
        paragraphs: [
          "لا نبيع بياناتك الشخصية أبدًا. نشارك فقط ما يلزم مع مزوّدي الخدمات الذين يساعدوننا في تشغيل المتجر — شركات الشحن ومعالجي الدفع وموزّعي المنتجات الرقمية ومزوّدي الاستضافة — ومع الجهات الرسمية عندما يُلزمنا القانون بذلك.",
        ],
      },
      {
        heading: "٥. ملفات الارتباط والتخزين المحلي",
        paragraphs: [
          "نستخدم ملفات ارتباط أساسية والتخزين المحلي في متصفحك لتذكّر تفضيلاتك مثل اللغة والوضع الفاتح / الداكن. لا نستخدم ملفات ارتباط إعلانية تابعة لجهات خارجية.",
        ],
      },
      {
        heading: "٦. الاحتفاظ بالبيانات وأمانها",
        paragraphs: [
          "نحتفظ بسجلات الطلبات للمدة اللازمة لأغراض المحاسبة والضمان والالتزامات القانونية، وبباقي البيانات فقط طالما كانت مفيدة لخدمتك. تُنقل البيانات عبر اتصالات مشفّرة ويقتصر الوصول إليها على الموظفين المخوَّلين.",
        ],
      },
      {
        heading: "٧. حقوقك",
        paragraphs: [
          `يمكنك أن تطلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها، أو إيقاف الرسائل التسويقية. ${contactLineAr}`,
        ],
      },
      {
        heading: "٨. التعديلات",
        paragraphs: [
          "قد نحدّث هذه السياسة مع تطوّر خدماتنا، ويوضّح التاريخ أعلى الصفحة أحدث إصدار.",
        ],
      },
    ],
  },

  "terms-of-service": {
    title: "شروط الخدمة",
    summary: "الشروط التي تنطبق عند استخدامك لموقع Mastermind والشراء منا.",
    updated: UPDATED.ar,
    sections: [
      {
        heading: "١. الموافقة",
        paragraphs: [
          "باستخدامك لموقع Mastermind أو تنفيذ طلب، فإنك توافق على هذه الشروط. إذا لم توافق عليها، يُرجى عدم استخدام الموقع.",
        ],
      },
      {
        heading: "٢. المنتجات والمعلومات",
        bullets: [
          "نصف المنتجات ومواصفاتها وصورها بأكبر قدر ممكن من الدقة. قد تظهر فروق بسيطة في اللون أو التغليف، وقد تغيّر الشركات المصنّعة المواصفات دون إشعار.",
          "جميع المنتجات الفعلية أصلية ومن موزّعين معتمدين، والمنتجات الرقمية تراخيص وأكواد رسمية من الناشرين أو الموزّعين المعتمدين.",
        ],
      },
      {
        heading: "٣. الأسعار والطلبات",
        bullets: [
          "تُعرض الأسعار بالدولار الأمريكي مع ما يعادلها تقريبيًا بالجنيه المصري، ويتم تأكيد المبلغ النهائي عند تنفيذ الطلب.",
          "لا يُعتبر الطلب مقبولًا إلا بعد تأكيده منا. يحق لنا إلغاء الطلب في حال وجود خطأ في السعر أو نفاد المخزون أو الاشتباه في احتيال، مع رد أي مبلغ مدفوع بالكامل.",
          "أسعار العروض سارية حتى نفاد الكمية أو حتى تاريخ الانتهاء المعلن.",
        ],
      },
      {
        heading: "٤. التوصيل",
        bullets: [
          "تُشحن الطلبات الفعلية إلى العنوان الذي تقدّمه، ومواعيد التوصيل المعروضة تقديرية.",
          "تُسلَّم المنتجات الرقمية عبر البريد الإلكتروني أو واتساب أو صفحة الطلب. حافظ على سرية الأكواد؛ فنحن غير مسؤولين عن الأكواد التي تتم مشاركتها أو كشفها بعد التسليم.",
        ],
      },
      {
        heading: "٥. التراخيص الرقمية",
        paragraphs: [
          "البرامج والألعاب والاشتراكات تُرخَّص ولا تُباع، ويخضع استخدامها لشروط ترخيص الناشر، بما في ذلك أي قيود على المنطقة أو الجهاز موضّحة في صفحة المنتج.",
        ],
      },
      {
        heading: "٦. الضمان والاسترجاع",
        paragraphs: [
          "تخضع الأجهزة لضمان الشركة المصنّعة الموضّح في صفحة المنتج، ويتم الاسترجاع ورد المبالغ وفقًا لسياسة الاستبدال والاسترجاع.",
        ],
      },
      {
        heading: "٧. الاستخدام المقبول",
        bullets: [
          "لا تُسئ استخدام الموقع ولا تحاول الوصول إليه دون تصريح أو التأثير على عمله.",
          "لا تشترِ المنتجات لإعادة بيعها بشكل غير قانوني ولا تستخدم وسائل دفع مسروقة.",
        ],
      },
      {
        heading: "٨. الملكية الفكرية",
        paragraphs: [
          "اسم Mastermind وشعارها وتصميم الموقع ومحتواه مملوكة لـ Mastermind، وأسماء المنتجات وعلاماتها التجارية مملوكة لأصحابها.",
        ],
      },
      {
        heading: "٩. حدود المسؤولية",
        paragraphs: [
          "في حدود ما يسمح به القانون، لا تتحمّل Mastermind مسؤولية الخسائر غير المباشرة أو التبعية، وتقتصر مسؤوليتنا الإجمالية عن أي طلب على المبلغ الذي دفعته مقابله.",
        ],
      },
      {
        heading: "١٠. القانون الحاكم والتواصل",
        paragraphs: [
          `تخضع هذه الشروط لقوانين جمهورية مصر العربية. لديك سؤال؟ ${contactLineAr}`,
        ],
      },
    ],
  },
};

export function getLegalDoc(slug: LegalSlug, locale: string): LegalDoc {
  return (locale === "ar" ? ar : en)[slug];
}
