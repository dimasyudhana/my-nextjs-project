// components/atoms/StrapiImage/StrapiImage.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StrapiImage } from './StrapiImage'
import type { MediaFile } from '../../../types/strapi'

// Mock next/image — jsdom cannot resolve the Next.js Image optimisation pipeline
vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; preload?: boolean }) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    const { fill: _fill, preload: _preload, ...rest } = props
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} />
  },
}))

const validImage: MediaFile = {
  id: 1,
  name: 'test-image.jpg',
  alternativeText: 'Gambar Uji Coba',
  url: '/uploads/test-image.jpg',
  formats: {},
  width: 800,
  height: 600,
  mime: 'image/jpeg',
  size: 45,
  createdAt: '2026-07-04T12:00:00.000Z',
  updatedAt: '2026-07-04T12:00:00.000Z',
} as unknown as MediaFile;

beforeEach(() => {
  // Set STRAPI URL for URL resolution
  vi.stubEnv('NEXT_PUBLIC_STRAPI_URL', 'http://localhost:1337')
})

describe('StrapiImage', () => {
  it('renders an img with an absolute URL when a valid MediaFile is provided', () => {
    render(
      <StrapiImage image={validImage} alt="A nice photo" width={800} height={600} />,
    )
    const img = screen.getByRole('img', { name: /a nice photo/i })
    expect(img).toBeInTheDocument()
    
    // Perbaikan: string dicocokkan dengan nama berkas tiruan 'test-image.jpg'
    expect((img as HTMLImageElement).src).toContain('/uploads/test-image.jpg')
  })

  it('renders with fallbackSrc when image is null', () => {
    render(
      <StrapiImage image={null} alt="placeholder" width={400} height={300} fallbackSrc="/images/placeholder.jpg" />,
    )
    const img = screen.getByRole('img')
    expect((img as HTMLImageElement).src).toContain('/images/placeholder.jpg')
  })

  it('always renders a non-empty alt attribute', () => {
    render(
      <StrapiImage image={validImage} alt="" width={800} height={600} />,
    )
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('alt')
    expect((img as HTMLImageElement).alt).not.toBe('')
  })
})