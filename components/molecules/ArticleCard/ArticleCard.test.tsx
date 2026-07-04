import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ArticleCard } from './ArticleCard'
import type { Article } from '../../../types/strapi'

// Mock next/link — renders a plain <a> tag in jsdom
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}))

// Mock next/image — renders a plain <img> tag in jsdom
vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; preload?: boolean; sizes?: string }) => {
    const { fill: _fill, preload: _preload, ...rest } = props
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...rest} />
  },
}))

const baseArticle: Article = {
  id: 1,
  documentId: 'abc123',
  title: 'Test Article Title',
  description: 'A short description',
  slug: 'test-article-title',
  cover: null,
  author: {
    id: 1,
    documentId: 'author1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: null,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  category: {
    id: 1,
    documentId: 'cat1',
    name: 'Technology',
    slug: 'technology',
    description: null,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  blocks: [],
  publishedAt: '2024-01-01T00:00:00.000Z',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
}

describe('ArticleCard', () => {
  it('renders title as a link to /articles/{slug}', () => {
    render(<ArticleCard article={baseArticle} />)
    const links = screen.getAllByRole('link', { name: /test article title/i })
    // At least one link with the title text should point to the article URL
    const titleLink = links.find(
      (el) => (el as HTMLAnchorElement).href.includes(`/articles/${baseArticle.slug}`)
    )
    expect(titleLink).toBeTruthy()
  })

  it('does NOT render author when showAuthor={false}', () => {
    render(<ArticleCard article={baseArticle} showAuthor={false} />)
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument()
  })

  it('renders author name when showAuthor={true} (default)', () => {
    render(<ArticleCard article={baseArticle} />)
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

  it('renders placeholder image (via StrapiImage fallback) when cover is null', () => {
    const { container } = render(<ArticleCard article={baseArticle} />)
    // StrapiImage with null image renders the fallback src.
    // The cover image is inside an aria-hidden link, so query via DOM directly.
    const img = container.querySelector('img')
    expect(img).not.toBeNull()
    expect((img as HTMLImageElement).src).toContain('/images/placeholder.jpg')
  })

  it('does NOT render category when showCategory={false}', () => {
    render(<ArticleCard article={baseArticle} showCategory={false} />)
    expect(screen.queryByText('Technology')).not.toBeInTheDocument()
  })
})
