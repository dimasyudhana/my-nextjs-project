# Modern Blog Features Integration Guide

## Overview
Anda telah membuat 5 komponen UI modern untuk blog Anda:
1. **EnhancedHeroSection** - Hero dengan parallax scrolling
2. **ArticleCarousel** - Carousel untuk showcase articles
3. **RelatedArticles** - Rekomendasi artikel terkait
4. **SearchAndFilter** - Search dan filter articles
5. **useParallax Hook** - Hook untuk parallax effect

## Component Usage

### 1. EnhancedHeroSection
Gunakan untuk menampilkan featured article dengan parallax effect.

```tsx
import { EnhancedHeroSection } from '@/components/organisms/EnhancedHeroSection/EnhancedHeroSection'

<EnhancedHeroSection
  article={featuredArticle}
  showParallax={true}
  ctaText="Read Full Article"
  subtitle="Discover modern web design techniques"
/>
```

**Props:**
- `article` - Article object (required)
- `showParallax` - Enable parallax effect (default: true)
- `ctaText` - Button text (default: 'Read Article')
- `ctaUrl` - Button link (default: `/articles/${slug}`)
- `subtitle` - Custom subtitle (optional)
- `className` - Additional CSS classes

---

### 2. ArticleCarousel
Untuk showcase multiple articles dalam carousel yang interaktif.

```tsx
import { ArticleCarousel } from '@/components/organisms/ArticleCarousel/ArticleCarousel'

<ArticleCarousel
  articles={topArticles}
  title="Featured Articles"
  subtitle="Explore our latest content"
  itemsPerSlide={3}
  autoplay={true}
  autoplayDelay={5000}
  showDots={true}
  showArrows={true}
/>
```

**Props:**
- `articles` - Array of Article objects (required)
- `title` - Section title (default: 'Featured Articles')
- `subtitle` - Section subtitle (optional)
- `itemsPerSlide` - Items per slide (default: 3)
- `autoplay` - Auto rotate slides (default: false)
- `autoplayDelay` - Delay in ms (default: 5000)
- `showDots` - Show dot indicators (default: true)
- `showArrows` - Show prev/next arrows (default: true)

---

### 3. RelatedArticles
Untuk menampilkan artikel yang terkait dengan artikel yang sedang dibaca.

```tsx
import { RelatedArticles } from '@/components/organisms/RelatedArticles/RelatedArticles'

<RelatedArticles
  currentArticle={article}
  allArticles={allArticles}
  maxItems={3}
/>
```

**Props:**
- `currentArticle` - Current article being viewed (required)
- `allArticles` - All available articles (required)
- `maxItems` - Max related articles to show (default: 3)

---

### 4. SearchAndFilter
Untuk search dan filter articles berdasarkan kategori.

```tsx
import { SearchAndFilter } from '@/components/organisms/SearchAndFilter/SearchAndFilter'

<SearchAndFilter
  articles={allArticles}
  categories={categories}
/>
```

**Props:**
- `articles` - All articles (required)
- `categories` - All categories (required)

---

### 5. useParallax Hook
Custom hook untuk parallax scrolling effect pada elements.

```tsx
import { useParallax } from '@/hooks/useParallax'

export function MyComponent() {
  const parallaxRef = useParallax({ offset: 0.5, speed: 0.8 })
  
  return (
    <div ref={parallaxRef} className={styles.parallaxLayer}>
      {/* Content here */}
    </div>
  )
}
```

**Options:**
- `offset` - Parallax offset factor (default: 0.5)
- `speed` - Parallax speed multiplier (default: 1)

---

## Integration Examples

### Home Page dengan Semua Features
```tsx
import { useArticles } from '@/hooks/useArticles'
import { useCategories } from '@/hooks/useCategories'
import { EnhancedHeroSection } from '@/components/organisms/EnhancedHeroSection/EnhancedHeroSection'
import { ArticleCarousel } from '@/components/organisms/ArticleCarousel/ArticleCarousel'
import { SearchAndFilter } from '@/components/organisms/SearchAndFilter/SearchAndFilter'

export default function Home() {
  const { data: articles } = useArticles()
  const { data: categories } = useCategories()
  
  const featuredArticle = articles?.[0]
  const topArticles = articles?.slice(0, 6)
  
  return (
    <>
      {featuredArticle && (
        <EnhancedHeroSection article={featuredArticle} />
      )}
      
      {topArticles && topArticles.length > 0 && (
        <ArticleCarousel articles={topArticles} />
      )}
      
      {articles && categories && (
        <SearchAndFilter articles={articles} categories={categories} />
      )}
    </>
  )
}
```

### Article Detail Page dengan Related Articles
```tsx
import { RelatedArticles } from '@/components/organisms/RelatedArticles/RelatedArticles'

export default function ArticlePage({ article, allArticles }) {
  return (
    <>
      {/* Your article content */}
      
      {allArticles && (
        <RelatedArticles 
          currentArticle={article} 
          allArticles={allArticles}
          maxItems={3}
        />
      )}
    </>
  )
}
```

---

## CSS Variables Yang Digunakan
Pastikan Anda memiliki CSS variables ini di `styles/variables.css`:

```css
:root {
  /* Colors */
  --color-primary: #ff6b6b;
  --color-text: #1a1a1a;
  --color-text-muted: #666;
  --color-bg: #f8f9fa;
  --color-bg-tertiary: #eee;
  --color-border: #ddd;
  
  /* Spacing */
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  
  /* Font Sizes */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  
  /* Border Radius */
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;
}
```

---

## Performance Tips

1. **Image Optimization**
   - Components menggunakan Next.js Image untuk optimasi
   - Ensure `priority` prop digunakan untuk above-the-fold images

2. **Carousel Performance**
   - Gunakan `itemsPerSlide={3}` untuk optimal performance
   - Disable autoplay untuk mobile devices jika perlu

3. **Search Performance**
   - useSearch hook sudah punya debouncing (300ms default)
   - Implementasi pagination untuk large datasets

4. **Parallax Performance**
   - Parallax menggunakan `will-change: transform` untuk optimization
   - Passive event listeners digunakan untuk scroll performance

---

## Browser Support
Semua components mendukung:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

---

## Accessibility Features
- Semantic HTML structure
- ARIA labels pada buttons dan form elements
- Keyboard navigation support
- Color contrast compliance
- Focus management

---

## Next Steps
1. Update HomePage/HomeTemplate dengan components baru
2. Test components di berbagai screen sizes
3. Adjust CSS variables sesuai brand guidelines
4. Implement analytics tracking untuk interactions
5. Add more customization options sesuai kebutuhan
