'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Crown,
  Sparkles,
  ShoppingBag,
  ArrowUpRight,
  Copy,
  Check,
  ShieldCheck,
  Truck,
  Tag,
  BookOpen,
  Star,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { useLuxury } from './ThemeProvider';
import {
  BAZAAR_CHANNELS,
  BAZAAR_CHANNEL_NAV,
  BazaarChannelId,
  BazaarTierProduct,
} from '../data/bazaar-channels-data';
import { MAGAZINE_SHOPPING_EDIT } from '../data/magazine-editions-data';

interface BazaarChannelLayoutProps {
  channelId: BazaarChannelId;
}

function ProductTierCard({
  item,
  isAr,
  formatAmt,
}: {
  item: BazaarTierProduct;
  isAr: boolean;
  formatAmt: (aed: number) => string;
}) {
  const isPremium = item.tier === 'premium';

  return (
    <div
      className={`group rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 ${
        isPremium
          ? 'bg-gradient-to-b from-[#141824] to-[#0B0E16] border-2 border-[#D4AF37]/60 text-white shadow-[0_18px_40px_rgba(212,175,55,0.14)] hover:border-[#D4AF37]'
          : 'bg-white dark:bg-[#111622] border border-neutral-200 dark:border-white/15 text-neutral-950 dark:text-white shadow-sm hover:border-[#B8860B] hover:shadow-lg'
      }`}
    >
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-[4/3] w-full overflow-hidden bg-black block"
      >
        <Image
          src={item.image}
          alt={isAr ? item.titleAr : item.titleEn}
          fill
          unoptimized
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wider flex items-center gap-1 shadow ${
              isPremium
                ? 'bg-gradient-to-r from-[#D4AF37] via-amber-300 to-[#D4AF37] text-black'
                : 'bg-[#111318]/90 text-white border border-white/20'
            }`}
          >
            {isPremium ? <Crown className="w-3 h-3" /> : <Star className="w-3 h-3 text-[#D4AF37]" />}
            <span>{isAr ? item.badgeAr : item.badgeEn}</span>
          </span>
        </div>
      </a>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <h3
            className={`text-sm sm:text-base font-serif font-bold leading-snug ${
              isPremium
                ? 'text-white group-hover:text-[#F3E5AB]'
                : 'text-neutral-950 dark:text-white group-hover:text-[#8B6508] dark:group-hover:text-gold'
            } transition-colors`}
          >
            {isAr ? item.titleAr : item.titleEn}
          </h3>
          <p
            className={`text-xs font-mono leading-relaxed ${
              isPremium ? 'text-neutral-300' : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            {isAr ? item.specAr : item.specEn}
          </p>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono ${
              isPremium
                ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#F3E5AB]'
                : 'bg-[#FAF6EE] dark:bg-black/40 border border-[#EAE3D5] dark:border-gold/20 text-[#8B6508] dark:text-gold'
            }`}
          >
            <ShieldCheck className="w-3 h-3 shrink-0" />
            <span>{isAr ? item.highlightNoteAr : item.highlightNoteEn}</span>
          </div>
        </div>

        <div
          className={`pt-3 border-t flex items-center justify-between gap-2 ${
            isPremium ? 'border-white/15' : 'border-neutral-200 dark:border-white/10'
          }`}
        >
          <div className="flex items-baseline gap-2">
            <span
              className={`font-mono font-extrabold text-sm sm:text-base ${
                isPremium ? 'text-[#D4AF37]' : 'text-[#8B6508] dark:text-gold'
              }`}
            >
              {formatAmt(item.priceAed)}
            </span>
            {item.compareAtAed && (
              <span className="text-[11px] font-mono line-through text-neutral-400">
                {formatAmt(item.compareAtAed)}
              </span>
            )}
          </div>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3.5 py-2 rounded-xl text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all ${
              isPremium
                ? 'bg-gradient-to-r from-[#D4AF37] to-amber-400 text-black hover:brightness-110 shadow'
                : 'bg-[#111318] dark:bg-gold text-white dark:text-black hover:opacity-90'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>
              {isPremium
                ? isAr
                  ? 'اقتناء بريميوم'
                  : 'Shop Premium'
                : isAr
                ? 'تسوق قياسي'
                : 'Shop Standard'}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function BazaarChannelLayout({ channelId }: BazaarChannelLayoutProps) {
  const { language, currency } = useLuxury();
  const isAr = language === 'ar';
  const channel = BAZAAR_CHANNELS[channelId];

  const [tierView, setTierView] = useState<'both' | 'premium' | 'standard'>('both');
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const mult = currency === 'SAR' ? 1.02 : 1;
  const currLabel = currency === 'SAR' ? (isAr ? 'ر.س' : 'SAR') : isAr ? 'د.إ' : 'AED';
  const formatAmt = (aed: number) => `${Math.round(aed * mult).toLocaleString()} ${currLabel}`;

  const recentDrops = useMemo(() => MAGAZINE_SHOPPING_EDIT.slice(-12), []);

  const collectionSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isAr ? channel.mastheadAr : `${channel.mastheadEn} — Omnia Stores`,
      description: isAr ? channel.heroDekAr : channel.heroDekEn,
      url: `https://thevoguenews.com${channel.href}`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [...channel.premiumProducts, ...channel.standardProducts].map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: isAr ? p.titleAr : p.titleEn,
          url: p.url,
        })),
      },
    }),
    [channel, isAr]
  );

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2400);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#FAF8F4] dark:bg-[#07090E] text-[#111318] dark:text-white transition-colors ${
        isAr ? 'font-arabic text-right' : 'text-left'
      }`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* 1. BAZAAR-STYLE VERTICAL CHANNEL NAVIGATION BAR */}
      <div className="border-b border-[#E5DEC9] dark:border-gold/25 bg-white dark:bg-[#0B0E16]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {BAZAAR_CHANNEL_NAV.map((nav) => {
              const active = nav.id === channelId;
              return (
                <Link
                  key={nav.id}
                  href={nav.href}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#111318] dark:bg-gold text-white dark:text-black font-extrabold shadow-sm'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-[#FAF6EE] dark:hover:bg-white/10'
                  }`}
                >
                  <span>{isAr ? nav.labelAr : nav.labelEn}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded ${
                      active
                        ? 'bg-gold/25 text-gold dark:bg-black/20 dark:text-black'
                        : 'bg-neutral-100 dark:bg-white/10 text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    {nav.tagEn}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3 text-[11px] font-mono shrink-0">
            <Link href="/products" className="text-[#8B6508] dark:text-gold font-bold hover:underline">
              {isAr ? 'المتجر الكامل (68+)' : 'Full Lookbook (68+)'}
            </Link>
            <span className="text-neutral-300 dark:text-white/20">|</span>
            <Link href="/faqs" className="text-neutral-600 dark:text-neutral-300 hover:text-gold">
              {isAr ? 'موسوعة 100 سؤال' : '100-FAQ Hub'}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. CLASSIC HARPER'S BAZAAR CENTERED MASTHEAD + WIDESCREEN HERO */}
      <section className="border-b border-[#E5DEC9] dark:border-gold/20 bg-white dark:bg-[#0A0D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
          <div className="text-center max-w-4xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/40 bg-[#FAF6EE] dark:bg-gold/10 text-[#8B6508] dark:text-gold text-[10px] font-mono font-bold uppercase tracking-[0.22em]">
              <Sparkles className="w-3 h-3" />
              <span>{isAr ? channel.heroKickerAr : channel.heroKickerEn}</span>
            </span>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight uppercase text-[#111318] dark:text-white">
              {isAr ? channel.mastheadAr : channel.mastheadEn}
            </h1>

            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#8B6508] dark:text-gold">
              {isAr ? channel.subtitleAr : channel.subtitleEn}
            </p>
          </div>

          {/* Widescreen Editorial Hero Feature Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-[#E5DEC9] dark:border-gold/30 bg-[#FAF8F4] dark:bg-[#10141F] overflow-hidden shadow-xl">
            <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-black overflow-hidden">
              <Image
                src={channel.heroImage}
                alt={isAr ? channel.heroHeadlineAr : channel.heroHeadlineEn}
                fill
                unoptimized
                priority
                className="object-cover object-center"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/85 border border-gold/50 text-gold text-[10px] font-mono font-bold uppercase tracking-widest">
                OMNIA STORES FLAGSHIP EDIT
              </span>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-tight text-[#111318] dark:text-white">
                {isAr ? channel.heroHeadlineAr : channel.heroHeadlineEn}
              </h2>
              <p className="text-sm font-serif text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {isAr ? channel.heroDekAr : channel.heroDekEn}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
                <div className="p-2.5 rounded-xl bg-white dark:bg-black/50 border border-[#E5DEC9] dark:border-white/10">
                  <span className="text-[#8B6508] dark:text-gold font-bold block">★ PREMIUM LIST</span>
                  <span className="text-neutral-600 dark:text-neutral-400">4-Pc Parures & Bridal</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-black/50 border border-[#E5DEC9] dark:border-white/10">
                  <span className="text-[#8B6508] dark:text-gold font-bold block">✦ STANDARD LIST</span>
                  <span className="text-neutral-600 dark:text-neutral-400">925 Rings & Classics</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={channel.heroCtaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-black font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:brightness-110 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? 'تسوقي مباشرة على omniastores.com' : 'Shop Directly on omniastores.com'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyCoupon(channel.featuredAd.couponCode)}
                  className="px-4 py-3 rounded-xl border border-gold/50 bg-white dark:bg-black/60 text-[#8B6508] dark:text-gold text-xs font-mono font-bold inline-flex items-center gap-1.5 hover:bg-gold/10 transition-all"
                >
                  {copiedCoupon ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copiedCoupon
                      ? isAr
                        ? 'تم النسخ!'
                        : 'Copied: OMNIA-VIP15'
                      : `VIP 15%: ${channel.featuredAd.couponCode}`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTINUOUS RECENT PRODUCT DROPS ADVERTISEMENT TICKER */}
      <section className="border-b border-[#E5DEC9] dark:border-gold/20 bg-[#111318] text-white py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest">
            <Tag className="w-3.5 h-3.5" />
            <span>{isAr ? channel.recentProductsBannerTitleAr : channel.recentProductsBannerTitleEn}</span>
          </div>
          <a
            href="https://omniastores.com/collections/luxury-sets"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-200 hover:text-gold underline flex items-center gap-1"
          >
            <span>omniastores.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="w-full overflow-hidden">
          <div className="flex items-stretch gap-4 w-max animate-ticker pause-hover px-4">
            {[...recentDrops, ...recentDrops].map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-48 sm:w-56 shrink-0 rounded-2xl border border-gold/30 bg-[#181C28] hover:border-gold overflow-hidden transition-all group"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-black">
                  <Image
                    src={item.image}
                    alt={isAr ? item.nameAr : item.nameEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-gold text-black text-[9px] font-mono font-extrabold uppercase">
                    NEW ADROP
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-xs font-serif font-bold text-white line-clamp-1 group-hover:text-gold">
                    {isAr ? item.nameAr : item.nameEn}
                  </p>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-gold font-bold">{formatAmt(item.priceAed)}</span>
                    <span className="text-neutral-400">omniastores.com ↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {/* 4. SPONSORED BOUTIQUE ADVERTISEMENT SPREAD */}
        <section className="rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-[#131723] via-[#0B0E16] to-[#17120A] text-white p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-[10px] font-mono font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3" />
                <span>{isAr ? channel.featuredAd.eyebrowAr : channel.featuredAd.eyebrowEn}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-snug text-white">
                {isAr ? channel.featuredAd.headlineAr : channel.featuredAd.headlineEn}
              </h2>
              <p className="text-xs sm:text-sm font-serif text-neutral-300 leading-relaxed">
                {isAr ? channel.featuredAd.bodyAr : channel.featuredAd.bodyEn}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-amber-200">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-gold" />
                  <span>{isAr ? 'توصيل 24 ساعة بالإمارات' : '24h UAE Courier'}</span>
                </span>
                <span>•</span>
                <span>{isAr ? 'تقسيط تابي 4 دفعات بدون فوائد' : 'Tabby 4x 0% Interest'}</span>
                <span>•</span>
                <span>{isAr ? 'ضمان 6 أشهر' : '6-Month Warranty'}</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={channel.featuredAd.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-300 to-[#D4AF37] text-black font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:brightness-110 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? channel.featuredAd.ctaLabelAr : channel.featuredAd.ctaLabelEn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="px-3.5 py-2.5 rounded-xl bg-black/70 border border-gold/40 text-gold font-mono text-xs font-bold">
                  CODE: {channel.featuredAd.couponCode}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <a
                href={channel.featuredAd.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/40 group"
              >
                <Image
                  src={channel.featuredAd.image}
                  alt={channel.featuredAd.headlineEn}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </a>
              <a
                href="https://omniastores.com/collections/luxury-sets"
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/40 group"
              >
                <Image
                  src={channel.featuredAd.secondaryImage}
                  alt="Omnia Stores Featured Campaign"
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </a>
            </div>
          </div>
        </section>

        {/* 5. SEPARATE & HIGHLIGHTED TIERED PRODUCT LISTS (PREMIUM vs STANDARD) */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DEC9] dark:border-gold/25 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8B6508] dark:text-gold font-bold">
                <Layers className="w-4 h-4" />
                <span>
                  {isAr
                    ? 'تصنيف مرتب لمنتجات أمنية ستورز (فئتان مستقلتان)'
                    : 'OMNIA STORES SEPARATE ARRANGED CATALOG • PREMIUM VS. STANDARD'}
                </span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {isAr
                  ? 'اختاري استعراض الفئة الملكية أو القياسية أو كلتيهما معاً مرتبتين حسب الأولوية.'
                  : 'Browse clearly separated Premium Haute Couture Suites and Standard Everyday 925 Essentials side by side.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'both', en: 'All Tiers (Separated)', ar: 'عرض الفئتين منفصلتين' },
                  { id: 'premium', en: '★ Premium Only', ar: '★ الفئة الملكية فقط' },
                  { id: 'standard', en: '✦ Standard Only', ar: '✦ الفئة القياسية فقط' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTierView(tab.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                    tierView === tab.id
                      ? 'bg-[#111318] dark:bg-gold text-white dark:text-black shadow'
                      : 'bg-white dark:bg-[#111622] text-neutral-700 dark:text-neutral-300 border border-[#E5DEC9] dark:border-white/15 hover:border-gold'
                  }`}
                >
                  {isAr ? tab.ar : tab.en}
                </button>
              ))}
            </div>
          </div>

          {/* TIER 1: PREMIUM SECTION */}
          {(tierView === 'both' || tierView === 'premium') && (
            <div className="rounded-3xl border-2 border-[#D4AF37]/60 bg-gradient-to-b from-[#161925] to-[#0B0E16] p-5 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37] text-black text-[10px] font-mono font-extrabold uppercase tracking-widest">
                    <Crown className="w-3.5 h-3.5" />
                    <span>{isAr ? 'الفئة 1 • بريميوم الفاخرة' : 'TIER 01 • PREMIUM HAUTE COUTURE LIST'}</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    {isAr ? channel.premiumSectionTitleAr : channel.premiumSectionTitleEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-300 font-serif max-w-3xl">
                    {isAr ? channel.premiumSectionSubAr : channel.premiumSectionSubEn}
                  </p>
                </div>

                <a
                  href="https://omniastores.com/collections/luxury-sets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono font-bold text-[#D4AF37] hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>{isAr ? 'كل أطقم البريميوم ↗' : 'All Premium Parures ↗'}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {channel.premiumProducts.map((item) => (
                  <ProductTierCard key={item.id} item={item} isAr={isAr} formatAmt={formatAmt} />
                ))}
              </div>
            </div>
          )}

          {/* TIER 2: STANDARD SECTION */}
          {(tierView === 'both' || tierView === 'standard') && (
            <div className="rounded-3xl border border-[#E5DEC9] dark:border-gold/30 bg-white dark:bg-[#0D111A] p-5 sm:p-8 space-y-6 shadow-lg">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200 dark:border-white/10 pb-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111318] dark:bg-white/15 text-white text-[10px] font-mono font-extrabold uppercase tracking-widest">
                    <Star className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{isAr ? 'الفئة 2 • القياسية اليومية' : 'TIER 02 • STANDARD SIGNATURE LIST'}</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111318] dark:text-white">
                    {isAr ? channel.standardSectionTitleAr : channel.standardSectionTitleEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-serif max-w-3xl">
                    {isAr ? channel.standardSectionSubAr : channel.standardSectionSubEn}
                  </p>
                </div>

                <a
                  href="https://omniastores.com/collections/items-below-500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono font-bold text-[#8B6508] dark:text-gold hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>{isAr ? 'كل المنتجات تحت 500 د.إ ↗' : 'Explore Below 500 AED ↗'}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {channel.standardProducts.map((item) => (
                  <ProductTierCard key={item.id} item={item} isAr={isAr} formatAmt={formatAmt} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 6. BAZAAR EDITORIAL STORIES & CURATED KNOWLEDGE LINKS */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] dark:border-gold/25 pb-3">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#B8860B] dark:text-gold" />
              <span>
                {isAr
                  ? `مقالات وتحليلات ${channel.navLabelAr} المعتمدة`
                  : `Featured ${channel.navLabelEn} Dispatches & Guides`}
              </span>
            </h2>
            <Link
              href="/magazine"
              className="text-xs font-mono font-bold text-[#8B6508] dark:text-gold hover:underline"
            >
              {isAr ? 'تصفح المجلة الشاملة ←' : 'Open Digital Magazine →'}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {channel.editorialStories.map((story) => (
              <article
                key={story.id}
                className="rounded-2xl border border-[#E5DEC9] dark:border-gold/25 bg-white dark:bg-[#0D111A] overflow-hidden shadow-sm hover:border-gold transition-all flex flex-col sm:flex-row"
              >
                <div className="relative w-full sm:w-52 aspect-[16/10] sm:aspect-auto shrink-0 bg-black overflow-hidden">
                  <Image
                    src={story.image}
                    alt={isAr ? story.titleAr : story.titleEn}
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#8B6508] dark:text-gold font-bold uppercase tracking-wider">
                      <span>{isAr ? story.kickerAr : story.kickerEn}</span>
                      <span className="text-neutral-500">{story.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-serif font-bold leading-snug">
                      {isAr ? story.titleAr : story.titleEn}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-serif leading-relaxed">
                      {isAr ? story.excerptAr : story.excerptEn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-neutral-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <Link href={story.internalHref} className="font-bold text-[#8B6508] dark:text-gold hover:underline">
                      {isAr ? 'اقرئي الدليل الكامل ←' : 'Read Full Guide →'}
                    </Link>
                    <a
                      href={story.shopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-700 dark:text-neutral-300 hover:text-gold flex items-center gap-1"
                    >
                      <span>{isAr ? 'تسوقي المجموعة' : 'Shop Collection'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
