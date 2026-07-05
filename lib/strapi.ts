// lib/strapi.ts
// API Client utama — satu-satunya modul yang melakukan request HTTP langsung ke Strapi

import type {
  Article,
  Author,
  Category,
  GetArticlesParams,
  StrapiResponse,
  StrapiMeta,
} from '@/types/strapi'

// ---- Environment check (Requirement 1.1, 1.2) ----

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL

if (!STRAPI_URL) {
  throw new Error(
    'NEXT_PUBLIC_STRAPI_URL is not defined. Add it to .env.local'
  )
}

export function normalizeData<T>(item: { id: number; attributes: T }): T & { id: number } {
  return {
    id: item.id,
    ...item.attributes,
  };
}

/**
 * Recursively normalize nested Strapi data structures.
 * Handles:
 * - { data: { id, attributes } } → { id, ...attributes }
 * - { data: [{ id, attributes }, ...] } → [{ id, ...attributes }, ...]
 * - { data: null } → null
 */
function normalizeNestedData(value: unknown): unknown {
  // Handle { data: ... } wrapper
  if (value && typeof value === 'object' && 'data' in value) {
    const dataValue = (value as Record<string, unknown>).data;
    
    // Handle { data: null }
    if (dataValue === null) {
      return null;
    }
    
    // Handle { data: [...] } - array of items
    if (Array.isArray(dataValue)) {
      return dataValue.map(item => normalizeNestedData(item));
    }
    
    // Handle { data: { id, attributes } } - single item
    if (dataValue && typeof dataValue === 'object' && 'id' in dataValue && 'attributes' in dataValue) {
      const item = dataValue as { id: number; attributes: Record<string, unknown> };
      const normalized = normalizeData(item);
      // Recursively normalize nested properties
      Object.keys(normalized).forEach(key => {
        (normalized as Record<string, unknown>)[key] = normalizeNestedData((normalized as Record<string, unknown>)[key]);
      });
      return normalized;
    }
    
    // If data is just a value, recursively normalize it
    return normalizeNestedData(dataValue);
  }
  
  // Handle direct { id, attributes } structure
  if (value && typeof value === 'object' && 'id' in value && 'attributes' in value && !('data' in value)) {
    const item = value as { id: number; attributes: Record<string, unknown> };
    const normalized = normalizeData(item);
    // Recursively normalize nested properties
    Object.keys(normalized).forEach(key => {
      (normalized as Record<string, unknown>)[key] = normalizeNestedData((normalized as Record<string, unknown>)[key]);
    });
    return normalized;
  }
  
  // Return value as-is for primitives and other objects
  return value;
}

// ---- URL helper (Requirement 1.1) ----

/**
 * Mengembalikan base URL Strapi + path opsional.
 * Contoh: getStrapiUrl('/uploads/file.jpg') → 'http://localhost:1337/uploads/file.jpg'
 */
