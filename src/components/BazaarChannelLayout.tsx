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
  ChevronRight,
} from 'lucide-react';
import { useLuxury } from './ThemeProvider';
import {
  BAZAAR_CHANNELS,
  BazaarChannelId,
  BazaarEditorialArticle,
} from '../data/bazaar-channels-data';
import { BAZAAR_NUMBERED_FEATURES } from '../data/bazaar-galleries-data';

interface BazaarChannelLayoutProps {
  channelId: BazaarChannelId;
}

const ORDERED_BAZAAR_NAV: {
  id: BazaarChannelId;
  href: string;
  labelEn: string;
  labelAr: string;
}[] = [
  { id: 'fashion', href: '/fashion', labelEn: 'FASHION', labelAr: 'الأزياء' },
  { id: 'beauty', href: '/beauty', labelEn: 'BEAUTY', labelAr: 'الجمال' },
  { id: 'shopping', href: '/shopping', labelEn: 'SHOPPING', labelAr: 'التسوق' },
  { id: 'celebrity', href: '/celebrity', labelEn: 'CELEBRITY', labelAr: 'المشاهير' },
  { id: 'culture', href: '/culture', labelEn: 'CULTURE', labelAr: 'الثقافة' },
  { id: 'wedding', href: '/wedding', labelEn: 'WEDDINGS', labelAr: 'الأعراس' },
];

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
  const feature = BAZAAR_NUMBERED_FEATURES[channelId];

  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [activeArticle, setActiveArticle] = useState<BazaarEditorialArticle | null>(null);
  const [cardAltSlide, setCardAltSlide] = useState<Record<string, boolean>>({});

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

  const toggleCardSlide = (num: string) => {
    setCardAltSlide((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const pageSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isAr ? channel.mastheadAr : `${channel.mastheadEn} — The Vogue News`,
      description: isAr ? feature.splitHero.dekAr : feature.splitHero.dekEn,
      url: `https://thevoguenews.com${channel.href}`,
    }),
    [channel, feature, isAr]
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

      {/* 1. BLACK HARPER'S BAZAAR CHANNEL SUB-HEADER BAR */}
      <div className="bg-black text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-center gap-6 sm:gap-9 overflow-x-auto scrollbar-none text-[11px] font-sans font-semibold tracking-[0.16em]">
          {ORDERED_BAZAAR_NAV.map((nav) => {
            const active = nav.id === channelId;
            return (
              <Link
                key={nav.id}
                href={nav.href}
                className={`py-2 border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-white text-white font-bold'
                    : 'border-transparent text-neutral-300 hover:text-white'
                }`}
              >
                {isAr ? nav.labelAr : nav.labelEn}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. TOP SOFT-GRAY LEADERBOARD ADVERTISEMENT BAND (728x90 PROPORTION) */}
      <div className="bg-[#F2F2F2] py-5 px-4">
        <div className="max-w-[740px] mx-auto">
          <div className="bg-[#EB1000] text-white px-5 py-3 flex items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative w-14 h-12 shrink-0 bg-black overflow-hidden hidden sm:block">
                <Image
                  src={channel.topLeaderboardAd.image}
                  alt="Omnia Stores Advertisement"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-sans font-bold text-white leading-tight truncate">
                  {isAr ? channel.topLeaderboardAd.headlineAr : channel.topLeaderboardAd.headlineEn}
                </p>
                <p className="text-[11px] font-sans text-white/95 truncate mt-0.5">
                  {isAr ? channel.topLeaderboardAd.subAr : channel.topLeaderboardAd.subEn}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <a
                href={channel.topLeaderboardAd.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full border border-white text-white hover:bg-white hover:text-[#EB1000] text-xs font-sans font-bold transition-colors whitespace-nowrap"
              >
                {isAr ? 'اشترِ الآن' : 'Buy now'}
              </a>
              <span className="hidden md:inline-block text-sm font-serif font-bold tracking-[0.2em] uppercase">
                OMNIA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SPLIT BLACK-FRAMED DIPTYCH HERO + OVERSIZED SERIF H1 ONLY (MIRRORS SCREENSHOT 1) */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left 7 Cols: Black-Bordered Diptych Portrait Pair */}
          <div
            onClick={() => setActiveArticle(channel.leadStory)}
            className="lg:col-span-7 bg-black p-2 sm:p-2.5 border-[3px] border-black cursor-pointer group"
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="relative aspect-[3/4.2] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={feature.splitHero.leftImage}
                  alt={isAr ? feature.splitHero.displayTitleAr : feature.splitHero.displayTitleEn}
                  fill
                  unoptimized
                  priority
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/4.2] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={feature.splitHero.rightImage}
                  alt={isAr ? feature.splitHero.displayTitleAr : feature.splitHero.displayTitleEn}
                  fill
                  unoptimized
                  priority
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Pure Clean Oversized Didot Display Headline */}
          <div className="lg:col-span-5 flex items-center lg:ps-4">
            <h1 className="text-[40px] sm:text-[48px] xl:text-[52px] font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[#111111]">
              {isAr ? feature.splitHero.displayTitleAr : feature.splitHero.displayTitleEn}
            </h1>
          </div>
        </div>
      </section>

      {/* 4. MAIN BAZAAR GALLERY STREAM (LEFT FLUID COLUMN + RIGHT STICKY 300PX SKYSCRAPER AD) */}
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 pb-20 space-y-20">
        <section className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start pb-14 border-b border-neutral-200">
          {/* LEFT MAIN COLUMN: NUMBERED LISTICLE 1..N WITH MID-STREAM COLLAGE BLOCK */}
          <div className="flex-1 min-w-0 space-y-20">
            {feature.entries.map((entry, idx) => {
              const showAlt = Boolean(cardAltSlide[entry.number] && entry.secondaryImage);
              const displayedSrc = showAlt && entry.secondaryImage ? entry.secondaryImage : entry.image;

              return (
                <React.Fragment key={entry.number}>
                  {/* Mid-Stream Feature Collage & 4-Card Strip (Mirrors Screenshot 2) right after #1 */}
                  {idx === 1 && (
                    <div className="space-y-6 pb-4">
                      <div className="relative aspect-[16/7.5] w-full overflow-hidden bg-neutral-100">
                        <Image
                          src={feature.collageShowcase.bannerImage}
                          alt={
                            isAr
                              ? feature.collageShowcase.titleAr
                              : feature.collageShowcase.titleEn
                          }
                          fill
                          unoptimized
                          className="object-cover object-center"
                        />
                      </div>

                      <h2 className="text-[30px] sm:text-[38px] font-serif font-normal leading-[1.14] text-center text-[#111111] max-w-2xl mx-auto">
                        {isAr
                          ? feature.collageShowcase.titleAr
                          : feature.collageShowcase.titleEn}
                      </h2>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                        {feature.collageShowcase.thumbs.map((thumb, tIdx) => (
                          <button
                            key={tIdx}
                            type="button"
                            onClick={() => openArticleById(thumb.articleId)}
                            className={`group space-y-2 ${isAr ? 'text-right' : 'text-left'}`}
                          >
                            <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
                              <Image
                                src={thumb.image}
                                alt={isAr ? thumb.captionAr : thumb.captionEn}
                                fill
                                unoptimized
                                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <p className="text-[13px] font-serif text-[#111111] leading-snug group-hover:underline">
                              {isAr ? thumb.captionAr : thumb.captionEn}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Entry Render: Lookbook Card Variant (Screenshot 3: Lily Collins) OR Side-by-Side (Screenshot 4: Princess Beatrice) */}
                  <article
                    id={`entry-${channelId}-${entry.number}`}
                    className="scroll-mt-24"
                  >
                    {entry.layoutVariant === 'lookbook-card' ? (
                      <div className="space-y-4">
                        <span className="text-[34px] font-serif font-normal text-[#111111] block leading-none">
                          {entry.number}
                        </span>
                        <h3 className="text-[26px] font-serif font-normal text-[#111111] leading-tight">
                          {isAr ? entry.subjectAr : entry.subjectEn}
                        </h3>

                        {/* Framed Social Lookbook Card mirroring Screenshot 3 */}
                        <div className="max-w-[460px] border border-[#DBDBDB] bg-white">
                          <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-[#EFEFEF]">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-full bg-[#111111] text-white text-[10px] font-serif font-bold flex items-center justify-center shrink-0">
                                O
                              </span>
                              <span className="text-xs font-sans font-semibold text-[#262626] truncate">
                                {entry.handleBadge || 'omnia.archive'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => openArticleById(channel.leadStory.id)}
                              className="px-3 py-1 bg-[#0095F6] hover:bg-[#1877F2] text-white text-[11px] font-sans font-semibold rounded-[4px] shrink-0 transition-colors"
                            >
                              {isAr ? 'عرض الملف' : 'View profile'}
                            </button>
                          </div>

                          <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100">
                            <Image
                              src={displayedSrc}
                              alt={isAr ? entry.subjectAr : entry.subjectEn}
                              fill
                              unoptimized
                              className="object-cover object-top"
                            />
                            {entry.secondaryImage && (
                              <button
                                type="button"
                                onClick={() => toggleCardSlide(entry.number)}
                                aria-label="Next look"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="space-y-3.5 font-serif text-[16px] text-[#141414] leading-[1.7] max-w-[540px] pt-1">
                          {(isAr ? entry.paragraphsAr : entry.paragraphsEn).map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>

                        <a
                          href={entry.omniaProductUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-serif italic text-[#8B6508] hover:underline pt-0.5"
                        >
                          <span>{isAr ? entry.stylingNoteAr : entry.stylingNoteEn}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : (
                      /* Side-by-Side Borderless Portrait Left + Pure Prose Right (Screenshot 4) */
                      <div className="flex flex-col md:flex-row gap-7 lg:gap-9 items-start">
                        <div className="w-full md:w-[56%] shrink-0 relative aspect-[3/4.1] overflow-hidden bg-neutral-100">
                          <Image
                            src={displayedSrc}
                            alt={isAr ? entry.subjectAr : entry.subjectEn}
                            fill
                            unoptimized
                            className="object-cover object-top"
                          />
                        </div>

                        <div className="w-full md:w-[44%] space-y-4">
                          <span className="text-[36px] font-serif font-normal text-[#111111] block leading-none">
                            {entry.number}
                          </span>
                          <h3 className="text-[24px] sm:text-[26px] font-serif font-normal text-[#111111] leading-snug">
                            {isAr ? entry.subjectAr : entry.subjectEn}
                          </h3>
                          <div className="space-y-3.5 font-serif text-[15.5px] sm:text-[16px] text-[#141414] leading-[1.7]">
                            {(isAr ? entry.paragraphsAr : entry.paragraphsEn).map((p, pIdx) => (
                              <p key={pIdx}>{p}</p>
                            ))}
                          </div>
                          <div className="pt-1">
                            <a
                              href={entry.omniaProductUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-serif italic text-[#8B6508] hover:underline"
                            >
                              <span>{isAr ? entry.stylingNoteAr : entry.stylingNoteEn}</span>
                              <ArrowUpRight className="w-3 h-3 shrink-0" />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                </React.Fragment>
              );
            })}
          </div>

          {/* RIGHT COLUMN: PURE STICKY 300x600 VERTICAL SKYSCRAPER ADVERTISEMENT ONLY (MIRRORS SCREENSHOTS 2, 3, 4) */}
          <aside className="w-full lg:w-[300px] shrink-0 lg:sticky lg:top-24">
            <div className="space-y-1.5">
              <p className="text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-400 text-center">
                {isAr ? feature.skyscraperAd.eyebrowAr : feature.skyscraperAd.eyebrowEn}
              </p>

              <div className="bg-[#EB1000] text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[580px]">
                <div className="px-6 pt-8 pb-6 text-center space-y-4">
                  <div className="flex items-center justify-center">
                    <span className="text-base font-serif font-bold tracking-[0.22em] uppercase">
                      OMNIA STORES
                    </span>
                  </div>

                  <h3 className="text-[28px] font-sans font-bold leading-[1.15] text-white">
                    {isAr
                      ? feature.skyscraperAd.headlineAr
                      : feature.skyscraperAd.headlineEn}
                  </h3>

                  <p className="text-xs font-sans text-white/90 leading-relaxed">
                    {isAr ? feature.skyscraperAd.subAr : feature.skyscraperAd.subEn}
                  </p>

                  <div className="flex flex-col items-center gap-2.5 pt-2">
                    <a
                      href={feature.skyscraperAd.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-7 py-2 rounded-full border border-white text-white hover:bg-white hover:text-[#EB1000] text-xs font-sans font-bold transition-colors"
                    >
                      {isAr ? feature.skyscraperAd.ctaAr : feature.skyscraperAd.ctaEn}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyCoupon(feature.skyscraperAd.coupon)}
                      className="text-[11px] font-mono text-white/90 hover:text-white inline-flex items-center gap-1.5 pt-1"
                    >
                      {copiedCoupon ? (
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedCoupon
                          ? isAr
                            ? 'تم نسخ الكود!'
                            : 'COPIED CODE'
                          : `CODE: ${feature.skyscraperAd.coupon}`}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Bottom Visual Artwork / Showcase Image inside Skyscraper */}
                <div>
                  <a
                    href={feature.skyscraperAd.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-square w-full block bg-black overflow-hidden group"
                  >
                    <Image
                      src={feature.skyscraperAd.image}
                      alt={feature.skyscraperAd.headlineEn}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </a>

                  <div className="bg-[#111111] px-4 py-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-neutral-300">
                    <a href={`#premium-edit-${channelId}`} className="hover:text-[#D4AF37]">
                      ★ {isAr ? 'البريميوم' : 'Premium Edit ↓'}
                    </a>
                    <a href={`#standard-edit-${channelId}`} className="hover:text-white">
                      • {isAr ? 'الستاندرد' : 'Standard Edit ↓'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 5. FULL-LENGTH LEAD & EDITOR PICKS JOURNALISM + NOW TRENDING RANKING */}
        <section className="space-y-10 pb-12 border-b border-neutral-200">
          <BazaarSectionHeading title={isAr ? 'اختيارات المحررين' : 'EDITOR PICKS'} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              {/* Lead Essay Inline */}
              <article
                onClick={() => setActiveArticle(channel.leadStory)}
                className="group cursor-pointer space-y-4 pb-8 border-b border-neutral-200"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                  {isAr ? channel.leadStory.kickerAr : channel.leadStory.kickerEn}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#111111] group-hover:underline leading-snug">
                  {isAr ? channel.leadStory.headlineAr : channel.leadStory.headlineEn}
                </h3>
                <div className="space-y-3 font-serif text-base text-[#1a1a1a] leading-relaxed">
                  {(isAr ? channel.leadStory.bodyAr : channel.leadStory.bodyEn).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </article>

              {/* Secondary Stories Inline */}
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
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                      {isAr ? story.kickerAr : story.kickerEn}
                    </span>
                    <h4 className="text-xl font-serif font-normal leading-snug text-[#111111] group-hover:underline">
                      {isAr ? story.headlineAr : story.headlineEn}
                    </h4>
                    <p className="text-sm text-neutral-700 font-serif leading-relaxed">
                      {isAr ? story.bodyAr[0] : story.bodyEn[0]}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Now Trending Ranked Sidebar */}
            <div className="lg:col-span-4 border-t-2 border-[#111111] lg:border-t-0 lg:border-s lg:border-neutral-200 lg:ps-8 pt-6 lg:pt-0 space-y-4">
              <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                {isAr ? 'الأكثر قراءة الآن' : 'NOW TRENDING'}
              </h3>
              <div className="divide-y divide-neutral-200">
                {channel.latestSidebarList.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => openArticleById(item.articleId)}
                    className={`w-full py-4 flex items-start gap-3 group ${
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
          </div>
        </section>

        {/* 6. SEPARATE ARRANGED OMNIA STORES LIST 1 — THE PREMIUM EDIT */}
        <section id={`premium-edit-${channelId}`} className="scroll-mt-24 space-y-6">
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
              <div
                key={prod.id}
                className="group flex flex-col justify-between space-y-3 border border-neutral-200 p-4 bg-white"
              >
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
                  className="w-full py-2.5 border border-[#111111] bg-[#111111] text-white hover:bg-white hover:text-[#111111] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-center transition-colors block"
                >
                  {isAr ? 'تسوقي من omniastores.com' : 'SHOP AT OMNIASTORES.COM'}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 7. BLACK EDITORIAL CAMPAIGN BAND — RECENT PRODUCT DROPS */}
        <section className="bg-[#111111] text-white px-5 sm:px-10 py-10 space-y-8">
          <BazaarSectionHeading
            title={isAr ? 'إصدارات حديثة • عدسة أمنية' : 'RECENT DROPS SPOTLIGHT'}
            dark
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {channel.omniaAdSlot.recentShowcaseStrip.map((rec) => (
              <a
                key={rec.id}
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center border border-white/15 p-4 hover:border-white/50 transition-colors"
              >
                <div className="sm:col-span-5 relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <Image
                    src={rec.image}
                    alt={isAr ? rec.titleAr : rec.titleEn}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#D4AF37] block">
                    {isAr ? rec.badgeAr : rec.badgeEn} • OMNIA STORES
                  </span>
                  <h3 className="text-lg font-serif font-normal text-white group-hover:underline">
                    {isAr ? rec.titleAr : rec.titleEn}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400">
                    {isAr ? rec.specAr : rec.specEn}
                  </p>
                  <p className="text-sm font-mono font-bold text-white flex items-center gap-1.5 pt-1">
                    <span>{formatAmt(rec.priceAed)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 8. SEPARATE ARRANGED OMNIA STORES LIST 2 — THE STANDARD EDIT */}
        <section id={`standard-edit-${channelId}`} className="scroll-mt-24 space-y-6">
          <BazaarSectionHeading
            title={isAr ? 'تشكيلة الستاندرد اليومية • أمنية ستورز' : 'THE STANDARD EDIT • OMNIA STORES'}
          />
          <p className="text-center text-xs font-mono uppercase tracking-widest text-neutral-500">
            {isAr
              ? 'إعلان تجاري • خواتم الكوكتيل، الأقراط والقلائد اليومية'
              : 'ADVERTISEMENT • EVERYDAY COCKTAIL RINGS, STUDS & GIFTABLES'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {channel.omniaAdSlot.standardList.map((prod) => (
              <div
                key={prod.id}
                className="group flex flex-col justify-between space-y-3 border border-neutral-200 p-4 bg-white"
              >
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
                    <Star className="w-2.5 h-2.5" />
                    <span>{isAr ? 'ستاندرد' : 'STANDARD'}</span>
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

        {/* 9. MORE FROM THIS SECTION */}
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
                  <p className="text-xs text-neutral-600 font-serif leading-relaxed line-clamp-3">
                    {isAr ? story.bodyAr[0] : story.bodyEn[0]}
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
