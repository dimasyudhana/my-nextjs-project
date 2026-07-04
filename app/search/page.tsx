// app/search/page.tsx
import { searchArticles, getCategories } from '@/lib/strapi';
import { ArticleListTemplate } from '@/components/templates/ArticleListTemplate/ArticleListTemplate';
import { StrapiResponse, Article } from '@/types/strapi';

// Memaksa Next.js untuk melakukan rendering dinamis secara real-time / SSR (REQ 4.5)
export const dynamic = 'force-dynamic';

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export const metadata = {
  title: 'Hasil Pencarian Artikel | CMSBlog',
  description: 'Cari artikel menarik di blog kami.',
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q?.trim() || '';
  const currentPage = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;
  
  // Perbaikan: Berikan penegasan tipe data (Type Assertion) atau inisialisasi properti pagination secara eksplisit
  const [categoriesRes, articlesRes] = await Promise.all([
    getCategories(),
    query 
      ? searchArticles(query, { page: currentPage, pageSize: 6 }) 
      : Promise.resolve({ data: [], meta: { pagination: undefined } } as StrapiResponse<Article[]>),
  ]);

  const pageTitle = query ? `Hasil Pencarian untuk: "${query}"` : 'Masukkan kata kunci pencarian';

  return (
    <ArticleListTemplate
      articles={articlesRes.data ?? []}
      categories={categoriesRes.data ?? []}
      pagination={articlesRes.meta?.pagination}
      currentPage={currentPage}
      title={pageTitle}
      paginationBasePath={`/search?q=${encodeURIComponent(query)}`}
    />
  );
}