export function getStrapiUrl(path?: string): string {
  const base = STRAPI_URL as string
  if (!path) return base
  // Pastikan tidak ada double slash di antara base dan path
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${cleanBase}${cleanPath}`
}

// ---- Shared populate params untuk artikel (Requirement 2.4) ----

const ARTICLE_POPULATE = [
  'populate[author][populate]=avatar',
  'populate[category]=true',
  'populate[cover]=true',
  'populate[blocks][populate]=file,files',
].join('&')

// ---- getArticles (Requirements 2.1, 2.2, 2.3) ----

/**
 * Mengambil daftar artikel dari Strapi dengan parameter pagination, filter kategori, dan search.
 * Menormalisasi data sehingga id dan attributes digabung menjadi satu object.
 */
export async function getArticles(
  params?: GetArticlesParams
): Promise<StrapiResponse<Article[]>> {
  const searchParams = new URLSearchParams()

  // Pagination (Requirement 2.1)
  if (params?.page !== undefined) {
    searchParams.set('pagination[page]', String(params.page))
  }
  if (params?.pageSize !== undefined) {
    searchParams.set('pagination[pageSize]', String(params.pageSize))
  }

  // Filter kategori (Requirement 2.2)
  if (params?.categorySlug) {
    searchParams.set('filters[category][slug][$eq]', params.categorySlug)
  }

  // Filter search case-insensitive (Requirement 2.3)
  if (params?.search) {
    searchParams.set('filters[title][$containsi]', params.search)
  }

  const qs = searchParams.toString()
  const url = `${getStrapiUrl('/api/articles')}?${ARTICLE_POPULATE}${qs ? `&${qs}` : ''}`

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(`Failed to fetch articles: ${res.status} ${res.statusText}`)
  }

  const rawJson: { data: Array<{ id: number; attributes: Record<string, unknown> }>; meta: StrapiMeta } = await res.json()
  
  // Normalisasi data recursively: gabung id dengan attributes dan handle nested structures
  const normalizedData: Article[] = (rawJson.data || []).map(item => normalizeNestedData(item) as unknown as Article)
  
  return {
    data: normalizedData,
    meta: rawJson.meta,
  }
}

// ---- getArticleBySlug (Requirements 2.4, 2.5) ----

/**
 * Mengambil satu artikel berdasarkan slug via endpoint custom Strapi.
 * Mengembalikan null jika tidak ditemukan (404) atau artikel berstatus draft.
 * Menormalisasi data sehingga id dan attributes digabung.
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const url = `${getStrapiUrl('/api/articles')}?filters[slug][$eq]=${encodeURIComponent(slug)}&${ARTICLE_POPULATE}`;

  const res = await fetch(url)

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(
      `Failed to fetch article by slug "${slug}": ${res.status} ${res.statusText}`
    )
  }

  const rawJson = await res.json();
  const articles = rawJson.data || []

  if (!articles || articles.length === 0) {
    return null;
  }
  
  return normalizeNestedData(articles[0]) as unknown as Article;
}

// ---- getCategories (Requirement 2.6) ----

/**
 * Mengambil semua kategori yang tersedia.
 * Menormalisasi data sehingga id dan attributes digabung.
 */
export async function getCategories(): Promise<StrapiResponse<Category[]>> {
  const url = getStrapiUrl('/api/categories')

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(
      `Failed to fetch categories: ${res.status} ${res.statusText}`
    )
  }

  const rawJson: { data: Array<{ id: number; attributes: Record<string, unknown> }>; meta: StrapiMeta } = await res.json()
  
  // Normalisasi data recursively: gabung id dengan attributes dan handle nested structures
  const normalizedData: Category[] = (rawJson.data || []).map(item => normalizeNestedData(item) as unknown as Category)
  
  return {
    data: normalizedData,
    meta: rawJson.meta,
  }
}

// ---- getCategoryBySlug ----

/**
 * Mengambil satu kategori berdasarkan slug.
 * Mengembalikan null jika tidak ditemukan.
 * Menormalisasi data sebelum mengembalikan.
 */
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const searchParams = new URLSearchParams()
  searchParams.set('filters[slug][$eq]', slug)

  const url = `${getStrapiUrl('/api/categories')}?${searchParams.toString()}`

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(
      `Failed to fetch category by slug "${slug}": ${res.status} ${res.statusText}`
    )
  }

  const rawJson = await res.json()
  const categories = rawJson.data || []

  if (!categories || categories.length === 0) {
    return null
  }

  return normalizeNestedData(categories[0]) as unknown as Category
}

// ---- getAuthors ----

/**
 * Mengambil semua author yang tersedia.
 * Menormalisasi data sehingga id dan attributes digabung.
 */
export async function getAuthors(): Promise<StrapiResponse<Author[]>> {
  const url = `${getStrapiUrl('/api/authors')}?populate[avatar]=true`

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(
      `Failed to fetch authors: ${res.status} ${res.statusText}`
    )
  }

  const rawJson: { data: Array<{ id: number; attributes: Record<string, unknown> }>; meta: StrapiMeta } = await res.json()
  
  // Normalisasi data recursively: gabung id dengan attributes dan handle nested structures
  const normalizedData: Author[] = (rawJson.data || []).map(item => normalizeNestedData(item) as unknown as Author)
  
  return {
    data: normalizedData,
    meta: rawJson.meta,
  }
}

// ---- searchArticles (Requirement 2.7) ----

/**
 * Mencari artikel berdasarkan query string di field title (case-insensitive).
 * Mendukung pagination opsional.
 */
export async function searchArticles(
  query: string,
  params?: Pick<GetArticlesParams, 'page' | 'pageSize'>
): Promise<StrapiResponse<Article[]>> {
  return getArticles({
    search: query,
    page: params?.page,
    pageSize: params?.pageSize,
  })
}
