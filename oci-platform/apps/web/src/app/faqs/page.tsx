'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, ExternalLink, Sparkles, BookOpen } from 'lucide-react';
import { useLuxury } from '../../components/ThemeProvider';
import { OmniaFaq100Section } from '../../components/OmniaFaq100Section';

export default function FaqsPage() {
  const { language } = useLuxury();
  const isAr = language === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#FAF8F4] dark:bg-[#07090E] text-neutral-950 dark:text-white py-8 sm:py-12 px-3 sm:px-6 lg:px-8 transition-colors ${
        isAr ? 'font-arabic text-right' : 'text-left'
      }`}
    >
      <div className="max-w-[1440px] mx-auto space-y-8 sm:space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
          <Link href="/" className="hover:text-gold transition-colors">
            {isAr ? 'الرئيسية' : 'Home'}
          </Link>
          <ChevronRight className="w-3 h-3 rtl:rotate-180 text-gold/70" />
          <Link href="/brands/omnia-stores" className="hover:text-gold transition-colors">
            {isAr ? 'أمنية ستورز' : 'Omnia Stores'}
          </Link>
          <ChevronRight className="w-3 h-3 rtl:rotate-180 text-gold/70" />
          <span className="text-[#8B6508] dark:text-gold font-bold">
            {isAr ? 'موسوعة 100 سؤال وجواب' : '100-FAQ Knowledge Hub'}
          </span>
        </nav>

        {/* Hero Banner */}
        <div className="relative rounded-3xl border border-gold/35 bg-gradient-to-br from-white via-[#FAF6EE] to-[#F3ECE0] dark:from-[#111622] dark:via-[#0D111A] dark:to-[#080A10] p-6 sm:p-10 shadow-2xl overflow-hidden">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-[#8B6508] dark:text-gold text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'المرجع المعتمد ثنائي اللغة • أومنيـا ستورز 2026'
                  : 'VERIFIED BILINGUAL REFERENCE • OMNIA STORES UAE & GCC'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight leading-[1.15]">
              {isAr ? (
                <>
                  الدليل الشامل لأمنية ستورز:{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B6508] via-gold to-amber-500">
                    100 سؤال وجواب موثق
                  </span>
                </>
              ) : (
                <>
                  Omnia Stores Buyer & Gemology Guide:{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B6508] via-gold to-amber-400">
                    100 Bilingual FAQs
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-serif leading-relaxed max-w-3xl">
              {isAr
                ? 'مرجع متكامل يغطي الفضة الإسترلينية عيار 925، طلاء الروديوم المقاوم للتأكسد، الزركون واللؤلؤ، المويسانيتي بشهادة GRA، أطقم العرائس، دليل المقاسات، التوصيل خلال 24 ساعة في الإمارات والخليج، خيارات التقسيط عبر تابي وتمارا، وضمان الـ 6 أشهر.'
                : 'A verified 10-pillar bilingual knowledge base grounded strictly in Omnia Stores specifications: 925 sterling silver purity, rhodium anti-tarnish protection, AAA cubic zirconia & pearls, GRA moissanite certificates, bridal sizing, 24h UAE/GCC courier delivery, Tabby/Tamara payments, and 6-month warranty terms.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://omniastores.com/pages/faq"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold via-amber-400 to-gold text-black font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:brightness-110 transition-all"
              >
                <span>{isAr ? 'صفحة الأسئلة الرسمية على omniastores.com' : 'Official Store FAQ on omniastores.com'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/brands/omnia-stores"
                className="px-5 py-2.5 rounded-xl border border-gold/40 bg-gold/10 text-[#8B6508] dark:text-gold font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-gold/20 transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isAr ? 'ملف أمنية ستورز الموثق' : 'Verified Brand Dossier'}</span>
              </Link>
              <Link
                href="/jewellery-knowledge"
                className="px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-700 dark:text-neutral-300 font-mono text-xs inline-flex items-center gap-1.5 hover:border-gold/50 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>{isAr ? 'مركز المعرفة بالمجوهرات' : 'Gemology Academy'}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive 100-Question Bilingual Section + FAQPage JSON-LD */}
        <OmniaFaq100Section showSchemaTools />
      </div>
    </div>
  );
}
