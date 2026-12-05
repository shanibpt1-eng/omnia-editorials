'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Crown,
  ShoppingBag,
  ArrowUpRight,
  Copy,
  Check,
  Star,
  ExternalLink,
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

export function BazaarChannelLayout({ channelId }: BazaarChannelLayoutProps) {
  const { language, currency } = useLuxury();
  const isAr = language === 'ar';
  const channel = BAZAAR_CHANNELS[channelId];

  const [adTierTab, setAdTierTab] = useState<'premium' | 'standard'>('premium');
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

  const activeAdList =
    adTierTab === 'premium' ? channel.omniaAdSlot.premiumList : channel.omniaAdSlot.standardList;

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

      {/* 1. TOP LEADERBOARD ADVERTISEMENT (COMPACT SPONSORED BAR) */}
      <div className="bg-[#111111] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2 py-0.5 bg-[#D4AF37] text-black text-[9px] font-mono font-extrabold uppercase tracking-widest shrink-0">
              {isAr ? 'إعلان' : 'AD'}
            </span>
            <div className="relative w-9 h-9 rounded overflow-hidden shrink-0 border border-white/20 hidden sm:block">
              <Image
                src={channel.topLeaderboardAd.image}
                alt="Omnia Stores Advertisement"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-serif font-bold text-white truncate">
                {isAr ? channel.topLeaderboardAd.headlineAr : channel.topLeaderboardAd.headlineEn}
              </p>
              <p className="text-[10px] font-mono text-neutral-300 truncate">
                {isAr ? channel.topLeaderboardAd.subAr : channel.topLeaderboardAd.subEn}
              </p>
            </div>
          </div>

          <a
            href={channel.topLeaderboardAd.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 bg-white text-[#111111] hover:bg-[#D4AF37] text-[10px] font-mono font-extrabold uppercase tracking-wider shrink-0 inline-flex items-center gap-1 transition-colors"
          >
            <span>{isAr ? 'تسوق الآن' : 'Shop Now'}</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 2. BAZAAR-STYLE SECTION SUB-NAVIGATION */}
      <div className="border-b border-neutral-200 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 sm:gap-5 text-[11px] font-mono uppercase tracking-[0.18em] shrink-0">
            {BAZAAR_CHANNEL_NAV.map((nav) => {
              const active = nav.id === channelId;
              return (
                <Link
                  key={nav.id}
                  href={nav.href}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#111111] text-[#111111] font-extrabold'
                      : 'border-transparent text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {isAr ? nav.labelAr : nav.labelEn}
                </Link>
              );
            })}
          </div>
          <Link
            href="/products"
            className="hidden md:inline-block text-[10px] font-mono uppercase tracking-widest text-neutral-600 hover:text-[#111111]"
          >
            {isAr ? 'متجر أمنية ستورز ←' : 'Omnia Boutique →'}
          </Link>
        </div>
      </div>

      {/* 3. CENTERED EDITORIAL MASTHEAD */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 border-b-2 border-[#111111] text-center space-y-2">
        <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight uppercase text-[#111111]">
          {isAr ? channel.mastheadAr : channel.mastheadEn}
        </h1>
        <p className="text-xs sm:text-sm font-serif italic text-neutral-600 max-w-2xl mx-auto">
          {isAr ? channel.taglineAr : channel.taglineEn}
        </p>
      </header>

      {/* 4. MAIN MAGAZINE GRID (8 COLS JOURNALISM + 4 COLS LATEST & COMPACT OMNIA AD) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* LEFT 8 COLUMNS: LEAD & SECONDARY EDITORIAL JOURNALISM */}
          <div className="lg:col-span-8 space-y-8">
            {/* Lead Story */}
            <article
              onClick={() => setActiveArticle(channel.leadStory)}
              className="group cursor-pointer space-y-4 pb-8 border-b border-neutral-200"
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
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#8B6508]">
                  {isAr ? channel.leadStory.kickerAr : channel.leadStory.kickerEn}
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight text-[#111111] group-hover:underline">
                  {isAr ? channel.leadStory.headlineAr : channel.leadStory.headlineEn}
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 font-serif leading-relaxed">
                  {isAr ? channel.leadStory.dekAr : channel.leadStory.dekEn}
                </p>
                <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-500 pt-1">
                  <span>{channel.leadStory.author}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {isAr ? channel.leadStory.publishedAgoAr : channel.leadStory.publishedAgoEn}
                  </span>
                </div>
              </div>
            </article>

            {/* 2-Column Secondary Stories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                      className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#8B6508]">
                      {isAr ? story.kickerAr : story.kickerEn}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-bold leading-snug text-[#111111] group-hover:underline">
                      {isAr ? story.headlineAr : story.headlineEn}
                    </h3>
                    <p className="text-xs text-neutral-600 font-serif leading-relaxed line-clamp-2">
                      {isAr ? story.dekAr : story.dekEn}
                    </p>
                    <span className="text-[10px] font-mono text-neutral-500 block pt-0.5">
                      {story.author} • {isAr ? story.publishedAgoAr : story.publishedAgoEn}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: THE LATEST DISPATCHES + COMPACT OMNIA ADVERTISEMENT BOX */}
          <aside className="lg:col-span-4 space-y-8">
            {/* THE LATEST (Pure Editorial) */}
            <div className="border-t-2 border-[#111111] pt-4 space-y-4">
              <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                {isAr ? 'أحدث المقالات' : 'THE LATEST'}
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
                    <span className="text-xl font-serif font-bold text-neutral-300 group-hover:text-[#111111] transition-colors shrink-0">
                      {item.num}
                    </span>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#8B6508] block">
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

            {/* COMPACT SPONSORED OMNIA STORES ADVERTISEMENT BOX (PREMIUM vs STANDARD) */}
            <div className="border border-neutral-300 bg-[#FAF8F4] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-300 pb-2.5">
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-neutral-600">
                  {isAr ? 'مساحة إعلانية • أمنية ستورز' : 'ADVERTISEMENT • OMNIA STORES'}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCoupon('OMNIA-VIP15')}
                  className="text-[10px] font-mono font-bold text-[#8B6508] hover:underline flex items-center gap-1"
                >
                  {copiedCoupon ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCoupon ? 'Copied!' : 'OMNIA-VIP15'}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-serif font-bold text-[#111111] leading-snug">
                  {isAr ? channel.omniaAdSlot.campaignTitleAr : channel.omniaAdSlot.campaignTitleEn}
                </h4>
                <p className="text-[11px] font-serif text-neutral-600 leading-relaxed">
                  {isAr ? channel.omniaAdSlot.campaignBodyAr : channel.omniaAdSlot.campaignBodyEn}
                </p>
              </div>

              {/* Separate Premium vs Standard Tier Tabs */}
              <div className="grid grid-cols-2 gap-1.5 bg-neutral-200/70 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setAdTierTab('premium')}
                  className={`py-1.5 px-2 rounded text-[10px] font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                    adTierTab === 'premium'
                      ? 'bg-[#111111] text-[#D4AF37] shadow-sm'
                      : 'text-neutral-700 hover:text-[#111111]'
                  }`}
                >
                  <Crown className="w-3 h-3" />
                  <span>{isAr ? 'بريميوم' : 'Premium'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAdTierTab('standard')}
                  className={`py-1.5 px-2 rounded text-[10px] font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                    adTierTab === 'standard'
                      ? 'bg-white text-[#111111] shadow-sm'
                      : 'text-neutral-700 hover:text-[#111111]'
                  }`}
                >
                  <Star className="w-3 h-3 text-[#8B6508]" />
                  <span>{isAr ? 'قياسي' : 'Standard'}</span>
                </button>
              </div>

              {/* Compact Arranged Product List */}
              <div className="space-y-3">
                {activeAdList.map((prod) => (
                  <a
                    key={prod.id}
                    href={prod.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2 rounded-lg bg-white border border-neutral-200 hover:border-[#111111] transition-colors group"
                  >
                    <div className="relative w-16 h-16 shrink-0 bg-neutral-100 overflow-hidden rounded">
                      <Image
                        src={prod.image}
                        alt={isAr ? prod.titleAr : prod.titleEn}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <span className="text-[9px] font-mono font-bold uppercase text-[#8B6508] block">
                        {isAr ? prod.badgeAr : prod.badgeEn}
                      </span>
                      <p className="text-xs font-serif font-bold text-[#111111] line-clamp-1 group-hover:underline">
                        {isAr ? prod.titleAr : prod.titleEn}
                      </p>
                      <div className="flex items-center justify-between text-[11px] font-mono pt-0.5">
                        <span className="font-bold text-[#111111]">{formatAmt(prod.priceAed)}</span>
                        <span className="text-[#8B6508] font-bold">omniastores.com ↗</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href={channel.omniaAdSlot.campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#111111] text-white hover:bg-[#8B6508] text-[11px] font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{isAr ? 'زيارة متجر أمنية ستورز' : 'Shop All on omniastores.com'}</span>
              </a>
            </div>
          </aside>
        </div>

        {/* 5. MID-PAGE NATIVE ADVERTISEMENT STRIP (RECENT OMNIA PRODUCTS) */}
        <section className="border-y border-neutral-300 py-6 bg-[#FAF9F7] px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-[0.2em] text-neutral-600">
              {isAr ? 'إعلان تجاري • أحدث إصدارات أمنية ستورز' : 'ADVERTISEMENT • RECENT ARRIVALS AT OMNIASTORES.COM'}
            </span>
            <a
              href="https://omniastores.com/collections/luxury-sets"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono font-bold text-[#8B6508] hover:underline flex items-center gap-1"
            >
              <span>{isAr ? 'كود الخصم: OMNIA-VIP15' : 'VIP 15% Off: OMNIA-VIP15'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channel.omniaAdSlot.recentShowcaseStrip.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-white border border-neutral-200 hover:border-[#111111] transition-colors group"
              >
                <div className="relative w-16 h-16 shrink-0 bg-neutral-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={isAr ? item.titleAr : item.titleEn}
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <span className="text-[9px] font-mono font-bold uppercase text-[#8B6508] block">
                    {isAr ? item.badgeAr : item.badgeEn}
                  </span>
                  <p className="text-xs font-serif font-bold text-[#111111] line-clamp-1 group-hover:underline">
                    {isAr ? item.titleAr : item.titleEn}
                  </p>
                  <span className="text-[11px] font-mono font-bold text-neutral-700 block">
                    {formatAmt(item.priceAed)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 6. MORE FROM THIS SECTION (4-COLUMN EDITORIAL GRID) */}
        <section className="space-y-6">
          <div className="border-t-2 border-[#111111] pt-3 flex items-center justify-between">
            <h2 className="text-xs font-mono font-extrabold uppercase tracking-[0.22em] text-[#111111]">
              {isAr ? `المزيد من ${channel.mastheadAr}` : `MORE FROM ${channel.mastheadEn}`}
            </h2>
            <Link href="/magazine" className="text-[11px] font-mono text-[#8B6508] hover:underline">
              {isAr ? 'المجلة الرقمية ←' : 'Full Magazine →'}
            </Link>
          </div>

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
                  <span className="text-[9px] font-mono font-bold uppercase tracking-[0.18em] text-[#8B6508]">
                    {isAr ? story.kickerAr : story.kickerEn}
                  </span>
                  <h3 className="text-base font-serif font-bold leading-snug text-[#111111] group-hover:underline">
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
            className="bg-white text-[#111111] max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl shadow-2xl border border-neutral-200 p-5 sm:p-8 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8B6508]">
                  {isAr ? activeArticle.kickerAr : activeArticle.kickerEn}
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold leading-snug">
                  {isAr ? activeArticle.headlineAr : activeArticle.headlineEn}
                </h2>
                <p className="text-[11px] font-mono text-neutral-500">
                  {activeArticle.author} •{' '}
                  {isAr ? activeArticle.publishedAgoAr : activeArticle.publishedAgoEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-600 shrink-0"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 rounded-xl">
              <Image
                src={activeArticle.image}
                alt={isAr ? activeArticle.headlineAr : activeArticle.headlineEn}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>

            <div className="space-y-3 font-serif text-sm sm:text-base text-neutral-800 leading-relaxed">
              <p className="font-semibold italic text-neutral-700">
                {isAr ? activeArticle.dekAr : activeArticle.dekEn}
              </p>
              {(isAr ? activeArticle.bodyAr : activeArticle.bodyEn).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={activeArticle.internalHref}
                onClick={() => setActiveArticle(null)}
                className="text-xs font-mono font-bold text-[#8B6508] hover:underline flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعراض الدليل الكامل' : 'Explore Related Section'}</span>
              </Link>
              <a
                href={channel.omniaAdSlot.campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#111111] text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#8B6508] transition-colors"
              >
                {isAr ? 'تسوقي المختارات' : 'Shop Related Edit ↗'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
