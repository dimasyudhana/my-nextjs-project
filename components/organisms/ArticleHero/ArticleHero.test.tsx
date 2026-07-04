// components/organisms/ArticleHero/ArticleHero.test.tsx
import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ArticleHero } from './ArticleHero';
import { Article } from '@/types/strapi';

vi.mock('@/components/atoms/StrapiImage/StrapiImage', () => ({
  StrapiImage: () => <div data-testid="hero-strapi-image">Cover Image</div>,
}));

vi.mock('@/components/molecules/CategoryBadge/CategoryBadge', () => ({
  CategoryBadge: () => <div data-testid="hero-category-badge">Badge</div>,
}));

const mockArticle: Article = {
  id: 10,
  title: 'Judul Utama Artikel Besar',
  slug: 'judul-utama-artikel-besar',
  description: 'Ringkasan deskripsi artikel utama.',
  publishedAt: '2026-07-04T12:00:00.000Z',
  blocks: [],
  cover: { id: 2 },
  category: { id: 1, name: 'Bisnis', slug: 'bisnis' },
} as unknown as Article;

describe('ArticleHero Organism Component', () => {
  test('merender judul, deskripsi, dan elemen gambar cover utama', () => {
    render(<ArticleHero article={mockArticle} />);
    
    expect(screen.getByRole('heading', { name: 'Judul Utama Artikel Besar' })).toBeInTheDocument();
    expect(screen.getByText('Ringkasan deskripsi artikel utama.')).toBeInTheDocument();
    expect(screen.getByTestId('hero-strapi-image')).toBeInTheDocument();
  });

  test('merender elemen remah roti (breadcrumb) secara bawaan (default)', () => {
    render(<ArticleHero article={mockArticle} />);
    
    const breadcrumb = screen.getByRole('navigation', { name: /breadcrumb/i });
    expect(breadcrumb).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  test('menyembunyikan breadcrumb jika parameter showBreadcrumb bernilai false', () => {
    render(<ArticleHero article={mockArticle} showBreadcrumb={false} />);
    
    expect(screen.queryByRole('navigation', { name: /breadcrumb/i })).not.toBeInTheDocument();
  });
});