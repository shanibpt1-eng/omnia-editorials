// Server-side Arabic localization & cached batch translator for dynamic RSS wire feeds

const arCache = new Map<string, string>();

const PUBLISHER_AR_MAP: Record<string, string> = {
  Vogue: 'فوغ',
  'T Magazine (NYT)': 'تي مجازين (نيويورك تايمز)',
  "Harper's Bazaar": 'هاربرز بازار',
  'Robb Report': 'روب ريبورت',
  'Vanity Fair': 'فانيتي فير',
  'Architectural Digest': 'أركيتكتشرال دايجست',
  'The New Yorker': 'ذا نيويوركر',
  Allure: 'ألور',
  Glamour: 'غلامور',
  GQ: 'جي كيو',
  Esquire: 'إسكواير',
  'Town & Country': 'تاون آند كانتري',
  Elle: 'إل',
  'House Beautiful': 'هاوس بيوتيفول',
  Hypebeast: 'هايب بيست',
  'The New York Times Fashion': 'نيويورك تايمز للأزياء',
  'NYTimes Fashion': 'نيويورك تايمز للأزياء',
  'BBC News Culture': 'بي بي سي للثقافة',
  'BBC World News': 'بي بي سي العالمية',
  'The Guardian Fashion': 'الغارديان للأزياء',
  'Guardian Fashion': 'الغارديان للأزياء',
  'The Guardian Culture': 'الغارديان للثقافة',
  'Guardian Culture': 'الغارديان للثقافة',
  'WWD News': 'دبليو دبليو دي',
  'Arabian Business': 'أريبيان بزنس',
  'Luxury Daily': 'لكجري ديلي',
  'CNBC Retail & Luxury': 'سي إن بي سي للفخامة',
  'CNBC Retail': 'سي إن بي سي للتجزئة',
  'Al Jazeera English': 'الجزيرة',
  'Al Jazeera': 'الجزيرة',
  'Omnia Atelier Journal': 'مجلة أتيليه أمنية',
};

const CATEGORY_AR_MAP: Record<string, string> = {
  shopping: 'التسوق',
  style: 'الأسلوب',
  skin: 'العناية بالبشرة',
  fashion: 'الأزياء',
  runway: 'عروض الأزياء',
  'style & design': 'الأسلوب والتصميم',
  'fashion & luxury': 'الأزياء والفخامة',
  'ultra luxury': 'فخامة فائقة',
  'arts & culture': 'الفنون والثقافة',
  'living & design': 'الديكور والتصميم',
  'arts & letters': 'الفنون والآداب',
  beauty: 'الجمال',
  'style & beauty': 'الأسلوب والجمال',
  'menswear & watches': 'الأزياء الرجالية والساعات',
  'menswear & culture': 'الأزياء والثقافة',
  'culture & jewels': 'الثقافة والمجوهرات',
  'runway & style': 'عروض الأزياء',
  'interiors & living': 'الديكور الداخلي',
  'street luxury': 'الفخامة العصرية',
  'global style desk': 'مكتب الأسلوب العالمي',
  'world arts desk': 'قسم الفنون العالمية',
  'global headlines': 'العناوين العالمية',
  'runway report': 'تقرير المنصات',
  'culture dispatch': 'نشرة الثقافة',
  'fashion industry': 'صناعة الأزياء',
  'gcc luxury markets': 'أسواق الفخامة الخليجية',
  'luxury trade wire': 'نشرة تجارة الفخامة',
  'retail markets': 'أسواق التجزئة',
  'international desk': 'القسم الدولي',
  jewelry: 'المجوهرات',
  jewellery: 'المجوهرات',
  watches: 'الساعات',
  lifestyle: 'أسلوب الحياة',
  news: 'الأخبار',
  celebrity: 'المشاهير',
  weddings: 'الأعراس',
  accessories: 'الإكسسوارات',
  trends: 'الصيحات',
  'interior design and furnishings': 'التصميم الداخلي والمفروشات',
};

const MONTH_AR_MAP: Record<string, string> = {
  Jan: 'يناير',
  Feb: 'فبراير',
  Mar: 'مارس',
  Apr: 'أبريل',
  May: 'مايو',
  Jun: 'يونيو',
  Jul: 'يوليو',
  Aug: 'أغسطس',
  Sep: 'سبتمبر',
  Oct: 'أكتوبر',
  Nov: 'نوفمبر',
  Dec: 'ديسمبر',
};

export function localizePublisherAr(name: string): string {
  return PUBLISHER_AR_MAP[name] || name;
}

export function localizeCategoryAr(cat: string): string {
  const key = (cat || '').trim().toLowerCase();
  return CATEGORY_AR_MAP[key] || cat;
}

export function localizeDateAr(dateStr: string): string {
  if (!dateStr) return dateStr;
  return dateStr.replace(
    /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g,
    (m) => MONTH_AR_MAP[m] || m
  );
}

async function callGoogleTranslateBatch(items: string[]): Promise<string[]> {
  if (items.length === 0) return [];
  const normalized = items.map((s) => s.replace(/[\r\n]+/g, ' ').trim());
  const joined = normalized.join('\n');
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(joined)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    clearTimeout(timer);
    if (!res.ok) return items;
    const data = await res.json();
    const translatedFull = Array.isArray(data?.[0])
      ? data[0].map((seg: unknown[]) => (typeof seg?.[0] === 'string' ? seg[0] : '')).join('')
      : '';
    if (!translatedFull) return items;
    const parts = translatedFull.split('\n');
    if (parts.length === items.length) {
      return parts.map((p: string, idx: number) => p.trim() || items[idx]);
    }
    return items;
  } catch {
    return items;
  }
}

export async function translateTextsToArabic(texts: string[]): Promise<string[]> {
  const results = new Array<string>(texts.length);
  const uncachedIndices: number[] = [];
  const uncachedTexts: string[] = [];

  texts.forEach((raw, idx) => {
    const clean = (raw || '').replace(/[\r\n]+/g, ' ').trim();
    if (!clean || !/[A-Za-z]/.test(clean)) {
      results[idx] = raw;
      return;
    }
    const cached = arCache.get(clean);
    if (cached) {
      results[idx] = cached;
      return;
    }
    uncachedIndices.push(idx);
    uncachedTexts.push(clean);
  });

  const chunks: { texts: string[]; indices: number[] }[] = [];
  let cursor = 0;
  while (cursor < uncachedTexts.length) {
    const chunkTexts: string[] = [];
    const chunkIndices: number[] = [];
    let charBudget = 0;
    while (cursor < uncachedTexts.length && chunkTexts.length < 12 && charBudget < 1600) {
      const t = uncachedTexts[cursor];
      chunkTexts.push(t);
      chunkIndices.push(uncachedIndices[cursor]);
      charBudget += t.length + 2;
      cursor += 1;
    }
    chunks.push({ texts: chunkTexts, indices: chunkIndices });
  }

  // Run chunks in parallel batches of 4 for fast response
  for (let i = 0; i < chunks.length; i += 4) {
    const group = chunks.slice(i, i + 4);
    await Promise.all(
      group.map(async (chunk) => {
        const translated = await callGoogleTranslateBatch(chunk.texts);
        translated.forEach((tr, j) => {
          const orig = chunk.texts[j];
          const outIdx = chunk.indices[j];
          arCache.set(orig, tr);
          results[outIdx] = tr;
        });
      })
    );
  }

  return results;
}
