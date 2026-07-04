// lib/strapi.ts
// API Client utama — satu-satunya modul yang melakukan request HTTP langsung ke Strapi

import type {
  Article,
  Author,
  Category,
  GetArticlesParams,
  StrapiResponse,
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

  return res.json() as Promise<StrapiResponse<Article[]>>
}

// ---- getArticleBySlug (Requirements 2.4, 2.5) ----

/**
 * Mengambil satu artikel berdasarkan slug via endpoint custom Strapi.
 * Mengembalikan null jika tidak ditemukan (404) atau artikel berstatus draft.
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

  // 1. Ubah tipe menjadi StrapiResponse<Article[]> (karena hasil filter adalah array)
  const json = await res.json() as StrapiResponse<Article[]>;

  // 2. Ambil elemen pertama dari array jika ada, jika tidak kembalikan null
  return json.data && json.data.length > 0 ? json.data[0] : null;
}

// ---- getCategories (Requirement 2.6) ----

/**
 * Mengambil semua kategori yang tersedia.
 */
export async function getCategories(): Promise<StrapiResponse<Category[]>> {
  const url = getStrapiUrl('/api/categories')

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(
      `Failed to fetch categories: ${res.status} ${res.statusText}`
    )
  }

  return res.json() as Promise<StrapiResponse<Category[]>>
}

// ---- getCategoryBySlug ----

/**
 * Mengambil satu kategori berdasarkan slug.
 * Mengembalikan null jika tidak ditemukan.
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

  const json = await res.json() as StrapiResponse<Category[]>
  const categories = json.data

  if (!categories || categories.length === 0) {
    return null
  }

  return categories[0]
}

// ---- getAuthors ----

/**
 * Mengambil semua author yang tersedia.
 */
export async function getAuthors(): Promise<StrapiResponse<Author[]>> {
  const url = `${getStrapiUrl('/api/authors')}?populate[avatar]=true`

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(
      `Failed to fetch authors: ${res.status} ${res.statusText}`
    )
  }

  return res.json() as Promise<StrapiResponse<Author[]>>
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
