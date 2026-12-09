import { NextRequest, NextResponse } from 'next/server';
import {
  translateTextsToArabic,
  localizePublisherAr,
  localizeCategoryAr,
  localizeDateAr,
} from '../../../lib/translate-ar';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const texts: string[] = Array.isArray(body?.texts) ? body.texts : [];
    const publisher = typeof body?.publisher === 'string' ? localizePublisherAr(body.publisher) : undefined;
    const category = typeof body?.category === 'string' ? localizeCategoryAr(body.category) : undefined;
    const date = typeof body?.date === 'string' ? localizeDateAr(body.date) : undefined;

    const translated = await translateTextsToArabic(texts);
    return NextResponse.json({
      success: true,
      translated,
      publisher,
      category,
      date,
    });
  } catch {
    return NextResponse.json({ success: false, translated: [] }, { status: 400 });
  }
}
