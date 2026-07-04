// app/category/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getCategories, getArticles } from '@/lib/strapi';
import { CategoryTemplate } from '@/components/templates/CategoryTemplate/CategoryTemplate';

export const revalidate = 120; // Revalidate setiap 2 menit (REQ 13.5)

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const response = await getCategories();
  return (response.data ?? []).map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = await getCategoryBySlug(resolvedParams.slug);
  if (!category) return {};

  return {
    title: `Kategori: ${category.name} | CMSBlog`,
    description: `Kumpulan artikel edukatif seputar topik ${category.name}.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const category = await getCategoryBySlug(resolvedParams.slug);
  if (!category) {
    notFound(); // Lempar ke 404 jika slug kategori tidak valid (REQ 4.9)
  }

  const currentPage = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;
  const pageSize = 6;

  const [articlesRes, categoriesRes] = await Promise.all([
    getArticles({ page: currentPage, pageSize, categorySlug: category.slug }),
    getCategories(),
  ]);

  return (
    <CategoryTemplate
      category={category}
      articles={articlesRes.data ?? []}
      categories={categoriesRes.data ?? []}
      pagination={articlesRes.meta?.pagination}
      currentPage={currentPage}
    />
  );
}