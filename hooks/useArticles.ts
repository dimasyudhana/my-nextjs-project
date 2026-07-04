// hooks/useArticles.ts
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getArticles } from '@/lib/strapi';
import { Article, GetArticlesParams, StrapiResponse } from '@/types/strapi';

export const useArticles = (
  params: GetArticlesParams = {}
): UseQueryResult<StrapiResponse<Article[]>, Error> => {
  const { page = 1, pageSize = 9, categorySlug, search } = params;

  return useQuery({
    // Menyusun queryKey dinamis berbasis parameter (REQ 10.1, 10.5)
    queryKey: ['articles', { page, pageSize, categorySlug, search }],
    queryFn: async () => {
      // Langsung melemparkan objek params ke getArticles sesuai struktur rata lib/strapi.ts
      return await getArticles({
        page,
        pageSize,
        categorySlug,
        search,
      });
    },
  });
};