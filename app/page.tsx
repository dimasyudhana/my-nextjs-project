// app/page.tsx
import { getArticles, getCategories } from '@/lib/strapi';
import { HomeTemplate } from '@/components/templates/HomeTemplate/HomeTemplate';

// Memastikan halaman di-generate secara statis dengan revalidasi tiap 60 detik (REQ 4.1, 13.5)
export const revalidate = 60;

export default async function HomePage() {
  // Ambil data secara paralel di server side
  const [featuredRes, recentRes, categoriesRes] = await Promise.all([
    getArticles({ page: 1, pageSize: 4 }), // Mengambil artikel untuk Hero & Sidebar Popular
    getArticles({ page: 1, pageSize: 6 }), // Mengambil artikel terbaru
    getCategories(),
  ]);

  return (
    <HomeTemplate
      featuredArticles={featuredRes.data ?? []}
      recentArticles={recentRes.data ?? []}
      categories={categoriesRes.data ?? []}
      pagination={recentRes.meta?.pagination}
    />
  );
}