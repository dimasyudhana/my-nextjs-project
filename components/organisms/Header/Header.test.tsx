// components/organisms/Header/Header.test.tsx
import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from './Header';
import { Category } from '@/types/strapi';

const mockCategories = [
  { id: 1, name: 'Teknologi', slug: 'teknologi' },
  { id: 2, name: 'Gaya Hidup', slug: 'gaya-hidup' },
] as Category[];

describe('Header Organism Component', () => {
  test('merender komponen navigasi dengan tautan dasar', () => {
    render(<Header categories={mockCategories} currentPath="/" />);
    
    const navElement = screen.getByRole('navigation', { name: /navigasi utama/i });
    expect(navElement).toBeInTheDocument();
    
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Articles' })).toBeInTheDocument();
  });

  test('merender semua kategori yang dikirim dari properti', () => {
    render(<Header categories={mockCategories} currentPath="/" />);
    
    expect(screen.getByRole('link', { name: 'Teknologi' })).toHaveAttribute('href', '/category/teknologi');
    expect(screen.getByRole('link', { name: 'Gaya Hidup' })).toHaveAttribute('href', '/category/gaya-hidup');
  });

  test('menerapkan atribut aria-current pada rute aktif saat ini', () => {
    render(<Header categories={mockCategories} currentPath="/category/teknologi" />);
    
    const activeLink = screen.getByRole('link', { name: 'Teknologi' });
    expect(activeLink).toHaveAttribute('aria-current', 'page');
    
    const inactiveLink = screen.getByRole('link', { name: 'Home' });
    expect(inactiveLink).not.toHaveAttribute('aria-current');
  });
});