// hooks/useArticle.ts
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getArticleBySlug } from '@/lib/strapi';
import { Article } from '@/types/strapi';

// Return type diubah menjadi Article | null sesuai tanda tangan fungsi getArticleBySlug
export const useArticle = (
  slug: string
): UseQueryResult<Article | null, Error> => {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: async () => {
      if (!slug) throw new Error('Slug is required to fetch article details');
      return await getArticleBySlug(slug);
    },
    enabled: !!slug, // Proteksi agar tidak melakukan request jika slug kosong
  });
};