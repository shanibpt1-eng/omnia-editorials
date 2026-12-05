import { BazaarChannelId } from './bazaar-channels-data';

export interface BazaarNumberedEntry {
  number: string;
  subjectEn: string;
  subjectAr: string;
  subtitleEn: string;
  subtitleAr: string;
  handleBadge?: string;
  layoutVariant: 'lookbook-card' | 'side-by-side';
  image: string;
  paragraphsEn: string[];
  paragraphsAr: string[];
  stylingNoteEn: string;
  stylingNoteAr: string;
  omniaProductUrl: string;
}

export interface BazaarCollageThumb {
  image: string;
  captionEn: string;
  captionAr: string;
  articleId: string;
}

export interface BazaarSkyscraperAd {
  eyebrowEn: string;
  eyebrowAr: string;
  badgeEn: string;
  badgeAr: string;
  headlineEn: string;
  headlineAr: string;
  subEn: string;
  subAr: string;
  coupon: string;
  image: string;
  ctaEn: string;
  ctaAr: string;
  ctaUrl: string;
}

export interface BazaarNumberedFeature {
  splitHero: {
    leftImage: string;
    rightImage: string;
    kickerEn: string;
    kickerAr: string;
    displayTitleEn: string;
    displayTitleAr: string;
    dekEn: string;
    dekAr: string;
    bylineEn: string;
    bylineAr: string;
  };
  collageShowcase: {
    bannerImage: string;
    kickerEn: string;
    kickerAr: string;
    titleEn: string;
    titleAr: string;
    thumbs: BazaarCollageThumb[];
  };
  entries: BazaarNumberedEntry[];
  skyscraperAd: BazaarSkyscraperAd;
}

