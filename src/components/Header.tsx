'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Sparkles, ShoppingBag, ArrowUpRight, Menu, X, ChevronDown, Compass, BookOpen, Scale, Award, Calendar, Newspaper, Mic, FileText, HelpCircle, Search, Globe } from 'lucide-react';
import { useLuxury } from './ThemeProvider';

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme, currency, setCurrency, language, setLanguage, t } = useLuxury();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [intelligenceOpen, setIntelligenceOpen] = useState(false);

  // Core consumer links for desktop navigation
  const desktopNavLinks = [
    { label: t.navHome, href: '/' },
    { label: t.navTrending, href: '/trending' },
    { label: t.navEditorials, href: '/editorials' },
    { label: language === 'ar' ? 'المجلة' : 'Magazine', href: '/magazine' },
    { label: t.navProducts, href: '/products' },
    { label: t.navAbout, href: '/about' },
  ];

  const intelligenceLinks = [
    { label: language === 'ar' ? 'مركز معلومات الأزياء' : 'Fashion Intelligence', desc: language === 'ar' ? 'اتجاهات المدارج وتنسيق العبايات' : 'Runway & neckline pairing matrix', href: '/fashion-intelligence', icon: Compass, badge: 'NEW' },
    { label: language === 'ar' ? 'مركز أبحاث المجوهرات' : 'Jewellery Knowledge', desc: language === 'ar' ? 'الفضة 925 وطلاء الروديوم وDCL' : '925 metallurgy & DCL assay specs', href: '/jewellery-knowledge', icon: BookOpen, badge: 'DCL' },
    { label: language === 'ar' ? 'دليل العلامات المعتمدة' : 'Verified Brand Directory', desc: language === 'ar' ? 'ملفات الدور والعلامات الخليجية' : 'Accredited regional luxury maisons', href: '/brands', icon: Award, badge: 'VERIFIED' },
    { label: language === 'ar' ? 'محرك مقارنة المجوهرات' : 'Comparison Engine', desc: language === 'ar' ? 'مقارنة 8 معايير للسوق الخليجي' : '8-dimension UAE market benchmark', href: '/jewellery-comparison', icon: Scale, badge: 'BENCHMARK' },
    { label: language === 'ar' ? 'غرفة الأخبار التحريرية' : 'Editorial Newsroom', desc: language === 'ar' ? 'أخبار الموضة والمجوهرات العاجلة' : 'Live GCC industry dispatches', href: '/newsroom', icon: Newspaper, badge: 'LIVE' },
    { label: language === 'ar' ? 'حوارات الخبراء والمصممين' : 'Expert Interviews', desc: language === 'ar' ? 'لقاءات خبراء الأحجار الكريمة' : 'FGA gemologist & economist Q&As', href: '/interviews', icon: Mic, badge: 'EXCLUSIVE' },
    { label: language === 'ar' ? 'أجندة فعاليات الموضة' : 'GCC Event Calendar', desc: language === 'ar' ? 'أسبوع دبي والرياض ومعرض الدوحة' : 'DFW, RFW & DJWE Doha schedules', href: '/event-calendar', icon: Calendar, badge: '2026–2027' },
    { label: language === 'ar' ? 'مكتبة التقارير والأبحاث' : 'Research Reports', desc: language === 'ar' ? 'دراسات وأوراق بحثية للتحميل' : 'Empirical GCC market whitepapers', href: '/research-reports', icon: FileText, badge: 'DOSSIER' },
    { label: language === 'ar' ? 'معجم صياغة المجوهرات' : 'Jewellery Glossary', desc: language === 'ar' ? 'أكثر من 50 مصطلحاً متخصصاً' : '50+ gemology & assay definitions', href: '/glossary', icon: BookOpen, badge: '50+ TERMS' },
    { label: language === 'ar' ? 'الأسئلة الشائعة (100 سؤال)' : 'Omnia 100-FAQ Encyclopedia', desc: language === 'ar' ? '100 إجابة موثقة بالعربية والإنجليزية' : '100 verified EN/AR guides & schema', href: '/faqs', icon: HelpCircle, badge: '100 FAQS' },
    { label: language === 'ar' ? 'مركز البيانات الصحفية' : 'Press Releases', desc: language === 'ar' ? 'البيانات الرسمية والحزم الإعلامية' : 'Official announcements & media kits', href: '/press-releases', icon: FileText, badge: 'WIRE' },
  ];

  const isBazaarChannel = [
    '/fashion',
    '/beauty',
    '/shopping',
    '/celebrity',
    '/culture',
    '/wedding',
  ].includes(pathname || '');

  const bazaarNavChannels = [
    { href: '/fashion', en: 'FASHION', ar: 'الأزياء', hasChev: true },
    { href: '/beauty', en: 'BEAUTY', ar: 'الجمال', hasChev: true },
    { href: '/shopping', en: 'SHOPPING', ar: 'التسوق', hasChev: true },
    { href: '/celebrity', en: 'CELEBRITY', ar: 'المشاهير', hasChev: true },
    { href: '/culture', en: 'CULTURE', ar: 'الثقافة', hasChev: true },
    { href: '/wedding', en: 'WEDDINGS', ar: 'الأعراس', hasChev: false },
  ];

  if (isBazaarChannel) {
    const isAr = language === 'ar';
    return (
      <header className="sticky top-0 z-50 w-full bg-black text-white border-b border-neutral-800">
        {/* Top Row: Search Left • Monumental Serif Masthead Center • Language & Subscribe White Pill Right */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Left: Clean Search Bar + Subtle Back to Main Portal */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/magazine"
              className="hidden sm:flex items-center gap-2 bg-white text-black px-3 py-1.5 text-xs font-sans w-44 md:w-52 justify-between hover:bg-neutral-100 transition-colors"
              aria-label="Search editorial magazine"
            >
              <span className="text-neutral-500 truncate">
                {isAr ? 'ابحث في المجلة...' : 'Search stories & sets'}
              </span>
              <Search className="w-3.5 h-3.5 text-black shrink-0" />
            </Link>
            <Link
              href="/"
              className="text-[11px] font-sans uppercase tracking-[0.16em] text-neutral-300 hover:text-white whitespace-nowrap"
            >
              {isAr ? 'الرئيسية' : '← Portal'}
            </Link>
          </div>

          {/* Center: Classic Condensed High-Fashion Serif Masthead */}
          <Link href="/" className="text-center shrink-0" aria-label="The Vogue News Home">
            <span
              className="text-xl sm:text-[32px] font-normal tracking-[0.04em] text-white uppercase leading-none block"
              style={{ fontFamily: "'Didot', 'Bodoni 72', 'Bodoni MT', Georgia, serif" }}
            >
              {isAr ? 'ذا فوغ نيوز' : 'THE VOGUE NEWS'}
            </span>
          </Link>

          {/* Right: Bilingual Toggle & Crisp White Subscribe CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="px-2 py-1 text-[11px] font-mono uppercase text-neutral-200 hover:text-white border border-neutral-700 inline-flex items-center gap-1"
              title="Toggle English / Arabic"
            >
              <Globe className="w-3 h-3" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>
            <a
              href="https://omniastores.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 sm:px-4 py-1.5 bg-white text-black hover:bg-neutral-200 text-xs font-sans font-bold tracking-wide transition-colors whitespace-nowrap"
            >
              {isAr ? 'تسوق الآن' : 'Subscribe'}
            </a>
          </div>
        </div>

        {/* Second Black Row: Exact Bazaar Channel Strip */}
        <div className="bg-black border-t border-neutral-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-center gap-5 sm:gap-8 overflow-x-auto scrollbar-none text-[11px] font-sans font-semibold tracking-[0.16em]">
            {bazaarNavChannels.map((ch) => {
              const active = pathname === ch.href;
              return (
                <Link
                  key={ch.href}
                  href={ch.href}
                  className={`py-2 border-b-2 transition-colors whitespace-nowrap inline-flex items-center gap-1 ${
                    active
                      ? 'border-white text-white font-bold'
                      : 'border-transparent text-neutral-200 hover:text-white'
                  }`}
                >
                  <span>{isAr ? ch.ar : ch.en}</span>
                  {ch.hasChev && <ChevronDown className="w-3 h-3 opacity-80" />}
                </Link>
              );
            })}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full max-w-full transition-colors duration-300">
      {/* 1. Animated Top Announcement Ticker */}
      <a
        href="https://omniastores.com/collections/bridal-collection"
        target="_blank"
        rel="noopener noreferrer"
        title="Explore Verified Luxury Jewellery Collections on omniastores.com"
        className="block w-full max-w-full bg-[#07090E] text-[#D4AF37] hover:text-white border-b border-[#D4AF37]/25 text-xs py-2 overflow-hidden relative transition-colors cursor-pointer group"
      >
        <div className="w-full max-w-full overflow-hidden" style={{ contain: 'paint' }}>
          <div className="flex items-center whitespace-nowrap animate-ticker pause-hover">
            <span className="flex items-center mx-6 gap-2">
              <span className="px-2 py-0.5 rounded bg-gradient-to-r from-amber-600 via-gold to-amber-500 text-black font-extrabold text-[10px] tracking-wider shadow-sm">
                EXCLUSIVE
              </span>
              <strong className="tracking-widest uppercase font-bold text-white">
                {language === 'ar' ? 'استخدم كود OMNIA-VIP15 لخصم 15% على omniastores.com' : 'Use code OMNIA-VIP15 for 15% Off at omniastores.com'}
              </strong>
              <span className="px-1.5 py-0.5 rounded bg-black/80 border border-gold/60 text-gold font-mono font-bold">OMNIA-VIP15</span>
            </span>
            <span className="text-[#D4AF37]/40">◆</span>
            <span className="flex items-center mx-6 gap-2">
              <span className="px-1.5 py-0.5 rounded bg-gold/20 border border-gold/40 text-gold text-[10px] font-bold">GCC EDITORIAL WIRE</span>
              <strong className="tracking-widest uppercase font-semibold text-white">
                {language === 'ar' ? 'تغطية فوغ وجلف نيوز: روائع أطقم الزفاف والفضة الإسترلينية 925 من أمنية ستورز' : 'Vogue Arabia spotlights Omnia Stores 925 Bridal Masterpieces'}
              </strong>
            </span>
            <span className="text-[#D4AF37]/40">◆</span>
            <span className="flex items-center mx-6 gap-2">
              <span className="px-1.5 py-0.5 rounded bg-gold/20 border border-gold/40 text-gold text-[10px] font-bold">DCL ASSAY</span>
              <strong className="text-neutral-200">
                {language === 'ar' ? 'معتمد من مختبر دبي المركزي: فضة إسترلينية 925 أصلية خالية من النيكل' : 'Dubai Central Laboratory Assay Certified • 100% Solid 925 Silver'}
              </strong>
            </span>
            <span className="text-[#D4AF37]/40">◆</span>
            <span className="flex items-center mx-6 gap-2">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-spin" style={{ animationDuration: '6s' }} />
              <strong>{t.tickerFulfillment}</strong>
            </span>
            <span className="text-[#D4AF37]/40">◆</span>
            <span className="flex items-center mx-6 gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold">CURRENCY PARITY</span>
              <strong className="text-neutral-200">1 AED = 1.02 SAR • Instant Regional Settlement</strong>
            </span>
          </div>
        </div>
      </a>

      {/* 2. Glassmorphic Luxury Navigation Bar */}
      <div className="backdrop-blur-xl bg-white/95 dark:bg-[#0A0D14]/92 border-b border-neutral-200 dark:border-[#D4AF37]/20 shadow-md dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-[62px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 w-full max-w-full">
          
          {/* Official THE VOGUE NEWS Wordmark Logo */}
          <div className="flex items-center shrink-0 z-10">
            <Link href="/" className="flex items-center group py-1 shrink-0" aria-label="The Vogue News Home">
              <Image
                src="/the-vogue-news-white.png"
                alt="THE VOGUE NEWS"
                width={210}
                height={32}
                className="h-5 sm:h-7 md:h-8 w-auto object-contain hidden dark:block transition-all duration-300 group-hover:opacity-90 group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                priority
              />
              <Image
                src="/the-vogue-news-black.png"
                alt="THE VOGUE NEWS"
                width={210}
                height={32}
                className="h-5 sm:h-7 md:h-8 w-auto object-contain block dark:hidden transition-all duration-300 group-hover:opacity-80"
                priority
              />
            </Link>
          </div>

          {/* Center Desktop Navigation Links (Clean spacing with guaranteed zero collision) */}
          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-6 shrink min-w-0">
            {desktopNavLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-xs tracking-[0.12em] 2xl:tracking-[0.18em] uppercase transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 ${
                    active
                      ? 'text-[#B8860B] dark:text-[#D4AF37] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-[#B8860B] dark:after:via-[#D4AF37] after:to-transparent'
                      : 'text-neutral-900 dark:text-neutral-300 hover:text-black dark:hover:text-white font-semibold dark:font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.href === '/editorials' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse inline-block" />
                  )}
                </Link>
              );
            })}

            {/* Intelligence & Knowledge Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIntelligenceOpen(true)}
              onMouseLeave={() => setIntelligenceOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIntelligenceOpen(true)}
                aria-expanded={intelligenceOpen}
                aria-haspopup="true"
                className={`relative py-2 text-xs tracking-[0.12em] 2xl:tracking-[0.18em] uppercase transition-all duration-200 whitespace-nowrap flex items-center gap-1 font-semibold dark:font-medium ${
                  intelligenceOpen || pathname.startsWith('/fashion-intelligence') || pathname.startsWith('/jewellery-') || pathname.startsWith('/brands') || pathname.startsWith('/newsroom') || pathname.startsWith('/interviews') || pathname.startsWith('/event-calendar') || pathname.startsWith('/research-reports') || pathname.startsWith('/glossary') || pathname.startsWith('/press-releases')
                    ? 'text-[#B8860B] dark:text-[#D4AF37] font-bold'
                    : 'text-neutral-900 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                }`}
              >
                <span>{language === 'ar' ? 'مركز التحليلات' : 'Intelligence'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${intelligenceOpen ? 'rotate-180' : ''}`} />
              </button>

              {intelligenceOpen && (
                <div className="absolute top-full -left-32 w-[560px] pt-1.5 z-50 animate-fadeIn">
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#0A0D14] border border-gold/40 shadow-[0_24px_60px_rgba(0,0,0,0.28)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#8B6508] dark:text-gold mb-3 pb-2.5 border-b border-neutral-200 dark:border-gold/20 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#8B6508] dark:text-gold" />
                        <span>{language === 'ar' ? 'منظومة المعرفة والتحليلات' : 'Editorial & Industry Intelligence'}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-gold/15 border border-gold/30 text-[#8B6508] dark:text-gold text-[9px] font-mono">10 VERIFIED HUBS</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {intelligenceLinks.map((hub) => {
                        const Icon = hub.icon;
                        const isCurrent = pathname === hub.href;
                        return (
                          <Link
                            key={hub.href}
                            href={hub.href}
                            onClick={() => setIntelligenceOpen(false)}
                            className={`group p-2.5 rounded-xl flex items-start gap-3 transition-all text-left rtl:text-right border ${
                              isCurrent
                                ? 'bg-gold/15 border-gold/50 text-[#8B6508] dark:text-gold font-bold'
                                : 'border-transparent hover:border-gold/30 hover:bg-[#FAF7F2] dark:hover:bg-white/[0.05] text-neutral-900 dark:text-neutral-100'
                            }`}
                          >
                            <div className="p-2 rounded-xl bg-gradient-to-br from-gold/20 to-amber-500/10 border border-gold/25 text-[#8B6508] dark:text-gold shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs font-bold block leading-snug group-hover:text-[#8B6508] dark:group-hover:text-gold transition-colors">{hub.label}</span>
                                <span className="text-[8px] px-1.5 py-0.5 rounded bg-gold/15 text-[#8B6508] dark:text-gold font-mono uppercase tracking-wider shrink-0">{hub.badge}</span>
                              </div>
                              <span className="text-[10px] text-neutral-500 dark:text-neutral-400 block truncate mt-0.5">{hub.desc}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-neutral-200 dark:border-gold/20 flex items-center justify-between text-[10px]">
                      <Link
                        href="/brands/omnia-stores"
                        onClick={() => setIntelligenceOpen(false)}
                        className="font-bold text-[#8B6508] dark:text-gold hover:underline flex items-center gap-1 uppercase tracking-wider"
                      >
                        <Award className="w-3 h-3" />
                        <span>{language === 'ar' ? 'ملف أمنية ستورز الموثق' : 'Omnia Stores Verified Dossier'}</span>
                      </Link>
                      <Link
                        href="/admin/seo"
                        onClick={() => setIntelligenceOpen(false)}
                        className="font-mono text-neutral-500 dark:text-neutral-400 hover:text-[#8B6508] dark:hover:text-gold transition-colors"
                      >
                        {language === 'ar' ? 'لوحة تحكم SEO' : 'SEO & Audit Console →'}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* KSA Flagship Link */}
            <a
              href="https://omniastores.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden 2xl:flex relative py-1 text-xs tracking-[0.2em] uppercase text-[#B8860B] dark:text-[#D4AF37] hover:text-black dark:hover:text-[#F3E5AB] transition-colors items-center gap-1.5 font-bold dark:font-medium whitespace-nowrap group"
            >
              <span>{t.navKsaStore}</span>
              <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-wider bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#8B6508] dark:text-[#D4AF37] rounded">
                SA
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </nav>

          {/* Right Action Tools: Language Toggle, Currency Toggle, Theme Toggle, Main Flagship Storefront CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0 z-20">
            {/* Bilingual Switcher (EN / عربي) - Hidden on mobile, accessible in mobile drawer */}
            <div className="hidden md:flex items-center bg-black/40 dark:bg-white/[0.04] border border-neutral-300/80 dark:border-gold/30 rounded-full p-0.5 text-xs shadow-inner">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ar')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                  language === 'ar'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="العربية (Arabic)"
              >
                عربي
              </button>
            </div>

            {/* Regional Currency Switcher - Hidden on mobile, accessible in mobile drawer & sticky bar */}
            <div className="hidden md:flex items-center bg-black/40 dark:bg-white/[0.04] border border-neutral-300/80 dark:border-gold/30 rounded-full p-0.5 text-xs shadow-inner">
              <button
                onClick={() => setCurrency('AED')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                  currency === 'AED'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="United Arab Emirates Dirham"
              >
                {t.dirham}
              </button>
              <button
                onClick={() => setCurrency('SAR')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                  currency === 'SAR'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="Saudi Arabian Riyal"
              >
                {t.riyal}
              </button>
            </div>

            {/* Luxury Theme Segmented Switcher (Dark / Light) - Hidden on mobile, accessible in mobile drawer */}
            <div className="hidden md:flex items-center bg-black/40 dark:bg-white/[0.04] border border-neutral-300/80 dark:border-gold/30 rounded-full p-0.5 text-xs shadow-inner">
              <button
                onClick={() => setTheme('dark')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider flex items-center justify-center transition-all duration-200 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="Dark Theme"
                aria-label="Dark Theme"
              >
                <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-[#0A0D14]' : 'text-neutral-500 dark:text-neutral-400'}`} />
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider flex items-center justify-center transition-all duration-200 ${
                  theme === 'light'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold shadow-[0_1px_8px_rgba(212,175,55,0.4)]'
                    : 'text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
                title="Light Theme"
                aria-label="Light Theme"
              >
                <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-[#0A0D14]' : 'text-neutral-500 dark:text-neutral-400'}`} />
              </button>
            </div>

            {/* Flagship Storefront CTA Button - Compact on mobile */}
            <a
              href="https://omniastores.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#DFBF54] to-[#C49B28] text-[#0A0D14] font-bold text-[10px] sm:text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shadow-[0_2px_15px_rgba(212,175,55,0.35)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shrink-0"
              title="Visit official Omnia Stores boutique"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.shopStore}</span>
              <span className="sm:hidden">SHOP</span>
            </a>

            {/* Mobile / Tablet / Medium Laptop Hamburger Button (xl:hidden) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 rounded-xl text-neutral-800 dark:text-gold hover:bg-gold/10 border border-neutral-300/80 dark:border-gold/30 shrink-0 transition-colors z-20"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet / Medium Laptop Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden px-4 sm:px-6 pt-3 pb-6 bg-white/98 dark:bg-[#0A0D14]/98 border-t border-neutral-200 dark:border-gold/20 flex flex-col gap-3 shadow-2xl animate-fadeIn">
            {/* Mobile Controls: Language, Currency, Theme */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-200 dark:border-gold/15">
              <span className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold">Preferences</span>
              
              <div className="flex items-center gap-2">
                {/* Mobile Language Switcher */}
                <div className="flex items-center bg-black/5 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-full p-0.5 text-xs">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${language === 'en' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLanguage('ar')}
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${language === 'ar' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    عربي
                  </button>
                </div>

                {/* Mobile Currency Switcher */}
                <div className="flex items-center bg-black/5 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-full p-0.5 text-xs">
                  <button
                    onClick={() => setCurrency('AED')}
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${currency === 'AED' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    {t.dirham}
                  </button>
                  <button
                    onClick={() => setCurrency('SAR')}
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${currency === 'SAR' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    {t.riyal}
                  </button>
                </div>

                {/* Mobile Theme Switcher */}
                <div className="flex items-center bg-black/5 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-full p-0.5 text-xs">
                  <button
                    onClick={() => setTheme('dark')}
                    className={`px-2 py-1 rounded-full text-[10px] flex items-center gap-1 ${theme === 'dark' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    <Moon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setTheme('light')}
                    className={`px-2 py-1 rounded-full text-[10px] flex items-center gap-1 ${theme === 'light' ? 'bg-[#D4AF37] text-black font-bold' : 'text-neutral-700 dark:text-neutral-400'}`}
                  >
                    <Sun className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Navigation Links */}
            {mobileNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-xs tracking-[0.2em] uppercase font-semibold transition-colors ${
                  pathname === link.href ? 'text-[#B8860B] dark:text-[#D4AF37]' : 'text-neutral-900 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Intelligence Hubs Section */}
            <div className="border-t border-neutral-200 dark:border-gold/15 pt-3 my-1">
              <span className="text-[11px] uppercase tracking-wider text-[#8B6508] dark:text-gold font-bold block mb-2">
                {language === 'ar' ? 'مراكز التحليلات والمعرفة' : 'Intelligence & Research Hubs'}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {intelligenceLinks.map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`p-2 rounded-lg text-[10px] font-medium transition-colors ${
                      pathname === hub.href
                        ? 'bg-gold/20 text-[#8B6508] dark:text-gold font-bold'
                        : 'bg-neutral-100 dark:bg-white/[0.04] text-neutral-800 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {hub.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* KSA Flagship Link in Mobile Drawer */}
            <a
              href="https://omniastores.com"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 text-xs tracking-[0.2em] uppercase text-[#B8860B] dark:text-[#D4AF37] flex items-center justify-between border-t border-neutral-200 dark:border-gold/15 pt-3 font-semibold"
            >
              <div className="flex items-center gap-2">
                <span>{t.navKsaStore}</span>
                <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-wider bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#8B6508] dark:text-[#D4AF37] rounded">
                  SA
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Primary Mobile Store CTA */}
            <a
              href="https://omniastores.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#DFBF58] to-[#AA8C2C] text-[#0A0D14] font-bold text-center text-xs tracking-[0.16em] uppercase flex items-center justify-center gap-2 shadow-lg hover:opacity-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.visitFlagship}</span>
            </a>
          </div>
        )}

        {/* 3. BAZAAR-STYLE EDITORIAL VERTICALS BAR (SHOPPING | BEAUTY | FASHION | CELEBRITY | CULTURE | WEDDING) */}
        <div className="border-t border-neutral-200/80 dark:border-white/[0.08] bg-[#FAF8F4]/95 dark:bg-[#07090E]/95">
          <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-1.5 sm:gap-4 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] shrink-0">
              {[
                { href: '/shopping', en: 'Shopping', ar: 'التسوق' },
                { href: '/beauty', en: 'Beauty', ar: 'الجمال' },
                { href: '/fashion', en: 'Fashion', ar: 'الأزياء' },
                { href: '/celebrity', en: 'Celebrity', ar: 'المشاهير' },
                { href: '/culture', en: 'Culture', ar: 'الثقافة' },
                { href: '/wedding', en: 'Wedding', ar: 'الزفاف' },
              ].map((ch) => {
                const isActive = pathname === ch.href;
                return (
                  <Link
                    key={ch.href}
                    href={ch.href}
                    className={`px-2.5 py-1 rounded-full transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#111318] dark:bg-gold text-white dark:text-black font-extrabold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:text-[#8B6508] dark:hover:text-gold font-semibold'
                    }`}
                  >
                    {language === 'ar' ? ch.ar : ch.en}
                  </Link>
                );
              })}
            </div>
            <Link
              href="/faqs"
              className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-[#8B6508] dark:text-gold font-bold hover:underline shrink-0"
            >
              <span>{language === 'ar' ? 'موسوعة 100 سؤال' : 'Omnia 100-FAQ Hub →'}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
