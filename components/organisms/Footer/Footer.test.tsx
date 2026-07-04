// components/organisms/Footer/Footer.test.tsx
import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

describe('Footer Organism Component', () => {
  test('merender teks hak cipta dengan tahun berjalan', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    
    expect(screen.getByText(new RegExp(currentYear.toString(), 'i'))).toBeInTheDocument();
    expect(screen.getByText(/CMSBlog. All rights reserved/i)).toBeInTheDocument();
  });

  test('merender tautan navigasi dasar footer', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /terms of service/i })).toBeInTheDocument();
  });
});