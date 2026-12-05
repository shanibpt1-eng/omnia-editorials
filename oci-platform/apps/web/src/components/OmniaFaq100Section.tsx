'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ExternalLink,
  Code2,
  Check,
  Languages,
  Sparkles,
} from 'lucide-react';
import { useLuxury } from './ThemeProvider';
import {
  OMNIA_100_FAQS,
  OMNIA_100_FAQ_CATEGORIES,
  buildOmniaFaqSchema,
} from '../data/omnia-100-faqs';

interface OmniaFaq100SectionProps {
  /** Force dark-surface card colors when embedded inside a dark-only page like /brands/[slug] */
  forceDarkSurface?: boolean;
  /** Show JSON-LD copy buttons for SEO/Shopify team export */
  showSchemaTools?: boolean;
  /** Default selected category ('ALL' or a category id) */
  defaultCategory?: string;
}

export function OmniaFaq100Section({
  forceDarkSurface = false,
  showSchemaTools = false,
  defaultCategory = 'ALL',
}: OmniaFaq100SectionProps) {
  const { language } = useLuxury();
  const isAr = language === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<number[]>([1]);
  const [showDualLanguage, setShowDualLanguage] = useState<boolean>(false);
  const [copiedLang, setCopiedLang] = useState<'en' | 'ar' | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OMNIA_100_FAQS.filter((item) => {
      const matchCat = selectedCategory === 'ALL' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        String(item.id) === q ||
        `q${item.id}` === q ||
        item.category.toLowerCase().includes(q) ||
        item.categoryAr.includes(q) ||
        item.questionEn.toLowerCase().includes(q) ||
        item.answerEn.toLowerCase().includes(q) ||
        item.questionAr.includes(q) ||
        item.answerAr.includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeSchema = useMemo(
    () => buildOmniaFaqSchema(isAr ? 'ar' : 'en'),
    [isAr]
  );

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    setOpenIds(filteredFaqs.map((f) => f.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  const handleCopySchema = (lang: 'en' | 'ar') => {
    const json = JSON.stringify(buildOmniaFaqSchema(lang), null, 2);
    navigator.clipboard?.writeText(json);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 2200);
  };

  // Surface token helpers to blend naturally on both dark-only and theme-adaptive routes
  const sectionShell = forceDarkSurface
    ? 'p-6 sm:p-8 lg:p-10 rounded-3xl bg-neutral-900/85 border border-gold/30 text-white'
    : 'p-5 sm:p-8 lg:p-10 rounded-3xl bg-white dark:bg-[#0D111A] border border-neutral-200 dark:border-gold/30 text-neutral-950 dark:text-white shadow-xl';

  const inputSurface = forceDarkSurface
    ? 'bg-black/70 border-white/15 text-white placeholder-neutral-400'
    : 'bg-neutral-50 dark:bg-black/60 border-neutral-300 dark:border-white/15 text-neutral-950 dark:text-white placeholder-neutral-500';

  const cardSurface = forceDarkSurface
    ? 'bg-black/60 border-white/10 hover:border-gold/50'
    : 'bg-neutral-50/70 dark:bg-black/55 border-neutral-200 dark:border-white/10 hover:border-gold/50';

  const mutedText = forceDarkSurface
    ? 'text-neutral-300'
    : 'text-neutral-600 dark:text-neutral-300';

  return (
    <section
      id="omnia-100-faq"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`${sectionShell} space-y-6 ${isAr ? 'font-arabic text-right' : 'text-left'}`}
    >
      {/* Structured FAQPage JSON-LD for Google Rich Snippets & AI Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(activeSchema) }}
      />

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-gold/20 pb-5">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-[11px] font-mono font-bold uppercase tracking-wider text-[#8B6508] dark:text-gold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? 'الموسوعة الموثقة: 100 سؤال وجواب (EN + AR)'
                : 'OMNIA STORES VERIFIED ENCYCLOPEDIA • 100 BILINGUAL FAQS'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
            {isAr
              ? 'الأسئلة الشائعة الشاملة حول الفضة 925 والمويسانيت والشحن والضمان'
              : '100 Verified Questions: 925 Silver, GRA Moissanite, Sizing, GCC Shipping & Warranty'}
          </h2>
          <p className={`text-xs sm:text-sm font-serif leading-relaxed ${mutedText}`}>
            {isAr
              ? 'مئة إجابة دقيقة ومطابقة تماماً لبيانات متجر omniastores.com، مقسمة عبر 10 محاور رئيسية مع روابط مباشرة للتشكيلات ومعايير Schema.org FAQPage.'
              : '100 non-duplicate, factual answers across 10 buyer & AI-search pillars—grounded directly in Omnia Stores material standards, GRA/925 certification, Tabby/Tamara payments, 24h UAE courier SLAs, and 6-month warranty terms.'}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowDualLanguage((v) => !v)}
            className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold border transition-all flex items-center gap-1.5 ${
              showDualLanguage
                ? 'bg-gold text-black border-gold'
                : forceDarkSurface
                ? 'bg-black/60 text-neutral-200 border-white/15 hover:border-gold/50'
                : 'bg-neutral-100 dark:bg-black/60 text-neutral-700 dark:text-neutral-200 border-neutral-300 dark:border-white/15 hover:border-gold/50'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{showDualLanguage ? 'EN + AR Dual: ON' : 'Show EN + AR'}</span>
          </button>

          {showSchemaTools && (
            <>
              <button
                type="button"
                onClick={() => handleCopySchema('en')}
                className="px-3 py-2 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-gold via-amber-400 to-gold text-black hover:brightness-110 transition-all flex items-center gap-1.5 shadow-sm"
              >
                {copiedLang === 'en' ? <Check className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
                <span>{copiedLang === 'en' ? 'EN Schema Copied' : 'Copy EN JSON-LD'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopySchema('ar')}
                className="px-3 py-2 rounded-xl text-xs font-mono font-bold bg-black/80 text-gold border border-gold/40 hover:bg-gold hover:text-black transition-all flex items-center gap-1.5"
              >
                {copiedLang === 'ar' ? <Check className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
                <span>{copiedLang === 'ar' ? 'AR Schema Copied' : 'Copy AR JSON-LD'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Search & Expand Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xl">
          <Search
            className={`w-4 h-4 text-gold absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              isAr ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحثي في 100 سؤال: فضة 925، مويسانيت GRA، تابي، مقاس 16، شحن دبي...'
                : 'Search 100 FAQs: 925 silver, rhodium, GRA moissanite, Tabby, 16 cm, warranty...'
            }
            className={`w-full py-2.5 rounded-xl border text-xs sm:text-sm focus:border-gold focus:outline-none transition-colors ${inputSurface} ${
              isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
            }`}
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 text-xs font-mono">
          <span className={mutedText}>
            {isAr
              ? `عرض ${filteredFaqs.length} من ${OMNIA_100_FAQS.length}`
              : `Showing ${filteredFaqs.length} / ${OMNIA_100_FAQS.length}`}
          </span>
          <button
            type="button"
            onClick={expandAllVisible}
            className="px-2.5 py-1.5 rounded-lg border border-gold/30 text-[#8B6508] dark:text-gold hover:bg-gold/15 transition-colors"
          >
            {isAr ? 'توسيع الكل' : 'Expand All'}
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className={`px-2.5 py-1.5 rounded-lg border transition-colors ${
              forceDarkSurface
                ? 'border-white/15 text-neutral-300 hover:text-white'
                : 'border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
            }`}
          >
            {isAr ? 'طي الكل' : 'Collapse'}
          </button>
        </div>
      </div>

      {/* 10 Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
            selectedCategory === 'ALL'
              ? 'bg-gold text-black shadow-md'
              : forceDarkSurface
              ? 'bg-black/60 text-neutral-300 border border-white/10 hover:border-gold/40'
              : 'bg-neutral-100 dark:bg-black/50 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-white/10 hover:border-gold/40'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span>{isAr ? 'جميع المحاور (100)' : 'All Pillars (100)'}</span>
        </button>

        {OMNIA_100_FAQ_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-gold text-black font-bold shadow-md'
                  : forceDarkSurface
                  ? 'bg-black/60 text-neutral-300 border border-white/10 hover:border-gold/40'
                  : 'bg-neutral-100 dark:bg-black/50 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-white/10 hover:border-gold/40'
              }`}
            >
              <span>{isAr ? cat.labelAr : cat.labelEn}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-black/20 text-black' : 'bg-gold/15 text-[#8B6508] dark:text-gold'
                }`}
              >
                10
              </span>
            </button>
          );
        })}
      </div>

      {/* Accordion Grid */}
      {filteredFaqs.length === 0 ? (
        <div className="p-8 rounded-2xl border border-dashed border-gold/30 text-center space-y-2">
          <p className="text-sm font-serif">
            {isAr
              ? 'لم يتم العثور على أسئلة مطابقة لبحثك.'
              : 'No matching questions found for your search filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className="text-xs font-mono text-gold underline"
          >
            {isAr ? 'إعادة ضبط الفلتر' : 'Reset search & filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            const isInternalTarget = faq.targetUrl.startsWith('https://thevoguenews.com');
            const internalPath = isInternalTarget
              ? faq.targetUrl.replace('https://thevoguenews.com', '') || '/'
              : '';

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all overflow-hidden ${cardSurface}`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className={`w-full p-4 sm:p-5 flex items-start justify-between gap-3 transition-colors ${
                    isAr ? 'text-right' : 'text-left'
                  } ${isOpen ? 'bg-gold/10 dark:bg-gold/10' : ''}`}
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-gold/20 text-[#8B6508] dark:text-gold font-mono text-[10px] font-bold">
                        Q{String(faq.id).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 truncate">
                        {isAr ? faq.categoryAr : faq.category}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-serif font-bold leading-snug">
                      {isAr ? faq.questionAr : faq.questionEn}
                    </h3>
                  </div>

                  <span className="pt-1 shrink-0 text-gold">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-gold/20 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <p className={`text-xs sm:text-sm leading-relaxed font-serif ${mutedText}`}>
                        {isAr ? faq.answerAr : faq.answerEn}
                      </p>
                    </div>

                    {showDualLanguage && (
                      <div
                        dir={isAr ? 'ltr' : 'rtl'}
                        className={`p-3 rounded-xl border border-gold/20 space-y-1 ${
                          forceDarkSurface ? 'bg-black/50' : 'bg-white/80 dark:bg-black/40'
                        } ${isAr ? 'text-left font-sans' : 'text-right font-arabic'}`}
                      >
                        <p className="text-xs font-bold text-gold">
                          {isAr ? faq.questionEn : faq.questionAr}
                        </p>
                        <p className={`text-xs leading-relaxed ${mutedText}`}>
                          {isAr ? faq.answerEn : faq.answerAr}
                        </p>
                      </div>
                    )}

                    <div className="pt-2 border-t border-gold/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-neutral-500 truncate max-w-[230px] sm:max-w-xs">
                        {faq.targetUrl.replace('https://', '')}
                      </span>

                      {isInternalTarget ? (
                        <Link
                          href={internalPath}
                          className="inline-flex items-center gap-1 font-bold text-[#8B6508] dark:text-gold hover:underline"
                        >
                          <span>{isAr ? 'عرض الملف الموثق' : 'Open Brand Dossier'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      ) : (
                        <a
                          href={faq.targetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#8B6508] dark:text-gold hover:underline"
                        >
                          <span>{isAr ? 'تصفح القسم في المتجر' : 'Shop Collection'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
