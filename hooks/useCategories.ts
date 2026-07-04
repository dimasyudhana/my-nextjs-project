// hooks/useCategories.ts
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getCategories } from '@/lib/strapi';
import { Category, StrapiResponse } from '@/types/strapi';

export const useCategories = (): UseQueryResult<StrapiResponse<Category[]>, Error> => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      return await getCategories();
    },
    // Manajemen cache ketat agar tidak memicu HTTP request baru dalam satu sesi (REQ 10.4)
    staleTime: 1000 * 60 * 10,   // Data dianggap segar selama 10 menit
    gcTime: 1000 * 60 * 15,      // Cache disimpan di memori selama 15 menit
    refetchOnWindowFocus: false, // Mematikan auto-fetch saat pindah tab komputer
  });
};