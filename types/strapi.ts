// types/strapi.ts
// TypeScript interfaces for Strapi CMS REST API responses

// ---- Helper type untuk relasi Strapi (data wrapper) ----
export interface StrapiDataWrapper<T> {
  data: T | null
}

export interface StrapiDataArrayWrapper<T> {
  data: T[]
}

// ---- Generic Response Wrapper ----

export interface StrapiResponse<T> {
  data: T
  meta: StrapiMeta
}

export interface StrapiMeta {
  pagination?: StrapiPagination
}

export interface StrapiPagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}

// ---- Media ----

export interface ImageFormat {
  name: string
  hash: string
  ext: string
  mime: string
  path: string | null
  width: number
  height: number
  size: number
  url: string
}

export interface MediaFile {
  id: number
  documentId: string
  name: string
  alternativeText: string | null
  caption: string | null
  width: number | null
  height: number | null
  formats: {
    thumbnail?: ImageFormat
    small?: ImageFormat
    medium?: ImageFormat
    large?: ImageFormat
  }
  hash: string
  ext: string
  mime: string
  size: number
  url: string // Relative: /uploads/filename.jpg
  previewUrl: string | null
  provider: string
  createdAt: string
  updatedAt: string
}

// ---- Author ----

/**
 * Normalized Author (setelah melewati normalizeData)
 */
export interface Author {
  id: number
  documentId: string
  name: string
  email: string
  avatar: MediaFile | null
  createdAt: string
  updatedAt: string
}

/**
 * Raw Author dari Strapi API (format sebelum normalisasi)
 */
export interface RawStrapiAuthor {
  id: number
  attributes: {
    documentId: string
    name: string
    email: string
    avatar: StrapiDataWrapper<{ id: number; attributes: Omit<MediaFile, 'id'> }>
    createdAt: string
    updatedAt: string
  }
}

// ---- Category ----

/**
 * Normalized Category (setelah melewati normalizeData)
 */
export interface Category {
  id: number
  documentId: string
  name: string
  slug: string
  description: string | null
  createdAt: string
  updatedAt: string
}

/**
 * Raw Category dari Strapi API (format sebelum normalisasi)
 */
export interface RawStrapiCategory {
  id: number
  attributes: {
    documentId: string
    name: string
    slug: string
    description: string | null
    createdAt: string
    updatedAt: string
  }
}

// ---- Blocks (Dynamic Zone) ----

/**
 * Normalized Block types (setelah melewati normalizeData pada parent)
 */
export interface RichTextBlock {
  __component: 'shared.rich-text'
  id: number
  body: string // Markdown / HTML dari Strapi
}

export interface MediaBlock {
  __component: 'shared.media'
  id: number
  file: MediaFile
}

export interface QuoteBlock {
  __component: 'shared.quote'
  id: number
  title: string
  body: string
}

export interface SliderBlock {
  __component: 'shared.slider'
  id: number
  files: MediaFile[]
}

export type Block = RichTextBlock | MediaBlock | QuoteBlock | SliderBlock

/**
 * Raw Block types dari Strapi API (sebelum normalisasi)
 * File/files dalam blocks bisa berupa { data: {...} } atau array dengan struktur Strapi
 */
export interface RawStrapiMediaBlock {
  __component: 'shared.media'
  id: number
  file: StrapiDataWrapper<{ id: number; attributes: Omit<MediaFile, 'id'> }>
}

export interface RawStrapiSliderBlock {
  __component: 'shared.slider'
  id: number
  files: StrapiDataArrayWrapper<{ id: number; attributes: Omit<MediaFile, 'id'> }>
}

export type RawStrapiBlock = RichTextBlock | RawStrapiMediaBlock | QuoteBlock | RawStrapiSliderBlock

// ---- Article ----

/**
 * Normalized Article (setelah melewati normalizeData)
 * Digunakan setelah api.ts functions normalisasi data
 */
export interface Article {
  id: number
  documentId: string
  title: string
  description: string | null // max 80 chars
  slug: string
  cover: MediaFile | null
  author: Author | null
  category: Category | null
  blocks: Block[]
  publishedAt: string | null // null = draft, ISO string = published
  createdAt: string
  updatedAt: string
}

/**
 * Raw Article dari Strapi API (format sebelum normalisasi)
 * Relasi (author, category, cover, blocks) memiliki struktur { data: ... }
 */
export interface RawStrapiArticle {
  id: number
  attributes: {
    documentId: string
    title: string
    description: string | null
    slug: string
    cover: StrapiDataWrapper<{ id: number; attributes: Omit<MediaFile, 'id'> }>
    author: StrapiDataWrapper<{ id: number; attributes: Omit<Author, 'id'> }>
    category: StrapiDataWrapper<{ id: number; attributes: Omit<Category, 'id'> }>
    blocks: RawStrapiBlock[]
    publishedAt: string | null
    createdAt: string
    updatedAt: string
  }
}

// ---- API Params ----

export interface GetArticlesParams {
  page?: number
  pageSize?: number
  categorySlug?: string
  search?: string
}

export interface GetArticleBySlugParams {
  slug: string
}
