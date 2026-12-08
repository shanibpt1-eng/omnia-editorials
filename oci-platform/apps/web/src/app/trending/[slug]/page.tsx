import React from 'react';
import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import { EDITORIAL_ARTICLES } from '../../../data/editorial-feed';
import { EditorialArticle } from '../../../lib/types';
import { SEO_CONFIG, formatIsoDate, getCanonicalUrl } from '../../../lib/seo-config';
import { TrendingArticleClient } from '../../../components/TrendingArticleClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

function resolveArticleServer(slug: string): EditorialArticle | undefined {
  try {
    const publishedPath = path.join(process.cwd(), 'src', 'data', 'published-articles.json');
    if (fs.existsSync(publishedPath)) {
      const diskArticles: EditorialArticle[] = JSON.parse(fs.readFileSync(publishedPath, 'utf-8'));
      const diskMatch = diskArticles.find((a) => a.slug === slug);
      if (diskMatch) return diskMatch;
    }
  } catch {
    // Fallback to static bundle
  }
  return EDITORIAL_ARTICLES.find((a) => a.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = resolveArticleServer(slug);
  const canonicalUrl = getCanonicalUrl(`/trending/${slug}`);

  if (!article) {
    return {
      title: `${slug.replace(/-/g, ' ')} | The Vogue News Trending`,
      description:
        'Editorial jewellery intelligence and trend analysis across Dubai, Abu Dhabi, and the UAE.',
      alternates: { canonical: canonicalUrl },
    };
  }

  const metaTitle = article.seoMeta?.metaTitle || `${article.title} | ${SEO_CONFIG.siteName}`;
  const metaDescription = article.seoMeta?.metaDescription || article.excerpt;
  const coverImageUrl = article.coverImage?.startsWith('http')
    ? article.coverImage
    : `${SEO_CONFIG.siteUrl}${article.coverImage?.startsWith('/') ? '' : '/'}${article.coverImage || '/og-cover.jpg?v=2'}`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: article.seoMeta?.keywords || SEO_CONFIG.keywordClusters.geoLuxuryAccessories,
    alternates: {
      canonical: article.seoMeta?.canonicalUrl || canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: article.seoMeta?.canonicalUrl || canonicalUrl,
      title: metaTitle,
      description: metaDescription,
      publishedTime: formatIsoDate(article.date),
      authors: article.author ? [article.author.name] : ['The Vogue News Editorial Desk'],
      images: [
        {
          url: coverImageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [coverImageUrl],
    },
  };
}

export default async function SingleArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const serverArticle = resolveArticleServer(slug);
  return <TrendingArticleClient slug={slug} initialServerArticle={serverArticle} />;
}
