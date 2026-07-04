// hooks/useSearch.ts
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { searchArticles } from '@/lib/strapi';
import { Article, StrapiResponse } from '@/types/strapi';

export const useSearch = (
  query: string,
  page = 1,
  pageSize = 10
): UseQueryResult<StrapiResponse<Article[]>, Error> => {
  const cleanQuery = query.trim();
  // Validasi minimal panjang karakter (REQ 10.2)
  const isSearchEnabled = cleanQuery.length >= 2;

  return useQuery({
    queryKey: ['search', cleanQuery, { page, pageSize }],
    queryFn: async () => {
      // Menggunakan fungsi searchArticles bawaan dari lib/strapi.ts (REQ 2.7)
      return await searchArticles(cleanQuery, { page, pageSize });
    },
    // Mengunci HTTP request jika karakter kurang dari 2 (REQ 10.3)
    enabled: isSearchEnabled,
  });
};