'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Crown,
  ArrowUpRight,
  Copy,
  Check,
  Star,
  X,
  Clock,
  BookOpen,
} from 'lucide-react';
import { useLuxury } from './ThemeProvider';
import {
  BAZAAR_CHANNELS,
  BAZAAR_CHANNEL_NAV,
  BazaarChannelId,
  BazaarEditorialArticle,
} from '../data/bazaar-channels-data';

interface BazaarChannelLayoutProps {
  channelId: BazaarChannelId;
}

function BazaarSectionHeading({
  title,
  dark = false,
}: {
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <div className={`h-[1px] flex-1 ${dark ? 'bg-white/30' : 'bg-[#111111]'}`} />
      <h2
        className={`text-xl sm:text-2xl font-serif font-bold tracking-[0.08em] uppercase text-center shrink-0 ${
          dark ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {title}
      </h2>
      <div className={`h-[1px] flex-1 ${dark ? 'bg-white/30' : 'bg-[#111111]'}`} />
    </div>
  );
}

export function BazaarChannelLayout({ channelId }: BazaarChannelLayoutProps) {
  const { language, currency } = useLuxury();
  const isAr = language === 'ar';
  const channel = BAZAAR_CHANNELS[channelId];

  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [activeArticle, setActiveArticle] = useState<BazaarEditorialArticle | null>(null);

  const mult = currency === 'SAR' ? 1.02 : 1;
  const currLabel = currency === 'SAR' ? (isAr ? 'ر.س' : 'SAR') : isAr ? 'د.إ' : 'AED';
  const formatAmt = (aed: number) => `${Math.round(aed * mult).toLocaleString()} ${currLabel}`;

  const allArticles = useMemo(
    () => [channel.leadStory, ...channel.secondaryStories, ...channel.midGridStories],
    [channel]
  );

  const openArticleById = (id: string) => {
    const found = allArticles.find((a) => a.id === id);
    if (found) setActiveArticle(found);
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2200);
  };

  const pageSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isAr ? channel.mastheadAr : `${channel.mastheadEn} — The Vogue News`,
      description: isAr ? channel.taglineAr : channel.taglineEn,
      url: `https://thevoguenews.com${channel.href}`,
    }),
    [channel, isAr]
  );

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-white text-[#111111] ${isAr ? 'font-arabic text-right' : 'text-left'}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* 1. PRINT-STYLE TOP ADVERTISEMENT BANNER (CENTERED "ADVERTISEMENT" KICKER) */}
      <div className="bg-[#F7F6F3] border-b border-neutral-200 py-3 px-4">
        <div className="max-w-5xl mx-auto space-y-1.5">
          <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-neutral-500 text-center">
            {isAr ? 'إعلان تجاري' : 'ADVERTISEMENT'}
          </p>
          <div className="bg-white border border-neutral-300 px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-12 h-12 shrink-0 bg-neutral-100 overflow-hidden hidden sm:block">
                <Image
                  src={channel.topLeaderboardAd.image}
                  alt="Omnia Stores Advertisement"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-serif font-bold text-[#111111] truncate">
                  {isAr ? channel.topLeaderboardAd.headlineAr : channel.topLeaderboardAd.headlineEn}
                </p>
                <p className="text-[11px] font-mono text-neutral-600 truncate">
                  {isAr ? channel.topLeaderboardAd.subAr : channel.topLeaderboardAd.subEn}
                </p>
              </div>
            </div>

            <a
              href={channel.topLeaderboardAd.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-[#111111] bg-[#111111] text-white hover:bg-white hover:text-[#111111] text-[10px] font-mono font-bold uppercase tracking-[0.18em] shrink-0 transition-colors"
            >
              {isAr ? 'تسوق الآن ↗' : 'SHOP NOW ↗'}
            </a>
          </div>
        </div>
      </div>

      {/* 2. MINIMAL BAZAAR SECTION SUB-NAVIGATION */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-4 sm:gap-7 overflow-x-auto scrollbar-none text-[11px] font-mono uppercase tracking-[0.2em]">
          {BAZAAR_CHANNEL_NAV.map((nav) => {
            const active = nav.id === channelId;
            return (
              <Link
                key={nav.id}
                href={nav.href}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#111111] text-[#111111] font-extrabold'
                    : 'border-transparent text-neutral-500 hover:text-[#111111]'
                }`}
              >
                {isAr ? nav.labelAr : nav.labelEn}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. HARPER'S BAZAAR CLEAN SERIF MASTHEAD */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 text-center space-y-2">
        <h1 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight text-[#111111]">
          {isAr ? channel.mastheadAr : channel.mastheadEn}
        </h1>
        <p className="text-xs sm:text-sm font-serif italic text-neutral-600 max-w-xl mx-auto">
          {isAr ? channel.taglineAr : channel.taglineEn}
        </p>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-14">
        {/* 4. HERO LEAD STORY + RIGHT SIDEBAR "THE LATEST" */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-neutral-200">
          {/* Lead Editorial Feature */}
          <article
            onClick={() => setActiveArticle(channel.leadStory)}
            className="lg:col-span-8 group cursor-pointer space-y-4"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <Image
                src={channel.leadStory.image}
                alt={isAr ? channel.leadStory.headlineAr : channel.leadStory.headlineEn}
                fill
                unoptimized
                priority
                className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
            <div className="space-y-2 text-center max-w-2xl mx-auto pt-1">
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-500 block">
                {isAr ? channel.leadStory.kickerAr : channel.leadStory.kickerEn}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal leading-tight text-[#111111] group-hover:underline">
                {isAr ? channel.leadStory.headlineAr : channel.leadStory.headlineEn}
              </h2>
              <p className="text-sm text-neutral-600 font-serif leading-relaxed">
                {isAr ? channel.leadStory.dekAr : channel.leadStory.dekEn}
              </p>
              <p className="text-xs sm:text-sm text-neutral-700 font-serif leading-relaxed line-clamp-2">
                {isAr ? channel.leadStory.bodyAr[0] : channel.leadStory.bodyEn[0]}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 pt-1">
                {channel.leadStory.author} • <span className="text-[#111111] font-bold underline">{isAr ? 'اقرأ المقال كاملاً' : 'READ FULL FEATURE →'}</span>
              </p>
            </div>
          </article>

          {/* Right Rail: Now Trending / The Latest */}
          <aside className="lg:col-span-4 border-t-2 border-[#111111] lg:border-t-0 lg:border-s lg:border-neutral-200 lg:ps-8 pt-6 lg:pt-0 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                {isAr ? 'الأكثر قراءة الآن' : 'NOW TRENDING'}
              </h3>
              <div className="divide-y divide-neutral-200">
                {channel.latestSidebarList.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => openArticleById(item.articleId)}
                    className={`w-full py-3.5 flex items-start gap-3 group ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="text-2xl font-serif text-neutral-300 group-hover:text-[#111111] transition-colors shrink-0 leading-none">
                      {item.num}
                    </span>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500 block">
                        {isAr ? item.categoryAr : item.categoryEn} • {isAr ? item.timeAr : item.timeEn}
                      </span>
                      <p className="text-sm font-serif font-bold text-[#111111] leading-snug group-hover:underline">
                        {isAr ? item.titleAr : item.titleEn}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Right-Rail Print Advertisement */}
            <div className="bg-[#F7F6F3] border border-neutral-200 p-4 space-y-3">
              <p className="text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-500 text-center">
                {isAr ? 'إعلان • أمنية ستورز' : 'ADVERTISEMENT • OMNIA STORES'}
              </p>
              <a
                href={channel.omniaAdSlot.campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[4/3] w-full block overflow-hidden bg-white"
              >
                <Image
                  src={channel.omniaAdSlot.campaignHeroImage}
                  alt={channel.omniaAdSlot.campaignTitleEn}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </a>
              <p className="text-xs font-serif font-bold text-[#111111] text-center leading-snug">
                {isAr ? channel.omniaAdSlot.campaignTitleAr : channel.omniaAdSlot.campaignTitleEn}
              </p>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyCoupon('OMNIA-VIP15')}
                  className="px-2.5 py-1 border border-neutral-300 bg-white text-[10px] font-mono font-bold text-[#111111] flex items-center gap-1"
                >
                  {copiedCoupon ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCoupon ? 'COPIED' : 'OMNIA-VIP15'}</span>
                </button>
                <a
                  href={channel.omniaAdSlot.campaignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-[#111111] text-white text-[10px] font-mono font-bold uppercase tracking-wider hover:bg-[#8B6508] transition-colors"
                >
                  {isAr ? 'تسوقي ↗' : 'SHOP ↗'}
                </a>
              </div>
            </div>
          </aside>
        </section>

        {/* 5. BAZAAR "EDITOR PICKS" 2-COLUMN EDITORIAL FEATURE */}
        <section className="space-y-7">
          <BazaarSectionHeading title={isAr ? 'اختيارات المحررين' : 'EDITOR PICKS'} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {channel.secondaryStories.map((story) => (
              <article
                key={story.id}
                onClick={() => setActiveArticle(story)}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={story.image}
                    alt={isAr ? story.headlineAr : story.headlineEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                    {isAr ? story.kickerAr : story.kickerEn}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-normal leading-snug text-[#111111] group-hover:underline">
                    {isAr ? story.headlineAr : story.headlineEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-serif leading-relaxed">
                    {isAr ? story.dekAr : story.dekEn}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 pt-1">
                    {story.author}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. BAZAAR SHOPPABLE STRIP 1 — PREMIUM EDIT (SEPARATE ARRANGED OMNIA LIST) */}
        <section className="space-y-6">
          <BazaarSectionHeading
            title={isAr ? 'تشكيلة البريميوم • أمنية ستورز' : 'THE PREMIUM EDIT • OMNIA STORES'}
          />
          <p className="text-center text-xs font-mono uppercase tracking-widest text-neutral-500">
            {isAr
              ? 'إعلان تجاري • أطقم السهرة الملكية بفضة 925 المعتمدة'
              : 'ADVERTISEMENT • HAUTE COUTURE 4-PIECE PARURES & BRIDAL VAULT'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {channel.omniaAdSlot.premiumList.map((prod) => (
              <div key={prod.id} className="group flex flex-col justify-between space-y-3 border border-neutral-200 p-4 bg-white">
                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 block"
                >
                  <Image
                    src={prod.image}
                    alt={isAr ? prod.titleAr : prod.titleEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#111111] text-[#D4AF37] text-[9px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <Crown className="w-2.5 h-2.5" />
                    <span>{isAr ? 'بريميوم' : 'PREMIUM'}</span>
                  </span>
                </a>

                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                    OMNIA STORES
                  </span>
                  <h3 className="text-base font-serif font-normal text-[#111111] leading-snug">
                    {isAr ? prod.titleAr : prod.titleEn}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500">
                    {isAr ? prod.specAr : prod.specEn}
                  </p>
                  <p className="text-sm font-mono font-bold text-[#111111] pt-1">
                    {formatAmt(prod.priceAed)}
                  </p>
                </div>

                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-center transition-colors block"
                >
                  {isAr ? 'تسوقي من omniastores.com' : 'SHOP AT OMNIASTORES.COM'}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 7. DARK SPOTLIGHT BAND (BAZAAR SIGNATURE MID-PAGE CONTRAST SECTION) */}
        <section className="bg-[#111111] text-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <BazaarSectionHeading
              title={isAr ? 'أحدث الإصدارات • إعلان' : 'RECENT DROPS SPOTLIGHT • AD'}
              dark
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {channel.omniaAdSlot.recentShowcaseStrip.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-white/15 bg-black/40 p-3.5 space-y-3 hover:border-[#D4AF37] transition-colors"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <Image
                      src={item.image}
                      alt={isAr ? item.titleAr : item.titleEn}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#D4AF37] block">
                      {isAr ? item.badgeAr : item.badgeEn} • OMNIA STORES
                    </span>
                    <h3 className="text-sm font-serif font-bold text-white group-hover:underline">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <div className="flex items-center justify-between text-xs font-mono pt-1 text-neutral-300">
                      <span className="font-bold text-white">{formatAmt(item.priceAed)}</span>
                      <span className="inline-flex items-center gap-0.5 text-[#D4AF37]">
                        Shop <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 8. BAZAAR SHOPPABLE STRIP 2 — STANDARD EDIT (UNDER 780 AED) */}
        <section className="space-y-6">
          <BazaarSectionHeading
            title={isAr ? 'الفئة القياسية • قطع يومية مختارة' : 'THE STANDARD EDIT • UNDER 780 AED'}
          />
          <p className="text-center text-xs font-mono uppercase tracking-widest text-neutral-500">
            {isAr
              ? 'إعلان تجاري • خواتم الفضة 925 اليومية وأساور التنس'
              : 'ADVERTISEMENT • EVERYDAY 925 RINGS, SOLITAIRES & TENNIS CLASSICS'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {channel.omniaAdSlot.standardList.map((prod) => (
              <div key={prod.id} className="group flex flex-col justify-between space-y-3 border border-neutral-200 p-4 bg-white">
                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 block"
                >
                  <Image
                    src={prod.image}
                    alt={isAr ? prod.titleAr : prod.titleEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-white text-[#111111] border border-neutral-300 text-[9px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 text-[#8B6508]" />
                    <span>{isAr ? 'قياسي' : 'STANDARD'}</span>
                  </span>
                </a>

                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                    OMNIA STORES
                  </span>
                  <h3 className="text-base font-serif font-normal text-[#111111] leading-snug">
                    {isAr ? prod.titleAr : prod.titleEn}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500">
                    {isAr ? prod.specAr : prod.specEn}
                  </p>
                  <p className="text-sm font-mono font-bold text-[#111111] pt-1">
                    {formatAmt(prod.priceAed)}
                  </p>
                </div>

                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-center transition-colors block"
                >
                  {isAr ? 'تسوقي من omniastores.com' : 'SHOP AT OMNIASTORES.COM'}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 9. MORE FROM THIS SECTION (4-COLUMN BAZAAR EDITORIAL FEED) */}
        <section className="space-y-7">
          <BazaarSectionHeading
            title={isAr ? `المزيد من ${channel.mastheadAr}` : `MORE FROM ${channel.mastheadEn}`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {channel.midGridStories.map((story) => (
              <article
                key={story.id}
                onClick={() => setActiveArticle(story)}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={story.image}
                    alt={isAr ? story.headlineAr : story.headlineEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                    {isAr ? story.kickerAr : story.kickerEn}
                  </span>
                  <h3 className="text-base font-serif font-normal leading-snug text-[#111111] group-hover:underline">
                    {isAr ? story.headlineAr : story.headlineEn}
                  </h3>
                  <p className="text-xs text-neutral-600 font-serif leading-relaxed line-clamp-2">
                    {isAr ? story.dekAr : story.dekEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* EDITORIAL ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#111111] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-neutral-300 p-5 sm:p-8 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                  {isAr ? activeArticle.kickerAr : activeArticle.kickerEn}
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-normal leading-snug">
                  {isAr ? activeArticle.headlineAr : activeArticle.headlineEn}
                </h2>
                <p className="text-[11px] font-mono text-neutral-500 flex items-center gap-2">
                  <span>{activeArticle.author}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {isAr ? activeArticle.publishedAgoAr : activeArticle.publishedAgoEn}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 hover:bg-neutral-100 text-neutral-600 shrink-0"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <Image
                src={activeArticle.image}
                alt={isAr ? activeArticle.headlineAr : activeArticle.headlineEn}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>

            <div className="space-y-4 font-serif text-sm sm:text-base text-neutral-800 leading-relaxed">
              <p className="italic text-neutral-700 border-b border-neutral-200 pb-3">
                {isAr ? activeArticle.dekAr : activeArticle.dekEn}
              </p>
              {(isAr ? activeArticle.bodyAr : activeArticle.bodyEn).map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && !isAr
                      ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <Link
                  href={activeArticle.internalHref}
                  onClick={() => setActiveArticle(null)}
                  className="text-xs font-mono font-bold text-[#111111] hover:underline flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isAr ? 'الدليل الكامل' : 'Read Related Hub'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const idx = allArticles.findIndex((a) => a.id === activeArticle.id);
                    const next = allArticles[(idx + 1) % allArticles.length];
                    if (next) setActiveArticle(next);
                  }}
                  className="text-xs font-mono font-bold text-[#8B6508] hover:underline"
                >
                  {isAr ? 'المقال التالي ←' : 'Next Story →'}
                </button>
              </div>
              <a
                href={channel.omniaAdSlot.campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#111111] text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#8B6508] transition-colors"
              >
                {isAr ? 'تسوقي المختارات ↗' : 'Shop Related Edit ↗'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