export const BAZAAR_NUMBERED_FEATURES: Record<BazaarChannelId, BazaarNumberedFeature> = {
  wedding: {
    splitHero: {
      leftImage: '/omnia-luxury/royal-vintage-car-bride-pearl-choker.jpg',
      rightImage: '/omnia-luxury/lace-parasol-pearl-drop-bride.jpg',
      kickerEn: 'THE VOGUE NEWS • BRIDAL ARCHIVE',
      kickerAr: 'أرشيف العرائس الملكي • ذا فوغ نيوز',
      displayTitleEn: 'The Most Iconic Wedding Gowns In History',
      displayTitleAr: 'أيقونات فساتين الزفاف والمجوهرات الملكية عبر التاريخ',
      dekEn:
        'From aristocratic vintage Hartnell taffeta and hand-beaded couture tulle to contemporary pearl-choker silhouettes worn across Venice, Windsor, and Dubai.',
      dekAr:
        'من التفتا الملكية التاريخية وتصاميم الكوتور المطرزة يدوياً وصولاً إلى إطلالات عقود اللؤلؤ العصرية في البندقية وويندسور ودبي.',
      bylineEn: 'BY THE VOGUE NEWS BRIDAL DESK • CURATED ARCHIVE EDITION',
      bylineAr: 'بقلم قسم العرائس • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/bridal-elegance-guide.jpg',
      kickerEn: 'BRIDAL FASHION ARCHIVE • MORE MUST-READ GUIDES',
      kickerAr: 'دليل الأزياء العرائسية • قراءات مختارة',
      titleEn: 'For Better or for Worse, These Silhouettes Defined Modern Bridal History',
      titleAr: 'تفاصيل التطريز والأطقم العرائسية التي صنعت ذاكرة الموضة الحديثة',
      thumbs: [
        {
          image: '/omnia-luxury/bridal-veil-double-pearl-bow-suite.jpg',
          captionEn: '20 Pearl-Set Bridal Rules for GCC Receptions',
          captionAr: 'قواعد تنسيق أطقم اللؤلؤ في حفلات الزفاف',
          articleId: 'wed-lead',
        },
        {
          image: '/omnia-luxury/lace-parasol-pearl-marquise-suite.jpg',
          captionEn: 'Royal Borrowed-Diamond Tiara Heritage',
          captionAr: 'إرث التيجان الملكية وعقود الشوكر الماسية',
          articleId: 'wed-sec-1',
        },
        {
          image: '/omnia-luxury/ivory-parasol-pearl-sunburst-suite.jpg',
          captionEn: 'Cathedral Veils & Hand-Spun French Lace',
          captionAr: 'طرحات الكاتدرائية والدانتيل الفرنسي الفاخر',
          articleId: 'wed-sec-2',
        },
        {
          image: '/omnia-luxury/couture-riviera-solitaire-lariat-set.jpg',
          captionEn: 'How to Pair Pear-Cut Solitaires With Silk',
          captionAr: 'تنسيق عقود السوليتير الكمثري مع الحرير',
          articleId: 'wed-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES UAE',
      eyebrowAr: 'إعلان تجاري • أمنية ستورز الإمارات',
      badgeEn: 'BRIDAL ARCHIVE DROP • SAVE UP TO 50%',
      badgeAr: 'عرض الموسم للعرائس • خصم حتى 50%',
      headlineEn: 'Bridal Pearl & 925 Silver Suites Ready to Ship Across UAE & GCC',
      headlineAr: 'أطقم زفاف فضة 925 ولؤلؤ فاخر بتوصيل سريع في الإمارات والخليج',
      subEn: 'Shop full 4-piece ceremonial suites (Premium) & individual rings (Standard) directly from the vault.',
      subAr: 'تسوقي أطقم الزفاف الكاملة (فئة البريميوم) أو الخواتم الفردية (فئة الستاندرد).',
      coupon: 'OMNIA-VIP15',
      image: '/omnia-luxury/couture-pear-fringe-chandelier-parure.jpg',
      ctaEn: 'SHOP OMNIASTORES.COM ↗',
      ctaAr: 'تسوقي الآن من أمنية ستورز ↗',
      ctaUrl: 'https://omniastores.com/collections/full-sets',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'Amal Clooney',
        subjectAr: 'أمل كلوني',
        subtitleEn: 'Custom French Lace Off-the-Shoulder Gown • Venice, 2014',
        subtitleAr: 'فستان دانتيل فرنسي مكشوف الكتفين • البندقية، 2014',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/lace-parasol-pearl-drop-bride.jpg',
        paragraphsEn: [
          'Amal Clooney set a modern benchmark for architectural bridal restraint during her September 2014 wedding weekend along Venice’s Grand Canal. Crafted from hand-placed Chantilly lace and scattered with delicate freshwater pearls and seed beading, the off-the-shoulder bodice framed the collarbone cleanly without visual clutter.',
          'Rather than heavy statement colliers, the neckline relied on luminous pearl drop earrings that caught ambient canal light as she stepped into vintage mahogany water taxis—proving why minimalist décolletage styling remains the enduring favourite among Dubai and European society brides alike.',
        ],
        paragraphsAr: [
          'رسّخت أمل كلوني معياراً عصرياً للأناقة العرائسية الهادئة خلال حفل زفافها الأسطوري في البندقية عام 2014. تميز الفستان بدانتيل الشانتيي الفرنسي المطرز يدوياً بحبات اللؤلؤ الدقيقة وخط أكتاف مكشوف أبرز عظمة الترقوة بكل رقي.',
          'وبدلاً من العقود الثقيلة، اعتمدت الإطلالة على أقراط لؤلؤ متدلية أضاءت الوجه بنعومة فائقة، وهو التوجه الذي لا يزال المفضل لدى عرائس دبي والعواصم العالمية عند تنسيق الياقات المفتوحة.',
        ],
        stylingNoteEn: 'Edit match: Lace-inspired 925 Pearl Drop & Collar Bridal Suite at Omnia Stores.',
        stylingNoteAr: 'تنسيق مقترح: طقم اللؤلؤ العرائسي الكمثري بفضة 925 من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/pearl-sets',
      },
      {
        number: '2',
        subjectEn: 'Lily Collins',
        subjectAr: 'ليلي كولينز',
        subtitleEn: 'High-Neck Hooded Guipure Lace & Cape • Dunton Hot Springs, 2021',
        subtitleAr: 'فستان دانتيل جيبير بياقة عالية ورداء كاب • كولورادو، 2021',
        handleBadge: '@thevoguenews • Bridal Couture Diary',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/bridal-veil-double-pearl-bow-suite.jpg',
        paragraphsEn: [
          'For her intimate autumn wedding in Colorado, Lily Collins revived 19th-century romanticism with a long-sleeve mermaid silhouette veiled under a sweeping hooded French lace cape. Micro-floral appliqués fused antique heirloom dressmaking with razor-sharp tailoring.',
          'Because a high-neck couture lace bodice already carries intricate surface texture from wrist to throat, stylists anchored the look solely with pavé diamond button studs and vintage-proportioned solitaire rings visible against crisp tulle cuffs.',
        ],
        paragraphsAr: [
          'في حفل زفافها الخريفي الحالم، أعادت ليلي كولينز إحياء الرومانسية الفيكتورية عبر فستان طويل الأكمام مغطى برداء كاب ذي غطاء رأس من الدانتيل الفاخر وتطريزات الزهور البارزة.',
          'ومع ارتفاع ياقة الدانتيل وتفاصيلها الغنية، يوصي منسقو الأزياء باقتصار المجوهرات على أقراط ماسية صغيرة وخواتم سوليتير مصقولة تبرز فوق الأكمام الشفافة دون تشتيت الانتباه.',
        ],
        stylingNoteEn: 'Edit match: Double Pearl Bow & Veiled Solitaire Ring Pairing via omnistores.com.',
        stylingNoteAr: 'تنسيق مقترح: طقم فيونكة اللؤلؤ المزدوج وخواتم السوليتير من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '3',
        subjectEn: 'Princess Beatrice of York',
        subjectAr: 'الأميرة بياتريس يورك',
        subtitleEn: 'Vintage Peau de Soie Taffeta Heritage Gown • Windsor, 2020',
        subtitleAr: 'فستان تفتا ملكي كلاسيكي مستعار من الخزانة الملكية • ويندسور، 2020',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/royal-vintage-car-bride-pearl-choker.jpg',
        paragraphsEn: [
          'Though photographs of her Windsor chapel ceremony evoke mid-century royal portraiture, Princess Beatrice married Edoardo Mapelli Mozzi on July 17, 2020 in a deeply personal gesture of archival sustainability. Instead of commissioning a brand-new dress, she wore an ivory Peau de Soie taffeta evening gown designed by Norman Hartnell in the 1960s, on loan from her grandmother, Queen Elizabeth II.',
          'Updated sensitively with sheer organza puff sleeves and a widened Duchess satin hem while keeping every hand-encrusted diamanté chevron intact along the bodice, the look paired seamlessly with a diamond fringe tiara and clean heirloom pearl accents—inspiring a global resurgence in vintage-cut bridal styling.',
        ],
        paragraphsAr: [
          'رغم أن صور زفافها تبدو وكأنها التُقطت في ستينيات القرن الماضي، احتفلت الأميرة بياتريس بزواجها في ويندسور عام 2020 بإطلالة ملكية مستدامة بامتياز؛ حيث استعارت فستان سهرة عاجياً من التفتا الفاخرة من تصميم نورمان هارتنيل يعود لخزانة جدتها الملكة إليزابيث الثانية.',
          'تم تعديل الفستان بإضافة أكمام أورجانزا منفوشة وحاشية من الساتان الفاخر مع الحفاظ على ترصيع الكريستال الهندسي الأصلي عند الصدر، وتنسيقه مع تاج الماس وإكسسوارات اللؤلؤ الكلاسيكية لإحياء موضة فساتين الإرث العائلي.',
        ],
        stylingNoteEn: 'Edit match: Royal Chevron Collar & White Couture Rings Plate on Omnia.',
        stylingNoteAr: 'تنسيق مقترح: عقد الشوكر الملكي ومجموعة الخواتم البيضاء الكوتور من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '4',
        subjectEn: 'Priyanka Chopra',
        subjectAr: 'بريانكا شوبرا',
        subtitleEn: '2,380,000 Mother-of-Pearl Sequins & 75-Foot Veil • Jodhpur, 2018',
        subtitleAr: 'تطريز يدوي بعرق اللؤلؤ وطرحة ملكية • جودبور، 2018',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/ivory-parasol-pearl-sunburst-suite.jpg',
        paragraphsEn: [
          'Marrying Nick Jonas inside Umaid Bhawan Palace in Rajasthan, Priyanka Chopra delivered one of the decade’s most technically ambitious bridal silhouettes: a custom high-collar column dress overlaid with a sheer hand-beaded tulle coat carrying over two million iridescent mother-of-pearl sequins.',
          'Requiring more than 1,800 hours of embroidery across international ateliers, the gown balanced ceremonial scale with translucent delicacy—complemented effortlessly by chandelier diamond drops and luminous pearl sunburst motifs built for palace-scale ceremonies.',
        ],
        paragraphsAr: [
          'في قصر أوميد بهاوان بالهند، خطفت بريانكا شوبرا الأنظار بواحد من أعقد تصاميم الزفاف في العقد الأخير: فستان أبيض بياقة عالية مطرز بأكثر من مليوني قطعة من عرق اللؤلؤ المتلألئ وطرحة امتدت لخمسة وسبعين قدماً.',
          'استغرق تنفيذ التطريز أكثر من 1800 ساعة عمل يدوي، وتكاملت فخامته القصورية مع أقراط ماسية متدلية ولمسات لؤلؤ مضيئة صُممت خصيصاً لحفلات القصور الكبرى في الهند والخليج.',
        ],
        stylingNoteEn: 'Edit match: Ivory Sunburst Pearl Parure & Cathedral Chandelier Earrings.',
        stylingNoteAr: 'تنسيق مقترح: طقم اللؤلؤ العاجي المشع وأقراط الشاندلير من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '5',
        subjectEn: 'Modern Gulf Royal & White Couture Brides',
        subjectAr: 'العروس الخليجية العصرية والكوتور الأبيض',
        subtitleEn: 'Multi-Row Freshwater Pearls & 925 White Solitaires • Dubai, 2027',
        subtitleAr: 'لؤلؤ المياه العذبة وخواتم السوليتير البيضاء • دبي، 2027',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/festival-white-couture-rings-plate.jpg',
        paragraphsEn: [
          'Across luxury Gulf ballrooms from Abu Dhabi to Riyadh, today’s heritage bride increasingly splits her wedding wardrobe into a crisp ivory architectural gown for the entrance and a high-shine sculptural jewellery transformation for late-evening photography.',
          'By replacing heavy costume alloys with certified 925 sterling silver pavé suites and multi-stone simulated diamond cuts—cushion, pear, and baguette—brides achieve gallery-grade flash reflectivity that remains weightless from Zaffa to final farewell.',
        ],
        paragraphsAr: [
          'في قاعات الأعراس الفاخرة بين أبوظبي ودبي والرياض، تتجه عروس اليوم إلى تقسيم إطلالتها بين فستان عاجي بتفاصيل معمارية دقيقة للدخول، وتبديل المجوهرات بطقم لامع منحوت لصور السهرة المتأخرة.',
          'ومع اختيار فضة 925 المعتمدة وأحجار الألماس المحاكي بقطوع الوسادة والكمثرى والباغيت، تحصل العروس على بريق كاميرات استثنائي وخفة مريحة طوال الحفل.',
        ],
        stylingNoteEn: 'Shop Standard (Rings Plate from 390 AED) vs Premium (4-Pc Suite) at Omnia.',
        stylingNoteAr: 'تسوقي الخواتم الفردية (ستاندرد) أو الأطقم الكاملة (بريميوم) عبر أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
    ],
  },

  shopping: {
    splitHero: {
      leftImage: '/omnia-luxury/canary-yellow-diamond-gala-parure-suite.jpg',
      rightImage: '/omnia-luxury/couture-asscher-omega-collar-suite.jpg',
      kickerEn: 'HARPER’S SHOPPING EDIT • INVESTOR DIRECTORY',
      kickerAr: 'دليل التسوق • مقتنيات السهرة والحفلات',
      displayTitleEn: 'The Most Coveted Jewellery Silhouettes to Shop Now',
      displayTitleAr: 'أشهر تصاميم المجوهرات الفاخرة التي تهيمن على قوائم التسوق الآن',
      dekEn:
        'Our definitive shopping breakdown separating investment-scale 4-piece gala parures (Premium Tier) from effortless daily ring stacks and pendants (Standard Tier).',
      dekAr:
        'قائمة التسوق النهائية التي تفصل بين أطقم السهرة الملكية الكاملة (البريميوم) وقطع الاقتناء اليومي وخواتم الإطلالات المتجددة (الستاندرد).',
      bylineEn: 'BY THE VOGUE NEWS MARKET EDITORS • UAE & GCC SHOPPING DESK',
      bylineAr: 'بقلم محرري التسوق • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/upcoming-events-luxury-highlights-banner.jpg',
      kickerEn: 'THE SMART COLLECTOR ARCHIVE • MUST-SHOP DROPS',
      kickerAr: 'دليل المقتنية الذكية • إصدارات الموسم',
      titleEn: 'Premium Suites vs Standard Everyday Staples: How Editors Build a Vault',
      titleAr: 'كيف توازنين بين أطقم البريميوم الفاخرة وإصدارات الستاندرد العملية في خزانتك؟',
      thumbs: [
        {
          image: '/omnia-luxury/festival-18k-gold-rings-collection-plate.jpg',
          captionEn: '18K Gold Plated Festival Ring Index',
          captionAr: 'فهرس خواتم الذهب الأصفر للمناسبات',
          articleId: 'shop-lead',
        },
        {
          image: '/omnia-luxury/festival-turquoise-paraiba-rings-plate.jpg',
          captionEn: 'Paraíba & Lagoon Cushion Drops',
          captionAr: 'مجموعة خواتم البرايبا والفيروز',
          articleId: 'shop-sec-1',
        },
        {
          image: '/omnia-luxury/holiday-omnia-velvet-bags-centerpiece.jpg',
          captionEn: 'Velvet Gift Boxes for Festive Gifting',
          captionAr: 'صناديق المخمل لهدايا الأعياد والمناسبات',
          articleId: 'shop-sec-2',
        },
        {
          image: '/omnia-luxury/crimson-blossom-pink-cabochon-ring-black.jpg',
          captionEn: 'Ruby & Cabochon Under 490 AED',
          captionAr: 'خواتم الياقوت والكابوشون بأقل من 490 درهم',
          articleId: 'shop-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES SALE',
      eyebrowAr: 'إعلان تجاري • عروض أمنية ستورز',
      badgeEn: 'SEASONAL DROPS • PREMIUM & STANDARD',
      badgeAr: 'تخفيضات الموسم • بريميوم وستاندرد',
      headlineEn: 'Upgrade Your Event Wardrobe With Certified 925 Sterling Silver',
      headlineAr: 'جددي خزانتك بأطقم فضة 925 معتمدة مع خصم خاص حتى 50%',
      subEn: 'Same-day courier across Dubai & Abu Dhabi. Tabby & Tamara 4-installment friendly.',
      subAr: 'توصيل في نفس اليوم لدبي وأبوظبي مع خيار الدفع عبر تابي وتمارا.',
      coupon: 'OMNIA-VIP15',
      image: '/omnia-luxury/holiday-crimson-gift-box-tennis-hearts.jpg',
      ctaEn: 'SHOP THE SALE ↗',
      ctaAr: 'تسوقي العروض الآن ↗',
      ctaUrl: 'https://omniastores.com',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'The Asscher-Cut Omega Gala Collar',
        subjectAr: 'عقد أوميغا بقطع الأسشر للسهرة',
        subtitleEn: 'Tier: Premium Investment Parure • Certified 925 Silver',
        subtitleAr: 'الفئة: طقم سهرة بريميوم متكامل • فضة 925',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/couture-asscher-omega-collar-suite.jpg',
        paragraphsEn: [
          'If one silhouette dominates our luxury reader carts this season, it is the graduated Asscher-cut omega collar engineered to lie flush against bare collarbones. Unlike flexible chain necklaces that twist during gala movement, articulated box links keep every step-cut stone facing the flash.',
          'Within Omnia Stores’ Premium hierarchy, four-piece architectural collars deliver maximum event presence per dirham spent—transforming simple crepe or silk column dresses into diplomatic black-tie statements.',
        ],
        paragraphsAr: [
          'يتصدر عقد أوميغا المرصع بأحجار قطع الأسشر المتدرجة قوائم مبيعات هذا الموسم بفضل ثباته الهندسي المحكم على الرقبة وعدم التفافه أثناء الحركة مقارنة بالسلاسل المرنة التقليدية.',
          'وضمن فئة البريميوم لدى أمنية ستورز، يمنح هذا الطقم المكون من 4 قطع حضوراً ملكياً يحوّل أبسط فساتين الحرير أو الكريب إلى إطلالة سهرة رسمية متكاملة.',
        ],
        stylingNoteEn: 'Available in Omnia Premium Collection with velvet travel trunk.',
        stylingNoteAr: 'متوفر في قسم البريميوم مع علبة مخملية فاخرة من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '2',
        subjectEn: 'Paraíba & Turquoise Festival Cocktail Rings',
        subjectAr: 'خواتم الكوكتيل الفيروزية والبرايبا',
        subtitleEn: 'Tier: Standard Edit • Collect 1 or Layer in 3s',
        subtitleAr: 'الفئة: إصدار ستاندرد عملي • اقتناء فردي أو مكدس',
        handleBadge: '@thevoguenews • Market Basket',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/festival-turquoise-paraiba-rings-plate.jpg',
        paragraphsEn: [
          'High-saturation lagoon blues inspired by Brazilian Paraíba tourmalines exploded across European resort collections before anchoring GCC daytime gifting edits. Because turquoise stones flatter warm olive undertones and crisp white linen equally, cocktail rings in this palette never hibernate between seasons.',
          'Classified in Omnia’s Standard catalogue for everyday accessibility, oval, cushion, and star-burst profiles allow shoppers to curate bespoke hand stacks without high-jewellery insurance premiums.',
        ],
        paragraphsAr: [
          'اكتسحت درجات الأزرق البحيري المستوحاة من أحجار البرايبا والفيروز عروض الأزياء الأوروبية، وأصبحت اليوم خياراً مفضلاً لهدايا النهار واستقبالات العيد في الخليج لتناغمها الساحر مع الكتان الأبيض والعباءات الفاتحة.',
          'تأتي هذه الخواتم ضمن فئة الستاندرد العملية لتتيح لك تنسيق تكديسات يومية متجددة بسعر في المتناول وجودة فضة مقاومة لفقدان البريق.',
        ],
        stylingNoteEn: 'Shop Standard Cocktail Rings (Starting from 290 AED equivalent) at Omnia.',
        stylingNoteAr: 'متوفرة في قسم خواتم الستاندرد الفاخرة عبر موقع أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '3',
        subjectEn: 'Canary Yellow Radiant Parures',
        subjectAr: 'أطقم الماس الأصفر الكناري المشعة',
        subtitleEn: 'Tier: Premium Red-Carpet Showcase • 4-Piece Matched Set',
        subtitleAr: 'الفئة: طقم سهرة بريميوم • 4 قطع متطابقة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/canary-yellow-diamond-gala-parure-suite.jpg',
        paragraphsEn: [
          'Warm canary-toned stone settings historically required six-figure auction budgets reserved for Geneva salesrooms. Modern simulated vivid-yellow cushion cutting captures identical double refraction alongside white pavé halos, turning autumn weddings and Ramadan galas into sunlit theatre.',
          'Pair the full necklace-bracelet-earring-ring quartet against midnight velvet, espresso brown, or champagne satin so every facet catches warm evening chandeliers.',
        ],
        paragraphsAr: [
          'ارتبطت أحجار الماس الأصفر الكناري تاريخياً بمزادات جنيف العالمية، واليوم تقدم تقنيات القطع الحديثة للأحجار المحاكية نفس الانعكاس الضوئي المبهر مع هالات بافيه بيضاء صافية.',
          'تألقي بهذا الطقم الرباعي مع فساتين المخمل الداكن أو البني الشوكولاتي أو الساتان الذهبي لتعزيز توهج الإضاءة المسائية.',
        ],
        stylingNoteEn: 'Shop Canary Parures in Premium Showcase at omniastores.com.',
        stylingNoteAr: 'تسوقي أطقم الأصفر الكناري ضمن تشكيلة البريميوم في أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '4',
        subjectEn: '18K Gold Plated Textured Signet & Halo Bands',
        subjectAr: 'خواتم الذهب الأصفر المنقوشة والهالات اليومية',
        subtitleEn: 'Tier: Standard Capsule Wardrobe Staple • Waterproof & Tarnish-Resistant',
        subtitleAr: 'الفئة: خزانة الستاندرد الأساسية • مقاومة للماء والحرارة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/festival-18k-gold-rings-collection-plate.jpg',
        paragraphsEn: [
          'Everyday luxury depends on longevity under gulf summers, perfume mist, and constant travel. Thick 18K yellow gold bonding over dense 925 sterling silver solves the classic flaking dilemma of fashion brass jewelry while retaining bright mirror luster.',
          'Editors reach especially for braided emerald-cut solitaires, honeycomb honeycomb bands, and articulated swirl rings layered two per hand over neutral tailoring.',
        ],
        paragraphsAr: [
          'تعتمد أناقة الاستخدام اليومي في الخليج على متانة الطلاء أمام الحرارة والرطوبة والعطور؛ لذلك يمنح الطلاء بالذهب عيار 18 فوق فضة 925 الأصلية لمعاناً مستداماً دون تغير اللون.',
          'يفضل محررونا الخواتم المضفرة بقطع الإميرالد وخواتم قرص العسل والتصاميم الملتفة لإضافة فخامة فورية فوق الأزياء الرسمية الكلاسيكية.',
        ],
        stylingNoteEn: 'Explore Standard 18K Gold Festival Bands at omnistores.com.',
        stylingNoteAr: 'اكتشفي خواتم الذهب الأصفر عيار 18 ضمن قائمة الستاندرد في أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '5',
        subjectEn: 'Velvet Gift Curation for Holidays & Milestones',
        subjectAr: 'فن إهداء المجوهرات في علب المخمل الملكية',
        subtitleEn: 'Gifting Edit • Unboxing Experience Built Into Every Order',
        subtitleAr: 'تجهيز الهدايا الفاخرة • تجربة فتح علب متكاملة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/holiday-omnia-velvet-bags-centerpiece.jpg',
        paragraphsEn: [
          'Half the ceremony of luxury gifting lives in the weight of the ribboned box before the clasp is even opened. Omnia Stores pairs emerald, burgundy, and jet-black brushed velvet cases with signed 925 assay certificates inside every parcel.',
          'Whether marking National Day, Eid, Christmas, or an anniversary dinner, curated gift bundles spare shoppers the rush of last-minute wrapping in Dubai malls.',
        ],
        paragraphsAr: [
          'نصف سحر الهدية الفاخرة يكمن في ثقل العلبة المخملية وأناقة تقديمها قبل رؤية التصميم الداخلي؛ وهنا تتميز أمنية ستورز بعلب مخملية مبطنة مع شهادة عيار فضة 925 في كل طلب.',
          'سواء كانت الهدية لليوم الوطني أو العيد أو ذكرى زواج خاصة، تصل الحزمة جاهزة للإهداء الفوري بأعلى معايير الفخامة.',
        ],
        stylingNoteEn: 'Order Gift-Ready Tennis Hearts & Gift Sets directly from Omnia Stores.',
        stylingNoteAr: 'اطلبي باقات الهدايا الجاهزة وأطقم التنس عبر متجر أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com',
      },
    ],
  },

  beauty: {
    splitHero: {
      leftImage: '/ai-models/omnia-beauty-model.jpg',
      rightImage: '/omnia-luxury/evening-pearl-lattice-portrait.jpg',
      kickerEn: 'HARPER’S BEAUTY ARCHIVE • LUMINOUS SKIN & PORTRAIT STYLING',
      kickerAr: 'جمال وعناية • إشراقة البشرة وتناغم الإكسسوارات',
      displayTitleEn: 'The Most Iconic Red Carpet Beauty & Jewellery Pairings',
      displayTitleAr: 'أيقونات الجمال والإشراقة وتناغمها مع المجوهرات على السجادة الحمراء',
      dekEn:
        'Why makeup artists treat white topaz, South Sea pearls, and cool emerald light reflection as extensions of complexion lighting.',
      dekAr:
        'كيف يستخدم خبراء التجميل ومضة اللؤلؤ وبريق الفضة الباردة كعاكس ضوئي طبيعي يبرز جمال البشرة في السهرات.',
      bylineEn: 'BY THE VOGUE NEWS BEAUTY DESK • COMPLEXION & PORTRAIT SERIES',
      bylineAr: 'بقلم محرري الجمال • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/pearl-revival.jpg',
      kickerEn: 'THE GLASS SKIN & PEARL INDEX • EDITOR BRIEF',
      kickerAr: 'تقرير الإشراقة المخملية واللؤلؤ الطبيعي',
      titleEn: 'Soft-Focus Satin Skin Meets High-Refraction Gemstones: 4 Tricks Artists Swear By',
      titleAr: 'البشرة الحريرية المضيئة مع الأحجار الكريمة: 4 أسرار يعتمدها خبراء التجميل',
      thumbs: [
        {
          image: '/editorial-looks/baroque-pearl-drop-diamond-flora-model.jpg',
          captionEn: 'Why Pearl Drops Lift Cheekbone Highlight',
          captionAr: 'سر إضاءة أقراط اللؤلؤ لعظمة الوجنتين',
          articleId: 'beau-lead',
        },
        {
          image: '/omnia-luxury/couture-pink-sapphire-collar-look2.jpg',
          captionEn: 'Rose Petal Lip Tints for Cool Stones',
          captionAr: 'درجات الروج الوردي المتناغمة مع الزفير',
          articleId: 'beau-sec-1',
        },
        {
          image: '/omnia-luxury/gold-sakura-floral-studs.jpg',
          captionEn: 'Sleek Buns & Architectural Gold Studs',
          captionAr: 'تسريحات الكعكة المشدودة مع أقراط الزهور',
          articleId: 'beau-sec-2',
        },
        {
          image: '/omnia-luxury/paraiba-emerald-cocktail-rings-hand.jpg',
          captionEn: 'French Bare Nails vs Emerald Cut Stones',
          captionAr: 'المناكير النيود مع خواتم الكوكتيل الخضراء',
          articleId: 'beau-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES BEAUTY EDIT',
      eyebrowAr: 'إعلان تجاري • أمنية ستورز للجمال',
      badgeEn: 'PORTRAIT ILLUMINATION • SAVE 15% CODE',
      badgeAr: 'إضاءة الوجه المثالية • كود خصم 15%',
      headlineEn: 'Frame Your Glow With Soft-Luster Pearl Drops & 925 Ear Jackets',
      headlineAr: 'أبرزي إشراقة وجهك مع أقراط اللؤلؤ المصقول وفضة 925 اللامعة',
      subEn: 'Engineered for zero ear lobe irritation • Nickel-free certified 925 sterling silver.',
      subAr: 'فضة 925 خالية من النيكل ومريحة للبشرة الحساسة في الاستخدام الطويل.',
      coupon: 'OMNIA-VIP15',
      image: '/editorial-looks/baroque-pearl-drop-diamond-flora-model.jpg',
      ctaEn: 'SHOP EARRINGS & SETS ↗',
      ctaAr: 'تسوقي الأقراط والأطقم ↗',
      ctaUrl: 'https://omniastores.com/collections/earrings',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'The Pearl Cheekbone Optical Trick',
        subjectAr: 'خدعة اللؤلؤ لإضاءة عظمة الوجنتين',
        subtitleEn: 'Backstage Lighting Secret • Milan & Dubai Fashion Weeks',
        subtitleAr: 'سر إضاءة الكواليس • أسابيع الموضة في ميلانو ودبي',
        layoutVariant: 'side-by-side',
        image: '/editorial-looks/baroque-pearl-drop-diamond-flora-model.jpg',
        paragraphsEn: [
          'Ask any editorial makeup artist why classic brides never abandon luminous white pearls, and the answer has little to do with nostalgia: soft satin nacre acts like a handheld studio bounce card under the jawline, bouncing warm light upward onto hollowed shadows.',
          'Rather than stacking sparkling micro-shimmer along the cheekbones—which often photographs textured under flash—pair velvet-matte cream blush with sculpted pearl drop silhouettes that do the brightening work naturally.',
        ],
        paragraphsAr: [
          'سر تمسك خبراء المكياج بأقراط اللؤلؤ الأبيض لا يعود إلى طابعها الكلاسيكي فحسب، بل لأن صدف اللؤلؤ الهادئ يعمل كعاكس ضوء استوديو طبيعي أسفل خط الفك ليرفع إضاءة الوجنتين بنعومة.',
          'للحصول على أجمل صور دون لمعة زائدة، نسّقي أحمر الخدود الكريمي المخملي مع أقراط اللؤلؤ المتدلية بدلاً من الإفراط في الهايلايتر البودرة.',
        ],
        stylingNoteEn: 'Shop Baroque Pearl Drops & Floral Settings at omnistores.com.',
        stylingNoteAr: 'اكتشفي أقراط اللؤلؤ الباروكي وأزهار الفضة لدى أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/pearl-sets',
      },
      {
        number: '2',
        subjectEn: 'Rosewater Flush & Pink Sapphire Contrast',
        subjectAr: 'تورّد البشرة الوردية مع الزفير الوردي',
        subtitleEn: 'Cool-Undertone Complexion Harmony • Spring 2027 Trend',
        subtitleAr: 'تناغم الدرجات الباردة • صيحة ربيع 2027',
        handleBadge: '@thevoguenews • Beauty Lab',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/couture-pink-sapphire-collar-look2.jpg',
        paragraphsEn: [
          'Soft sakura pinks and crushed-berry stains return with structural clarity when worn opposite icy rhodium-plated white silver and pink sapphire drops. Cool reflective stone facets neutralise dull sallow cast in indoor restaurant sconces.',
          'Keep lashes feathered and brows brushed upward to match open lattice collar spacing, avoiding heavy smokey liner that competes against intricate gemstone work.',
        ],
        paragraphsAr: [
          'تتألق درجات الوردي التوتي والشفاه المطفية الهادئة بصورة استثنائية عند تقابلها مع الفضة البيضاء المطلية بالروديوم وأحجار الزفير الوردي؛ حيث تعادل الومضات الباردة شحوب الإضاءة الداخلية.',
          'احرصي على تسريح الحواجب للأعلى ووضع مسكارا خفيفة لتتركي المساحة البصرية كاملة لتدرجات الأحجار الكريمة حول الرقبة.',
        ],
        stylingNoteEn: 'Explore Pink Sapphire Collars (Premium) & Sakura Studs (Standard).',
        stylingNoteAr: 'تسوقي عقود الزفير الوردي (بريميوم) وأقراط ساكورا (ستاندرد) عبر أمنية.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '3',
        subjectEn: 'Clean-Girl Ballet Buns & Sculptural Gold Drops',
        subjectAr: 'كعكة الباليه المشدودة مع أقراط الذهب المنحوت',
        subtitleEn: 'Desert Heat Proofing • UAE Summer Beauty Protocol',
        subtitleAr: 'ثبات الأناقة في حر الصيف • روتين الجمال الإماراتي',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/gold-sakura-floral-studs.jpg',
        paragraphsEn: [
          'Humidity-tested styling starts with pulled-back centre-part chignons misted with weightless squalane shine serum. Clearing hair from the temples puts immediate focus on sculptural ear architecture—especially hammered sunburst fans and 18K floral gold studs.',
          'Unlike brass plating that tarnishes alongside alcohol-heavy hairsprays, non-reactive gold-bonded 925 sterling silver maintains high-karat reflectivity straight from afternoon brunch to midnight terrace.',
        ],
        paragraphsAr: [
          'يبدأ تحدي رطوبة الصيف بتسريحة الكعكة المصقولة مع فرق وسط أنيق، وهو ما يكشف الأذنين بشكل مثالي لإبراز الأقراط الذهبية المنحوتة بتصاميم الأزهار والشمس.',
          'وعلى عكس الإكسسوارات النحاسية التي تفقد بريقها عند ملامسة مثبتات الشعر والعطور، تحتفظ فضة 925 المطلية بالذهب عيار 18 ببريقها من الصباح حتى منتصف الليل.',
        ],
        stylingNoteEn: 'Shop Gold Sakura Floral Studs & Sunburst Fans in Standard Edit.',
        stylingNoteAr: 'تسوقي أقراط زهور الساكورا الذهبية ضمن فئة الستاندرد من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/earrings',
      },
      {
        number: '4',
        subjectEn: 'The Clean French Manicure & Cocktail Ring Balance',
        subjectAr: 'الأظافر الطبيعية وتوازن خواتم الكوكتيل الفاخرة',
        subtitleEn: 'Hand-Focus Portrait Dressing • Close-Up Standard',
        subtitleAr: 'جمال اليدين في لقطات التصوير القريبة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/paraiba-emerald-cocktail-rings-hand.jpg',
        paragraphsEn: [
          'High-resolution ring photography changed manicure preferences across global fashion capitals: bulky acrylics stepped aside for sheer milky-rose bases and micro-oval nail plates that lengthen finger proportions inside cocktail ring portraits.',
          'When sporting oversize emerald or Paraíba cushion cuts, bare glossy nails ensure gemstone colour remains the undisputed focal anchor.',
        ],
        paragraphsAr: [
          'غيّرت كاميرات الهواتف الحديثة أسلوب طلاء الأظافر؛ إذ تراجعت الأظافر الطويلة المزدحمة لصالح الدرجات الحليبية الشفافة التي تطيل الأصابع وتضاعف جمال خواتم الكوكتيل الملونة.',
          'عند ارتداء خاتم كبير من الزمرد أو الفيروز، يضمن المانيكير الهادئ بقاء اللون الجوهري للخاتم هو البطل المطلق للإطلالة.',
        ],
        stylingNoteEn: 'Pair Sheer Nails with Paraíba & Emerald Cocktail Rings from Omnia.',
        stylingNoteAr: 'نسّقي طلاء الأظافر الشفاف مع خواتم البرايبا والزمرد من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '5',
        subjectEn: 'Warm Honey Bronzer Meets Rainbow Tourmaline Glow',
        subjectAr: 'البرونزر الدافئ مع بريق الأحجار الملونة المتدرجة',
        subtitleEn: 'Golden-Hour Glow Edit • Oud & Amber Complexion Notes',
        subtitleAr: 'إطلالة الساعة الذهبية • دفء البرونز والأحجار المتعددة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/couture-multicolor-floral-parure.jpg',
        paragraphsEn: [
          'Sun-kissed terracotta bronzer across the nose bridge and collarbone comes alive next to multi-stone garnet, peridot, amethyst, and citrine botanical settings. Rather than locking yourself into a single eyeshadow tone, multicolor floral colliers echo golden-hour warmth across every skin depth.',
          'Keep skin hydrated with peptide mist before clasping low collars so collarbones catch seamless candlelight shimmer.',
        ],
        paragraphsAr: [
          'ينتعش المكياج البرونزي الدافئ بصورة رائعة عند ارتدائه مع العقود المرصعة بأحجار متعددة الألوان مثل الجارنيت والأمثيست والسترين بتصاميم زهرية حيوية.',
          'ينعكس هذا التناغم اللوني بجمال فائق على البشرة العربية السمراء والفاتحة على حد سواء خلال حفلات الغروب والاستقبالات المسائية.',
        ],
        stylingNoteEn: 'Featured Look: Couture Multicolor Botanical Parure at omniastores.com.',
        stylingNoteAr: 'الإطلالة المختارة: الطقم الزهري متعدد الألوان من تشكيلة أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
    ],
  },

  fashion: {
    splitHero: {
      leftImage: '/omnia-luxury/diamond-bow-collar-opera-gloves.jpg',
      rightImage: '/omnia-luxury/ruby-emerald-cut-collar-gala.jpg',
      kickerEn: 'HARPER’S FASHION DESK • HAUTE COUTURE & EVENINGWEAR',
      kickerAr: 'قسم الأزياء العالمية • الكوتور وإطلالات السهرة',
      displayTitleEn: 'The Most Iconic Runway & Eveningwear Silhouettes',
      displayTitleAr: 'أيقونات الأزياء ومنصات العروض: كيف تصنع التفاصيل طابعاً خالداً',
      dekEn:
        'From velvet opera gloves anchored by diamond ribbon chokers to architectural tailored blazers worn with serpent sapphire sets.',
      dekAr:
        'من قفازات الأوبرا المخملية وعقود الشوكر الماسية وصولاً إلى البدلات المفصلة بدقة مع مجوهرات الزفير الكلاسيكية.',
      bylineEn: 'BY THE VOGUE NEWS FASHION CRITICS • PARIS & DUBAI RUNWAY NOTES',
      bylineAr: 'بقلم نقاد الموضة • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/the-occasionwear-edit.jpg',
      kickerEn: 'RUNWAY STYLING BIBLE • THE SILHOUETTE FILES',
      kickerAr: 'ملفات المنصة • قواعد تنسيق الأزياء الراقية',
      titleEn: 'Opera Gloves, Power Blazers & Fluid Satin: 4 Dress Codes Mastering Eveningwear',
      titleAr: 'قفازات الأوبرا والبليزر المحدد والساتان الانسيابي: 4 قواعد تتصدر السهرات',
      thumbs: [
        {
          image: '/omnia-luxury/sapphire-serpent-blazer-suite.jpg',
          captionEn: 'Tailored Menswear Blazers + Sapphire Stones',
          captionAr: 'تنسيق البليزر الرسمي مع أطقم الزفير',
          articleId: 'fash-lead',
        },
        {
          image: '/omnia-luxury/ruby-emerald-cut-collar-gala.jpg',
          captionEn: 'Crimson Velvet Draping for Autumn Galas',
          captionAr: 'فخامة المخمل والياقوت الأحمر في السهرات',
          articleId: 'fash-sec-1',
        },
        {
          image: '/omnia-luxury/parisian-veil-leather-opera-choker.jpg',
          captionEn: 'Birdcage Veils & Parisian Leather Glamour',
          captionAr: 'جاذبية الطرحات الباريسية والشوكر الكلاسيكي',
          articleId: 'fash-sec-2',
        },
        {
          image: '/omnia-luxury/arctic-quill-marquise-diamond-parure.jpg',
          captionEn: 'Sculpted Feather Marquise Necklines',
          captionAr: 'تصاميم الريش الماسي بقطع الماركيز',
          articleId: 'fash-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES FASHION',
      eyebrowAr: 'إعلان تجاري • أمنية ستورز للأزياء',
      badgeEn: 'RUNWAY PARTNER • PREMIUM & STANDARD TIERS',
      badgeAr: 'شريك الإطلالات • فئة البريميوم والستاندرد',
      headlineEn: 'Complete Every Tailored Look With Architectural 925 Statement Suites',
      headlineAr: 'أكملي كل إطلالة سهرة أو بدلة رسمية بمجوهرات فضة 925 معمارية التصميم',
      subEn: 'Shop full couture collar suites or refined solitaire drops directly online.',
      subAr: 'اطلبي عقود السهرة الكاملة أو أقراط القطع الواحد عبر المتجر الإلكتروني.',
      coupon: 'OMNIA-VIP15',
      image: '/omnia-luxury/arctic-quill-marquise-diamond-parure.jpg',
      ctaEn: 'SHOP THE EDIT ↗',
      ctaAr: 'تسوقي الإطلالات ↗',
      ctaUrl: 'https://omniastores.com/collections/full-sets',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'Opera Gloves & High-Carat Diamond Bow Chokers',
        subjectAr: 'قفازات الأوبرا وعقود الفيونكة الماسية',
        subtitleEn: 'Noir Atelier Revival • Autumn/Winter Couture Week',
        subtitleAr: 'إحياء أناقة المشاغل الباريسية • أسبوع الهوت كوتور',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/diamond-bow-collar-opera-gloves.jpg',
        paragraphsEn: [
          'Elongated silk and sheer tulle opera gloves returned across Paris runways not as costume drama, but as an optical canvas for sculptural wrists and collars. When black sleeves consume visual noise from fingertip to bicep, the neckline demands architectural precision.',
          'A graduated marquise ribbon collar worn high on the clavicle draws upward symmetry along the throat—while sparkling solitaire bracelets clasped directly OVER dark satin cuffs became the season’s sharpest red-carpet flex.',
        ],
        paragraphsAr: [
          'عادت قفازات الأوبرا المصنوعة من التول الأسود والحرير إلى منصات باريس كخلفية بصرية مثالية تبرز بريق المعصم والرقبة دون أي تشتيت.',
          'ومع تغطية الأكمام باللون الأسود الكامل، يبرز عقد الفيونكة الماسي في أعلى الرقبة مع الأساور المصفوفة فوق القفاز لإطلالة باريسية ساحرة.',
        ],
        stylingNoteEn: 'Style with Diamond Bow Collar & Tennis Stacks from Omnia Stores.',
        stylingNoteAr: 'نسّقي الإطلالة مع عقد الفيونكة وأساور التنس من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '2',
        subjectEn: 'Sharp Structured Blazers Over Royal Blue Sapphires',
        subjectAr: 'البليزر المحدد الكتفين فوق أطقم الزفير الأزرق',
        subtitleEn: 'Power Suited Glamour • DIFC to Knightsbridge',
        subtitleAr: 'أناقة بدلات السهرة • من دبي إلى لندن',
        handleBadge: '@thevoguenews • Tailored Archive',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/sapphire-serpent-blazer-suite.jpg',
        paragraphsEn: [
          'Menswear wool tailoring unbuttoned cleanly down to a bare satin lapel only works when anchored by rich tonal gemstone density. Royal Kashmir-blue sapphires nested inside serpent or geometric links supply immediate authority inside boardroom-to-gala evenings.',
          'Keep lapels knife-pressed and let high-contrast cobalt facets bounce against chalk-white or obsidian crepe suiting.',
        ],
        paragraphsAr: [
          'يكتمل سحر البدلة النسائية المفصلة وياقات الساتان المفتوحة عند ملء الفراغ بحجر ذي عمق لوني ملكي مثل الزفير الأزرق الكشميري المصمم بانسيابية الأفعى أو الهندسة الكلاسيكية.',
          'يمنح التباين بين الأزرق العميق والبليزر الأسود أو الأبيض حضوراً قيادياً فخماً يناسب أمسيات المعارض والمؤتمرات والعشاءات الرسمية.',
        ],
        stylingNoteEn: 'Shop Sapphire Serpent Blazer Suites (Premium) at omniastores.com.',
        stylingNoteAr: 'تسوقي طقم الزفير الملكي المصمم للياقات المفتوحة عبر أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '3',
        subjectEn: 'Step-Cut Ruby Red & Sculpted Evening Velvet',
        subjectAr: 'الياقوت الأحمر بقطع الإميرالد مع المخمل المسائي',
        subtitleEn: 'Gala Statement Hue • Festive Winter 2026/2027',
        subtitleAr: 'لون الموسم الجريء • سهرات شتاء 2026/2027',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/ruby-emerald-cut-collar-gala.jpg',
        paragraphsEn: [
          'Deep pigeon-blood crimson reclaimed center stage from muted beige minimalism across winter collections. Where round gems sparkle chaotically, broad baguette and emerald-cut rubies project serene liquid depth across the chest.',
          'Pair ruby collars strictly against black wool-silk, pearl grey, or monochrome ivory draping so the jewel colour acts as the outfit’s solitary signature punctuation.',
        ],
        paragraphsAr: [
          'استعاد الأحمر الياقوتي العميق موقعه في صدارة السهرات على حساب الألوان المحايدة الباهتة؛ خاصة عند قصه بقطع الإميرالد والمستطيلات النظيفة التي تمنح عمقاً لونياً مصقولاً.',
          'يُنصح بتنسيق عقود الياقوت الأحمر مع فساتين سوداء أو رمادية لؤلؤية أو عاجية صافية لتبقى الأحجار الحمراء نقطة التركيز الساحرة.',
        ],
        stylingNoteEn: 'Explore Ruby Gala Collar Sets & Baguette Eternity Rings at Omnia.',
        stylingNoteAr: 'اكتشفي عقود الياقوت الأحمر وخواتم الباغيت الدائرية في أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '4',
        subjectEn: 'The Birdcage Veil & Neo-Goth Opera Choker',
        subjectAr: 'طرحة الشبكة الباريسية وشوكر الأوبرا العصري',
        subtitleEn: 'Avant-Garde Cocktail Edit • Paris Eveningwear',
        subtitleAr: 'لمسة باريسية جريئة لحفلات الكوكتيل',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/parisian-veil-leather-opera-choker.jpg',
        paragraphsEn: [
          'Birdcage veiling over crimson or berry lipstick channels golden-age cinema while breaking stiff formal dress codes. Adding a silver-set drop pendant chokers tightly across the center throat modernises historical couture silhouettes for late-night openings and fashion dinners.',
          'Matched with micro-pavé hoops and minimalist cocktail rings, the ensemble captures editorial polish without heavy layered necklaces.',
        ],
        paragraphsAr: [
          'تستحضر طرحة الشبكة القصيرة سحر السينما الباريسية الكلاسيكية مع كسر رتابة الفساتين المعتادة، لا سيما عند تنسيقها مع عقد شوكر يلتصق برقة بمنتصف العنق.',
          'أضيفي أقراط دائرية ناعمة وخاتم سوليتير واحداً لإطلالة كوكتيل مسائية واثقة وأنيقة.',
        ],
        stylingNoteEn: 'Featured Standard/Couture Look: Opera Choker Drop via Omnia.',
        stylingNoteAr: 'متوفر ضمن إصدارات الكوكتيل الباريسية لدى أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/necklaces',
      },
      {
        number: '5',
        subjectEn: 'Arctic Marquise Quill Feathers for Strapless Necklines',
        subjectAr: 'عقود الريش الماسي لفساتين الأكتاف المكشوفة',
        subtitleEn: 'Haute Atelier Craft • Directional Light Movement',
        subtitleAr: 'إبداع الريش المرصع • انسيابية حركية مع الإضاءة',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/arctic-quill-marquise-diamond-parure.jpg',
        paragraphsEn: [
          'Strapless column gowns demand necklines that echo natural curves rather than hanging stiffly downward. Hand-articulated marquise quill feathers sweep diagonally across collarbones like frost crystals frozen mid-motion.',
          'Articulated links flex effortlessly as you turn toward cameras, making feather motifs the standout choice for award nights and black-tie receptions.',
        ],
        paragraphsAr: [
          'تتطلب الفساتين مكشوفة الأكتاف عقوداً تحتضن انحناءات الجسم بدلاً من التدلي الجامد؛ وهنا تتألق تصاميم الريش المرصعة بأحجار الماركيز المتداخلة كبلورات متجمدة تنساب برقة مع الحركة.',
          'تسمح المفاصل الدقيقة للعقد بالتجاوب مع حركة الكتفين، ما يجعله الخيار الأمثل لحفلات الجوائز والاستقبالات الملكية.',
        ],
        stylingNoteEn: 'Shop Arctic Quill Marquise Parure (Premium Edit) on omniastores.com.',
        stylingNoteAr: 'تسوقي طقم الريش الماسي (بريميوم) حصرياً في أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
    ],
  },

  celebrity: {
    splitHero: {
      leftImage: '/omnia-luxury/couture-pink-sapphire-triple-feather-suite.jpg',
      rightImage: '/editorial-looks/ruby-gala-marquise-diamond-suite.jpg',
      kickerEn: 'HARPER’S CELEBRITY ARCHIVE • RED CARPET DIARIES',
      kickerAr: 'مشاهير وأيقونات • كواليس السجادة الحمراء',
      displayTitleEn: 'The Most Iconic Red Carpet Jewellery Moments of the Era',
      displayTitleAr: 'أيقونات المجوهرات على السجادة الحمراء: إطلالات خطفت عدسات العالم',
      dekEn:
        'A close-up archive of the chandelier drops, emerald cascades, and canary butterflies stylists rely on when 400 photographers wait on the carpet.',
      dekAr:
        'تحليل دقيق لأفخم العقود الماسية وشلالات الزمرد وأقراط الشاندلير التي تعتمدها نجمات هوليوود والعالم العربي أمام عدسات الصحافة.',
      bylineEn: 'BY THE VOGUE NEWS CELEBRITY & STYLIST DESK • CANNES TO DUBAI',
      bylineAr: 'بقلم محرري المشاهير والأسلوب • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/ruby-statements.jpg',
      kickerEn: 'STYLIST VAULT SECRETS • BEHIND THE CARPET',
      kickerAr: 'أسرار منسقي المشاهير في المهرجانات العالمية',
      titleEn: 'Canary Butterflies, Colombian Emerald Tiers & Pink Sapphires in Motion',
      titleAr: 'الفراشات الصفراء وطبقات الزمرد الكولومبي: مجوهرات تتحرك مع الكاميرا',
      thumbs: [
        {
          image: '/editorial-looks/canary-butterfly-pendant-model.jpg',
          captionEn: 'Canary Butterfly Pendant Styling Notes',
          captionAr: 'قصة عقد الفراشة الذهبية الشهير',
          articleId: 'cel-lead',
        },
        {
          image: '/omnia-luxury/couture-triple-tier-emerald-tennis-suite.jpg',
          captionEn: 'Why Multi-Tier Tennis Necklaces Rule Film Festivals',
          captionAr: 'لماذا تكتسح عقود التنس متعددة الطبقات المهرجانات؟',
          articleId: 'cel-sec-1',
        },
        {
          image: '/omnia-luxury/couture-pear-fringe-chandelier-parure.jpg',
          captionEn: 'Chandelier Fringe Drops Under Stage Lighting',
          captionAr: 'أقراط الشاندلير تحت أضواء المسارح والمهرجانات',
          articleId: 'cel-sec-2',
        },
        {
          image: '/omnia-luxury/festival-pink-sapphire-rings-plate.jpg',
          captionEn: 'Pink Cushions Trending on Celebrity Press Tours',
          captionAr: 'صيحة الخواتم الوردية في جولات الصحافة العالمية',
          articleId: 'cel-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES RED CARPET',
      eyebrowAr: 'إعلان تجاري • أمنية ستورز للسهرات',
      badgeEn: 'CELEBRITY VAULT DUOS • UP TO 50% OFF',
      badgeAr: 'تألق النجمات • خصم يصل إلى 50%',
      headlineEn: 'Own the Red Carpet Aesthetic With Certified 925 Gala Parures',
      headlineAr: 'اقتني بريق السجادة الحمراء بأطقم سهرة فضة 925 معتمدة وتصميم عالمي',
      subEn: 'Shop full festival emerald necklaces & celebrity pendant drops delivered directly to your door.',
      subAr: 'عقود المهرجانات الزمردية وعقود الفراشة جاهزة للشحن الفوري.',
      coupon: 'OMNIA-VIP15',
      image: '/omnia-luxury/couture-triple-tier-emerald-tennis-suite.jpg',
      ctaEn: 'SHOP THE VAULT ↗',
      ctaAr: 'تسوقي من الخزانة ↗',
      ctaUrl: 'https://omniastores.com/collections/full-sets',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'The Triple-Tier Colombian Emerald Cascade',
        subjectAr: 'شلال الزمرد الكولومبي ثلاثي الطبقات',
        subtitleEn: 'Cannes & Venice Red Carpet Blueprint • High-Impact Deco',
        subtitleAr: 'بصمة مهرجاني كان والبندقية • فخامة ثلاثية الطبقات',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/couture-triple-tier-emerald-tennis-suite.jpg',
        paragraphsEn: [
          'Year after year at Cannes’ Palais des Festivals, nothing commands close-up telephoto lenses like graduated tennis tiers contrasting pure white stone fire against vivid Colombian emerald saturation. Stacking two bright white rows directly above an emerald-cut skirt mirrors archival 1930s high-jewellery layering.',
          'Styled against asymmetric black couture silhouettes, the multi-row cascade eliminates the need for excessive hairpins or metallic clutches—leaving maximum flash reflection centered at the throat and wrist.',
        ],
        paragraphsAr: [
          'عاماً بعد عام على درجات مهرجان كان، لا شيء يخطف عدسات المصورين مثل تدرج عقود التنس البيضاء المنسدلة فوق صف من الزمرد الكولومبي الأخضر الزاهي، مستحضراً كلاسيكيات الثلاثينيات الذهبية.',
          'وعند تنسيقه مع فستان أسود بكتف واحد، يستغني الطقم عن أي إكسسوار إضافي ليبقي التركيز البصري منصباً على بريق الرقبة والمعصم.',
        ],
        stylingNoteEn: 'Shop Triple-Tier Emerald Tennis Suite in Omnia Premium Collection.',
        stylingNoteAr: 'متوفر في تشكيلة البريميوم: طقم التنس ثلاثي الطبقات بالزمرد لدى أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '2',
        subjectEn: 'Pink Sapphire Triple-Feather Gala Suites',
        subjectAr: 'أطقم الريش الثلاثي بالزفير الوردي والماس',
        subtitleEn: 'Romantic Press-Tour Glamour • Los Angeles & Riyadh',
        subtitleAr: 'أناقة الجولات الإعلامية والحفلات المسائية',
        handleBadge: '@thevoguenews • Carpet Diary',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/couture-pink-sapphire-triple-feather-suite.jpg',
        paragraphsEn: [
          'Pastel pink cushion and marquise-cut feather clusters softened sharp structured evening dresses across recent film festival premieres. Unlike sugary bubblegum tones, saturated purplish-pink sapphires carry grown-up architectural poise beside crisp white baguettes.',
          'Paired with brushed chignons and matching drop bracelets, the triple-feather sweep adds romantic softness tailored to modern award ceremonies.',
        ],
        paragraphsAr: [
          'أضافت عقود الريش الثلاثي المرصعة بالزفير الوردي توازناً شاعرياً لفخامة الفساتين الحادة في مهرجانات السينما العالمية، بفضل درجة الوردي العميقة المتزنة مع الباغيت الأبيض.',
          'ومع رفعة شعر ناعمة وسوار متناغم، يمنح التصميم حضوراً رقيقاً وعصرياً يبرز جمال الرقبة بكل رقي.',
        ],
        stylingNoteEn: 'Shop Pink Sapphire Triple-Feather Parure via omnistores.com.',
        stylingNoteAr: 'تسوقي طقم الريش بالزفير الوردي من مجموعة أمنية ستورز الفاخرة.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '3',
        subjectEn: 'The Canary Yellow Butterfly Solitaire Moment',
        subjectAr: 'إطلالة عقد الفراشة الصفراء المرصعة بالماس',
        subtitleEn: 'Pop Culture Favourite • Standard Layering Icon',
        subtitleAr: 'أيقونة الأسلوب الشبابي • فئة ستاندرد للاقتناء اليومي',
        layoutVariant: 'side-by-side',
        image: '/editorial-looks/canary-butterfly-pendant-model.jpg',
        paragraphsEn: [
          'Not every headline-making celebrity jewel arrives as an armored banquet bib. Playful asymmetric butterfly pendants set in vivid canary yellow quickly became cult favourites among musicians and young actresses on late-night talk shows and spring premieres.',
          'Lightweight enough to sit solo on bare skin above silk slip dresses or collared poplin shirts, this signature pendant delivers cheerful sparkle every day of the week.',
        ],
        paragraphsAr: [
          'ليست كل المجوهرات الشهيرة عقوداً ضخمة ثقيلة؛ فقد استحوذت قلائد الفراشة المرصعة بأحجار صفراء مشرقة على قلوب النجمات الشابات في البرامج الحوارية وإطلالات الربيع العفوية.',
          'وبخفتها المثالية فوق فساتين الساتان الناعمة أو القمصان المفتوحة، تمنحك هذه القلادة إشراقة يومية جذابة بسعر فئة الستاندرد.',
        ],
        stylingNoteEn: 'Shop Canary Butterfly Pendants (Standard Edit) at Omnia Stores.',
        stylingNoteAr: 'تسوقي قلادة الفراشة الصفراء ضمن فئة الستاندرد عبر أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/necklaces',
      },
      {
        number: '4',
        subjectEn: 'Marquise Ruby Flower Gala Sets on Ivory Skin',
        subjectAr: 'شلالات الياقوت الأحمر والماركيز تحت الأضواء',
        subtitleEn: 'Heritage Cinema Glamour • Old-Hollywood Sparkle',
        subtitleAr: 'سحر هوليوود الكلاسيكي وبريق الياقوت الملكي',
        layoutVariant: 'side-by-side',
        image: '/editorial-looks/ruby-gala-marquise-diamond-suite.jpg',
        paragraphsEn: [
          'Inspired by screen sirens of classic Monte Carlo galas, floral crimson ruby suites alternating tapered marquise petals radiate intensity under yellow flash bulbs. Stylists consistently choose ruby-and-diamond parures when stars wear cream, espresso brown, or matte black.',
          'Complete four-piece matching preserves disciplined rhythm between dangling cluster earrings, statement collar, and sculpted ring.',
        ],
        paragraphsAr: [
          'بإلهام من نجمات مونت كارلو الكلاسيكيات، تشع أطقم الزهور المرصعة بالياقوت الأحمر والماركيز الماسي بحيوية مذهلة تحت أضواء الكاميرات، خاصة مع الفساتين السوداء أو العاجية.',
          'يضمن تناسق القطع الأربع—العقد والأقراط والسوار والخاتم—انسجاماً كلاسيكياً خالداً.',
        ],
        stylingNoteEn: 'Available in Omnia Premium Crimson Showcase Collection.',
        stylingNoteAr: 'متوفر في تشكيلة الياقوت الأحمر الفاخرة بموقع أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '5',
        subjectEn: 'Chandelier Fringe Cascades Built for Motion',
        subjectAr: 'شلالات أقراط الشاندلير الحركية للسهرة',
        subtitleEn: 'Staircase Choreography Jewellery • High Reflection',
        subtitleAr: 'تصاميم متحركة تتراقص مع خطواتك على السجادة الحمراء',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/couture-pear-fringe-chandelier-parure.jpg',
        paragraphsEn: [
          'Articulated pear-drop fringes were engineered specifically for walking and turning. Each individually hinged teardrop swings slightly out of sync with its neighbor, multiplying light dispersion even inside dim candlelit ballrooms.',
          'Styled alongside sleek middle-part silhouettes, articulated pear chandelier suites guarantee effortless drama without heavy metal strain.',
        ],
        paragraphsAr: [
          'صُممت شلالات القطرات الكمثرية المتحركة خصيصاً للحركة والمشي؛ حيث يتمايل كل فص مفصلي بانسيابية مستقلة لمضاعفة انعكاس الضوء في القاعات ذات الإضاءة الخافتة.',
          'وعند اعتمادها مع شعر مفرود من المنتصف أو مرفوع بنعومة، تمنحك دراما بصرية مبهرة دون ثقل.',
        ],
        stylingNoteEn: 'Shop Couture Pear Fringe Chandelier Parure via omnistores.com.',
        stylingNoteAr: 'تسوقي طقم شلال الشاندلير الكمثري عبر موقع أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
    ],
  },

  culture: {
    splitHero: {
      leftImage: '/banners/national-day-spirit-of-emirates-banner.jpg',
      rightImage: '/omnia-luxury/national-day-uae-tricolor-rings-plate.jpg',
      kickerEn: 'HARPER’S CULTURE & HERITAGE • GCC ARTS, GALA & HOSPITALITY',
      kickerAr: 'ثقافة وتراث • الفنون والهوية الخليجية الفاخرة',
      displayTitleEn: 'The Defining Cultural & Royal Jewellery Icons of the GCC',
      displayTitleAr: 'محطات ثقافية وفنية صاغت لغة المجوهرات الفاخرة في الإمارات والخليج',
      dekEn:
        'From National Day tri-color botanical motifs and Louvre Abu Dhabi opening galas to Ramadan night hospitality and heirloom craftsmanship.',
      dekAr:
        'من رمزية الألوان الوطنية في عيد الاتحاد ومعارض الفنون في أبوظبي إلى ليالي رمضان العامرة وحرفية الصياغة المتوارثة.',
      bylineEn: 'BY THE VOGUE NEWS CULTURE & SOCIETY EDITORS • UAE & RIYADH',
      bylineAr: 'بقلم محرري الثقافة والمجتمع • ذا فوغ نيوز',
    },
    collageShowcase: {
      bannerImage: '/banners/ramadan-grace-light-elegance-banner.jpg',
      kickerEn: 'HERITAGE DISPATCH • EXHIBITIONS & SEASONAL SALONS',
      kickerAr: 'تقارير الثقافة • الفنون ومجالس الضيافة الراقية',
      titleEn: 'Crescent Light, National Pride & Museum Opening Nights: Inside Gulf Style Culture',
      titleAr: 'ضوء الهلال والهوية الوطنية وليالي المتاحف: كيف تتقاطع الثقافة مع المجوهرات؟',
      thumbs: [
        {
          image: '/omnia-luxury/national-day-uae-tricolor-rings-plate.jpg',
          captionEn: 'UAE Flag Stones: Emerald, Ruby & White',
          captionAr: 'تناسق ألوان العلم الإماراتي في الخواتم الفاخرة',
          articleId: 'cul-lead',
        },
        {
          image: '/omnia-luxury/coastal-pearl-lattice-tassel-collar.jpg',
          captionEn: 'Gulf Pearl Diving Heritage Reimagined',
          captionAr: 'إعادة تصور إرث الغوص على اللؤلؤ في عقود التراث',
          articleId: 'cul-sec-1',
        },
        {
          image: '/banners/new-year-timeless-elegance-banner.jpg',
          captionEn: 'Museum Gala & Opera Opening Dress Codes',
          captionAr: 'قواعد الأناقة في افتتاحيات الأوبرا والمتاحف',
          articleId: 'cul-sec-2',
        },
        {
          image: '/omnia-luxury/emerald-cabochon-fuchsia-petal-ring.jpg',
          captionEn: 'Botanical Cabochon Art in Arab Design',
          captionAr: 'فن الزخارف النباتية بالأحجار المصقولة',
          articleId: 'cul-mid-1',
        },
      ],
    },
    skyscraperAd: {
      eyebrowEn: 'ADVERTISEMENT • OMNIA STORES HERITAGE',
      eyebrowAr: 'إعلان تجاري • إصدارات التراث من أمنية ستورز',
      badgeEn: 'UAE & GCC SPIRIT • HERITAGE & STANDARD',
      badgeAr: 'إصدارات الاتحاد والعيد • توصيل فوري',
      headlineEn: 'Celebrate Regional Heritage With Certified 925 Pearl & Tricolor Collections',
      headlineAr: 'احتفلي بهوية المنطقة عبر تصاميم اللؤلؤ الخليجي وألوان التراث بفضة 925',
      subEn: 'Available in both ceremonial bridal suites (Premium) & commemorative rings (Standard).',
      subAr: 'متوفرة في أطقم المناسبات الكبرى (بريميوم) وخواتم التراث الفردية (ستاندرد).',
      coupon: 'OMNIA-VIP15',
      image: '/omnia-luxury/coastal-pearl-lattice-tassel-collar.jpg',
      ctaEn: 'EXPLORE HERITAGE ↗',
      ctaAr: 'استكشفي التشكيلة ↗',
      ctaUrl: 'https://omniastores.com/collections/pearl-sets',
    },
    entries: [
      {
        number: '1',
        subjectEn: 'The Coastal Pearl Tassel Lattice Necklace',
        subjectAr: 'عقد الشبك باللؤلؤ الساحلي وشراشيب التراث',
        subtitleEn: 'Tribute to Arabian Gulf Pearl Artisans • Louvre & Art Dubai Mood',
        subtitleAr: 'تحية إلى صائغي اللؤلؤ في الخليج • أناقة المعارض الفنية',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/coastal-pearl-lattice-tassel-collar.jpg',
        paragraphsEn: [
          'Long before oil transformed the Trucial Coast, Gulf families built international commerce around luminous natural pearls woven into tasseled collars worn for weddings and Eid greetings. Today’s architectural lattice chokers honor those historic weaves using crisp rhodium-set silver grids.',
          'Drape coastal pearl lattices over silk kaftans or tailored linen abayas when attending gallery openings from Alserkal Avenue to Saadiyat Cultural District.',
        ],
        paragraphsAr: [
          'قبل عقود طويلة من النهضة الحديثة، ازدهرت تجارة اللؤلؤ الطبيعي في الخليج العربي عبر عقود شبكية متدلية الشراشيب تُرتدى في الأعراس والأعياد؛ وتعيد تصاميم اليوم صياغة تلك المنسوجات التراثية بخيوط الفضة المطلية بالروديوم.',
          'ينساب عقد اللؤلؤ الشبكي بروعة فوق القفاطين الحريرية والعباءات الكتانية الأنيقة عند حضور أمسيات المتاحف في أبوظبي ودبي.',
        ],
        stylingNoteEn: 'Shop Coastal Pearl Lattice Tassel Collar in Omnia Heritage Edit.',
        stylingNoteAr: 'متوفر في إصدار التراث: عقد الشبك الساحلي باللؤلؤ من أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/pearl-sets',
      },
      {
        number: '2',
        subjectEn: 'UAE Union & Regional Festive Stone Colours',
        subjectAr: 'ألوان الاتحاد والمناسبات الوطنية في صياغة الخواتم',
        subtitleEn: 'Emerald Green, Ruby Crimson & Obsidian Black • Seasonal Collectors Plate',
        subtitleAr: 'الزمرد والأحمر الياقوتي واللؤلؤي الأبيض • لوحة الخواتم الوطنية',
        handleBadge: '@thevoguenews • Heritage Edit',
        layoutVariant: 'lookbook-card',
        image: '/omnia-luxury/national-day-uae-tricolor-rings-plate.jpg',
        paragraphsEn: [
          'Every December across the Emirates, commemorative dressing shifts beyond literal scarves toward elevated gemstone symbolism: Muzo emerald green, pigeon-blood ruby crimson, crystal white baguette, and obsidian enamel bands balanced across both hands.',
          'Curated in accessible Standard editions for family gifting, tricolor cocktail plates transition seamlessly from National Day celebrations into winter evening dinners.',
        ],
        paragraphsAr: [
          'في كل موسم وطني بدولة الإمارات، يرتقي التعبير عن الفخر بالهوية من خلال رمزية الأحجار الكريمة: الزمرد الأخضر الزاهي والياقوت الأحمر القاني والأحجار البيضاء الصافية مع لمسات المينا السوداء.',
          'صُممت هذه اللوحة المتنوعة من الخواتم ضمن فئة الستاندرد لتكون هدية رمزية فاخرة تناسب احتفالات عيد الاتحاد وليالي الشتاء.',
        ],
        stylingNoteEn: 'Explore National Day UAE Tricolor Rings Plate (Standard Tier) at Omnia.',
        stylingNoteAr: 'اكتشفي مجموعة خواتم ألوان الاتحاد (فئة الستاندرد) عبر أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '3',
        subjectEn: 'Ramadan Majlis & Late-Night Suhoor Elegance',
        subjectAr: 'أناقة المجالس الرمضانية وليالي السحور العامرة',
        subtitleEn: 'Candlelit Hospitality Dressing • Luminous Light Catchers',
        subtitleAr: 'ضيافة القصور والمجالس • قطع تعكس دفء الفوانيس',
        layoutVariant: 'side-by-side',
        image: '/banners/ramadan-grace-light-elegance-banner.jpg',
        paragraphsEn: [
          'Across Ramadan evenings from Diriyah to Jumeirah, hospitality peaks long after sundown inside candlelit majlis gardens and embroidered tents. Jewelry during this month prefers fluid serenity over rigid armor: cascading solitaire tear-drops, moonlit white zircon ovals, and pearl drop earrings.',
          'Light silver finishes keep weight balanced against textured jacquard robes, while gift-ready packaging transforms family Iftar visits into lifelong tokens.',
        ],
        paragraphsAr: [
          'خلال ليالي رمضان بين الدرعية ودبي، تتألق المجالس وخيام السحور بإطلالات هادئة تفضل الانسيابية على الصخب؛ حيث تتسيد دموع السوليتير وأقراط اللؤلؤ المضيئة مشاهد الضيافة الدافئة.',
          'تتكامل خفة الفضة البيضاء مع خامات الجاكار والقفاطين الفاخرة، بينما تضفي العلب المخملية طابعاً استثنائياً على هدايا الزيارات العائلية.',
        ],
        stylingNoteEn: 'Discover Ramadan Grace Suites & Gift Bundles at omniastores.com.',
        stylingNoteAr: 'تسوقي أطقم ليالي رمضان وباقات الهدايا عبر موقع أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/full-sets',
      },
      {
        number: '4',
        subjectEn: 'Cabochon Botanical Craft & Middle Eastern Ornamentation',
        subjectAr: 'حرفية أحجار الكابوشون والنقوش الزهرية الشرقية',
        subtitleEn: 'Smooth Dome Gem Cutting • Museum-Inspired Design',
        subtitleAr: 'قطع القبة المصقولة • مستلهمة من فنون الزخرفة الشرقية',
        layoutVariant: 'side-by-side',
        image: '/omnia-luxury/emerald-cabochon-fuchsia-petal-ring.jpg',
        paragraphsEn: [
          'Long before modern facet geometry existed, royal ateliers polished rounded cabochons surrounded by enamel petals—celebrating unbroken colour glow over angular flashes. Contemporary fuchsia-and-emerald petal rings revive that sculptural tactile pleasure for modern cocktail wear.',
          'Set firmly inside high-polish gallery bezels, smooth dome silhouettes never snag woven shawls or delicate lace cuffs.',
        ],
        paragraphsAr: [
          'قبل انتشار القطع المسطح الحديث للألماس، اعتمدت المشاغل الشرقية صقل الأحجار بشكل القبة المصقولة (الكابوشون) المحاطة ببتلات ملونة تبرز صفاء اللون نفسه.',
          'وتعود هذه الحرفية اليوم في خواتم البتلات الوردية والزمردية التي تتميز بملمس ناعم آمن تماماً عند ارتدائه مع الشالات الحريرية والدانتيل.',
        ],
        stylingNoteEn: 'Shop Botanical Cabochon Rings in Omnia Standard Edit.',
        stylingNoteAr: 'متوفرة في تشكيلة الستاندرد: خواتم الكابوشون الزهرية لدى أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com/collections/rings',
      },
      {
        number: '5',
        subjectEn: 'New Year Orchestra Nights & Architectural Crystal Dressing',
        subjectAr: 'ليالي الأوبرا واستقبال العام الجديد ببريق الماس',
        subtitleEn: 'Dubai Opera & Gulf Festival Calendar • Dress for Celebration',
        subtitleAr: 'تقويم أوبرا دبي والمهرجانات الشتوية الكبرى',
        layoutVariant: 'side-by-side',
        image: '/banners/new-year-timeless-elegance-banner.jpg',
        paragraphsEn: [
          'Opening concerts, winter desert galas, and New Year countdowns demand timeless silver-and-diamond clarity that photographs equally well in 2027 and twenty years from now. Avoid hyper-faddish neon plastics in favour of crisp tennis lines, marquise crowns, and halo drop earrings.',
          'Omnia’s dual-tier assortment lets collectors invest in one lifelong Premium gala suite alongside versatile Standard rings built for every cultural calendar milestone.',
        ],
        paragraphsAr: [
          'تتطلب حفلات أوبرا دبي وأمسيات الشتاء الصحراوية واستقبال العام الجديد إطلالة فضية ماسية تتحدى الزمن وتبدو بنفس الفخامة بعد عشرين عاماً؛ عبر خطوط التنس النقية وتيجان الماركيز الخالدة.',
          'وتجمع تشكيلة أمنية ستورز بين اقتناء طقم بريميوم أساسي يدوم معك، وخواتم ستاندرد متجددة لمختلف المناسبات الثقافية.',
        ],
        stylingNoteEn: 'Preview All Seasonal Celebration Suites at omniastores.com.',
        stylingNoteAr: 'استعرضي جميع تشكيلات الاحتفالات والمناسبات في أمنية ستورز.',
        omniaProductUrl: 'https://omniastores.com',
      },
    ],
  },
};
