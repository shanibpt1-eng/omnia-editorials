// lib/affiliateEngine.ts

export interface LinkGeneratorParams {
  baseUrl: string;
  partnerId?: string;
  source?: string;
  medium?: string;
}

/**
 * 1. Programmatic URL Generator for Product Cards & UI Buttons
 */
export function generateAffiliateUrl({
  baseUrl,
  partnerId = "omnia_gcc",
  source = "editorial_hub",
  medium = "affiliate",
}: LinkGeneratorParams): string {
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("utm_source", source);
    url.searchParams.set("utm_medium", medium);
    url.searchParams.set("ref", partnerId);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * 2. Keyword Mapping Registry for Automatic Article Parsing
 */
export const GCC_KEYWORD_MAP: Record<string, string> = {
  // Standardized GEO Dubai/UAE Luxury Accessory Entities
  "bridal sets": "https://omniastores.com/collections/bridal-sets",
  "Bridal Sets": "https://omniastores.com/collections/bridal-sets",
  "bridal suites": "https://omniastores.com/collections/bridal-collection",
  "golden sets": "https://omniastores.com/collections/golden-sets",
  "Gold Necklace": "https://omniastores.com/collections/golden-sets",
  "925 Sterling Silver": "https://omniastores.com/collections/silver-sets",
  "925 silver": "https://omniastores.com/collections/silver-sets",
  "moissanite": "https://omniastores.com/collections/moissanite",
  "lab-crafted": "https://omniastores.com/collections/moissanite",
  "clip earrings": "https://omniastores.com/collections/clip-earrings",
  "statement earrings": "https://omniastores.com/collections/earrings",
  "chandelier earrings": "https://omniastores.com/collections/earrings",
  "brooches": "https://omniastores.com/collections/brooches",
  "Omnia Brooches": "https://omniastores.com/collections/omnia-brooches",
  "pearl stacking": "https://omniastores.com/collections/pearl-sets",
  "Pearl Jewellery": "https://omniastores.com/collections/pearl-sets",
  "pearl suites": "https://omniastores.com/collections/pearl-sets",
  "Simulated Diamonds": "https://omniastores.com/collections/simulated-diamonds",
  "Tennis Bracelets": "https://omniastores.com/collections/tennis-collection",
  "tennis jewellery": "https://omniastores.com/collections/tennis-bracelet",
  "Chokers Collection": "https://omniastores.com/collections/chokers-collection",
  "royal chokers": "https://omniastores.com/collections/chokers-collection",
  "layered necklaces": "https://omniastores.com/collections/necklaces",
  "Long Chain Sets": "https://omniastores.com/collections/long-chain-sets",
  "Hair Accessories": "https://omniastores.com/collections/hair-accessories",
  "Dubai Luxury Retail": "https://omniastores.com/trending",
  "High Jewelry": "https://omniastores.com/collections/all",
};

/**
 * 3. Automated News Article Text Parser
 * Converts matching keywords in news text into SEO-compliant affiliate links.
 */
export function autoInjectAffiliateLinks(
  contentHtml: string,
  sourceName: string = "news_feed"
): string {
  if (!contentHtml) return "";
  let parsedContent = contentHtml;

  // Track already linked keywords in this text to avoid over-linking
  const linkedKeywords = new Set<string>();

  Object.entries(GCC_KEYWORD_MAP).forEach(([keyword, rawUrl]) => {
    const lowerKey = keyword.toLowerCase();
    if (linkedKeywords.has(lowerKey)) return;

    const trackedUrl = generateAffiliateUrl({
      baseUrl: rawUrl,
      source: sourceName.toLowerCase().replace(/\s+/g, "_"),
      medium: "automated_article_link",
    });

    // Replace first occurrence outside of existing HTML tags/anchors
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?<!<[^>]*)\\b(${escapedKeyword})\\b(?![^<]*<\\/a>)`, "i");

    if (regex.test(parsedContent)) {
      parsedContent = parsedContent.replace(
        regex,
        `<a href="${trackedUrl}" target="_blank" rel="nofollow sponsored" class="text-[#D4AF37] font-semibold underline decoration-[#D4AF37]/40 hover:decoration-[#D4AF37] transition-all">$1</a>`
      );
      linkedKeywords.add(lowerKey);
    }
  });

  return parsedContent;
}
