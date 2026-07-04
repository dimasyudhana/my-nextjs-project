// app/articles/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles, getCategories } from '@/lib/strapi';
import { ArticleDetailTemplate } from '@/components/templates/ArticleDetailTemplate/ArticleDetailTemplate';
import { getStrapiUrl } from '@/lib/strapi';

export const revalidate = 300; // Cache statis bertahan selama 5 menit (REQ 13.5)

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Generate Static Params untuk pra-rendering seluruh artikel di build time (REQ 4.8)
export async function generateStaticParams() {
  const response = await getArticles({ page: 1, pageSize: 100 });
  return (response.data ?? [])
    .filter((article) => article.publishedAt !== null && typeof article.slug === 'string') 
    .map((article) => ({
      slug: article.slug,
    }));
}

// SEO Metadata Generation (REQ 5.1, 5.2, 5.3)
export async function generateMetadata({ params }: ArticleDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = await getArticleBySlug(resolvedParams.slug);

  if (!article || !article.publishedAt) return {};

  const title = article.title;
  // Fallback deskripsi jika null/kosong (REQ 5.2)
  const description = article.description || title; 
  const ogImageUrl = article.cover?.url ? getStrapiUrl(article.cover.url) : undefined;

  return {
    title: `${title} | CMSBlog`,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: article.publishedAt,
      images: ogImageUrl ? [{ url: ogImageUrl, alt: title }] : [],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const resolvedParams = await params;
  const article = await getArticleBySlug(resolvedParams.slug);

  // Lempar ke 404 jika tidak ditemukan atau berstatus draft/null (REQ 4.3, 4.7)
  if (!article || !article.publishedAt) {
    notFound();
  }

  const [categoriesRes, relatedRes] = await Promise.all([
    getCategories(),
    getArticles({ 
      page: 1, 
      pageSize: 2, 
      categorySlug: article.category?.slug ?? undefined 
    }),
  ]);

  // Saring agar artikel yang sedang dibaca tidak muncul di rekomendasi artikel terkait
  const filteredRelated = (relatedRes.data ?? []).filter((item) => item.id !== article.id);

  return (
    <ArticleDetailTemplate
      article={article}
      categories={categoriesRes.data ?? []}
      relatedArticles={filteredRelated}
    />
  );
}