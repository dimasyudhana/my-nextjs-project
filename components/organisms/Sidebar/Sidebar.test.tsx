// components/organisms/Sidebar/Sidebar.test.tsx
import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Sidebar } from './Sidebar';
import { Category, Article } from '@/types/strapi';

vi.mock('@/components/molecules/CategoryBadge/CategoryBadge', () => ({
  CategoryBadge: ({ category }: { category: Category }) => (
    <div data-testid="mock-category-badge">{category.name}</div>
  ),
}));

vi.mock('@/components/atoms/StrapiImage/StrapiImage', () => ({
  StrapiImage: () => <div data-testid="mock-strapi-image">Mock Image</div>,
}));

const mockCategories = [
  { id: 1, name: 'Edukasi', slug: 'edukasi' },
] as Category[];

// Menggunakan type casting 'as Article[]' untuk meredam strict type check Strapi schema
const mockPopularArticles = [
  {
    id: 99,
    title: 'Artikel Paling Populer Hari Ini',
    slug: 'artikel-populer',
    description: 'Pop desk',
    publishedAt: '2026-07-04T12:00:00.000Z',
    blocks: [],
    cover: { id: 1, url: '/test.jpg', alternativeText: 'Test' },
    category: { id: 1, name: 'Edukasi', slug: 'edukasi' },
  },
] as unknown as Article[];

describe('Sidebar Organism Component', () => {
  test('merender daftar kategori menggunakan komponen CategoryBadge', () => {
    render(<Sidebar categories={mockCategories} />);
    
    expect(screen.getByText('Jelajahi Kategori')).toBeInTheDocument();
    expect(screen.getByTestId('mock-category-badge')).toHaveTextContent('Edukasi');
  });

  test('merender daftar artikel populer ketika data tersedia', () => {
    render(<Sidebar categories={mockCategories} popularArticles={mockPopularArticles} />);
    
    expect(screen.getByText('Artikel Populer')).toBeInTheDocument();
    const popularLink = screen.getByRole('link', { name: 'Artikel Paling Populer Hari Ini' });
    expect(popularLink).toHaveAttribute('href', '/articles/artikel-populer');
  });

  test('tidak merender bagian artikel populer jika parameter kosong', () => {
    render(<Sidebar categories={mockCategories} popularArticles={[]} />);
    
    expect(screen.queryByText('Artikel Populer')).not.toBeInTheDocument();
  });
});