// app/page.tsx
import { getArticles, getCategories } from '@/lib/strapi';
import { HomeTemplate } from '@/components/templates/HomeTemplate/HomeTemplate';

// Memastikan halaman di-generate secara statis dengan revalidasi tiap 60 detik (REQ 4.1, 13.5)
export const revalidate = 60;

export default async function HomePage() {
  // Ambil data secara paralel di server side
  const [articlesRes, categoriesRes] = await Promise.all([
    // Fetch lebih banyak articles untuk mendukung Hero, Carousel, dan Search
    getArticles({ page: 1, pageSize: 20 }),
    getCategories(),
  ]);

  const allArticles = articlesRes.data ?? [];
  const featuredArticles = allArticles.slice(0, 7); // 1 untuk hero + 6 untuk carousel
  const recentArticles = allArticles.slice(0, 6); // Untuk search & filter

  return (
    <HomeTemplate
      featuredArticles={featuredArticles}
      recentArticles={recentArticles}
      categories={categoriesRes.data ?? []}
      pagination={articlesRes.meta?.pagination}
      useModernLayout={true}
    />
  );
}