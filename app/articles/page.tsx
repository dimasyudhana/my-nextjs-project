// app/articles/page.tsx
import { Metadata } from 'next';
import { getArticles, getCategories, normalizeData } from '@/lib/strapi';
import { ArticleListTemplate } from '@/components/templates/ArticleListTemplate/ArticleListTemplate';

export const revalidate = 60;

interface ArticlesPageProps {
  searchParams: Promise<{ page?: string }>;
}

// Implementasi metadata dinamis (REQ 5.5)
export async function generateMetadata({ searchParams }: ArticlesPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;
  return {
    title: `Daftar Artikel - Halaman ${page}`,
    description: 'Jelajahi kumpulan tulisan, tutorial, dan artikel bermanfaat kami.',
  };
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;
  const pageSize = 8;

  const [articlesRes, categoriesRes] = await Promise.all([
    getArticles({ page: currentPage, pageSize }),
    getCategories(),
  ]);

  return (
    <ArticleListTemplate
      articles={articlesRes.data ?? []}
      categories={categoriesRes.data ?? []}
      pagination={articlesRes.meta?.pagination}
      currentPage={currentPage}
      title="Semua Artikel"
      paginationBasePath="/articles"
    />
  );
}
