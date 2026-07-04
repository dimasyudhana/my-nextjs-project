// components/organisms/ArticleList/ArticleList.test.tsx
import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ArticleList } from './ArticleList';
import { Article, StrapiPagination } from '@/types/strapi';

// Mock komponen anak yang digunakan di dalam ArticleList
vi.mock('@/components/molecules/ArticleCard/ArticleCard', () => ({
  ArticleCard: ({ article }: { article: Article }) => (
    <div data-testid="mock-article-card">{article.title}</div>
  ),
}));

vi.mock('@/components/molecules/Pagination/Pagination', () => ({
  Pagination: () => <div data-testid="mock-pagination">Mock Pagination Layout</div>,
}));

vi.mock('@/components/atoms/Skeleton/Skeleton', () => ({
  Skeleton: () => <div data-testid="mock-skeleton">Loading Placeholder</div>,
}));

// Mock data artikel minimalis
const mockArticles = [
  {
    id: 1,
    title: 'Panduan Memulai Next.js',
    slug: 'panduan-nextjs',
    description: 'Belajar Next.js dari dasar.',
    publishedAt: '2026-07-04T12:00:00.000Z',
  },
  {
    id: 2,
    title: 'Tips Desain CSS Grid',
    slug: 'tips-css-grid',
    description: 'Menguasai tata letak modern.',
    publishedAt: '2026-07-04T12:00:00.000Z',
  },
] as unknown as Article[];

const mockPagination = {
  page: 1,
  pageSize: 10,
  pageCount: 3,
  total: 25,
} as StrapiPagination;

describe('ArticleList Organism Component', () => {
  test('loading state merender Skeleton, bukan ArticleCard', () => {
    render(<ArticleList articles={mockArticles} loading={true} />);

    // Memastikan kontainer loading aktif
    expect(screen.getByTestId('article-list-loading')).toBeInTheDocument();

    // Memastikan skeleton pembungkus dirender dan komponen ArticleCard tidak muncul
    expect(screen.getAllByTestId('article-skeleton').length).toBeGreaterThan(0);
    expect(screen.queryByTestId('mock-article-card')).not.toBeInTheDocument();
  });

  test('array kosong merender emptyMessage', () => {
    const customMessage = 'Maaf, artikel tidak ditemukan';
    render(<ArticleList articles={[]} emptyMessage={customMessage} loading={false} />);

    expect(screen.getByTestId('article-list-empty')).toBeInTheDocument();
    expect(screen.getByText(customMessage)).toBeInTheDocument();
    expect(screen.queryByTestId('mock-article-card')).not.toBeInTheDocument();
  });

  test('merender daftar artikel dengan benar saat data tersedia', () => {
    render(<ArticleList articles={mockArticles} loading={false} />);

    expect(screen.getByTestId('article-list-ready')).toBeInTheDocument();
    const renderedCards = screen.getAllByTestId('mock-article-card');
    expect(renderedCards).toHaveLength(2);
    expect(renderedCards[0]).toHaveTextContent('Panduan Memulai Next.js');
  });

  test('showPagination={true} merender komponen Pagination', () => {
    render(
      <ArticleList
        articles={mockArticles}
        loading={false}
        showPagination={true}
        pagination={mockPagination}
      />
    );

    expect(screen.getByTestId('mock-pagination')).toBeInTheDocument();
  });

  test('showPagination={false} tidak merender komponen Pagination', () => {
    render(
      <ArticleList
        articles={mockArticles}
        loading={false}
        showPagination={false}
        pagination={mockPagination}
      />
    );

    expect(screen.queryByTestId('mock-pagination')).not.toBeInTheDocument();
  });
});