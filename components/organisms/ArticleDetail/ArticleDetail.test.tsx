// components/organisms/ArticleDetail/ArticleDetail.test.tsx
import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ArticleDetail } from './ArticleDetail';
import { Article } from '@/types/strapi';

vi.mock('@/components/atoms/StrapiImage/StrapiImage', () => ({
  StrapiImage: () => <div data-testid="detail-cover">Detail Image</div>,
}));

vi.mock('@/components/molecules/CategoryBadge/CategoryBadge', () => ({
  CategoryBadge: () => <div data-testid="detail-category">Detail Category</div>,
}));

vi.mock('@/components/molecules/AuthorBio/AuthorBio', () => ({
  AuthorBio: () => <div data-testid="detail-author">Author Bio Box</div>,
}));

vi.mock('@/components/blocks/BlockRenderer', () => ({
  BlockRenderer: () => <div data-testid="detail-blocks">Dynamic Content Blocks</div>,
}));

// Perbaikan: Menggunakan 'as unknown as Article' untuk melewati strict type check skema Strapi
const mockFullArticle = {
  id: 12,
  title: 'Artikel Detil Eksklusif',
  slug: 'artikel-detil-eksklusif',
  description: 'Lead sinopsis isi berita utama.',
  publishedAt: '2026-07-04T12:00:00.000Z',
  category: { id: 1, name: 'Sains', slug: 'sains' },
  author: { id: 1, name: 'Dimas Yudhana', bio: 'Developer' },
  cover: { id: 5 },
  blocks: [
    { id: 1, __component: 'shared.rich-text', body: 'Konten teks isi' }
  ],
} as unknown as Article;

describe('ArticleDetail Organism Component', () => {
  test('merender struktur komplit komponen data artikel', () => {
    render(<ArticleDetail article={mockFullArticle} />);
    
    expect(screen.getByRole('heading', { name: 'Artikel Detil Eksklusif' })).toBeInTheDocument();
    expect(screen.getByText('Lead sinopsis isi berita utama.')).toBeInTheDocument();
    
    expect(screen.getByTestId('detail-category')).toBeInTheDocument();
    expect(screen.getByTestId('detail-cover')).toBeInTheDocument();
    expect(screen.getByTestId('detail-author')).toBeInTheDocument();
    expect(screen.getByTestId('detail-blocks')).toBeInTheDocument();
  });

  test('merender tanggal publikasi dalam format lokalisasi bahasa Indonesia', () => {
    render(<ArticleDetail article={mockFullArticle} />);
    
    // 2026-07-04 -> 4 Juli 2026
    expect(screen.getByText(/4 Juli 2026/i)).toBeInTheDocument();
  });
});