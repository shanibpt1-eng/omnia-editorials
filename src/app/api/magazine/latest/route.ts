import { NextRequest, NextResponse } from 'next/server';
import { getAggregatedMagazineWire } from '../../../../lib/magazine-wire';
import {
  translateTextsToArabic,
  localizePublisherAr,
  localizeCategoryAr,
  localizeDateAr,
} from '../../../../lib/translate-ar';

export const revalidate = 900;

export async function GET(req: NextRequest) {
  const source = req.nextUrl.searchParams.get('source') || 'all';
  const pillar = req.nextUrl.searchParams.get('pillar') || 'all';
  const channelType = req.nextUrl.searchParams.get('type') || 'all';
  const lang = req.nextUrl.searchParams.get('lang') || 'en';

  const payload = await getAggregatedMagazineWire({ source, pillar, channelType });

  if (lang === 'ar' && Array.isArray(payload.items) && payload.items.length > 0) {
    const titles = payload.items.map((it) => it.title);
    const excerpts = payload.items.map((it) => it.excerpt);
    const [titlesAr, excerptsAr] = await Promise.all([
      translateTextsToArabic(titles),
      translateTextsToArabic(excerpts),
    ]);

    payload.items = payload.items.map((it, idx) => ({
      ...it,
      title: titlesAr[idx] || it.title,
      excerpt: excerptsAr[idx] || it.excerpt,
      publisher: localizePublisherAr(it.publisher),
      category: localizeCategoryAr(it.category),
      publishedDisplay: localizeDateAr(it.publishedDisplay),
    }));
  }

  return NextResponse.json(payload);
}
