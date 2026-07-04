// components/organisms/ArticleHero/ArticleHero.tsx
import Link from 'next/link';
import { Article } from '@/types/strapi';
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage';
import { CategoryBadge } from '@/components/molecules/CategoryBadge/CategoryBadge';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './ArticleHero.module.css';

interface ArticleHeroProps {
  article: Article;
  showBreadcrumb?: boolean;
  className?: string;
}

export const ArticleHero = ({ article, showBreadcrumb = true, className = '' }: ArticleHeroProps) => {
  return (
    <section className={`${styles.hero} ${className}`} data-testid="article-hero">
      <div className={styles.imageSection}>
        {article.cover && (
          <StrapiImage
            image={article.cover}
            alt={article.title}
            fill={true}
            priority={true}
            sizes="(max-width: 1024px) 100vw, 1200px"
            className={styles.coverImage}
          />
        )}
      </div>
      
      <div className={styles.contentSection}>
        {showBreadcrumb && (
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link> &rsaquo; <Link href="/articles">Articles</Link>
          </nav>
        )}
        
        {article.category && (
          <CategoryBadge category={article.category} asLink={true} className={styles.badge} />
        )}
        
        <Link href={`/articles/${article.slug}`} className={styles.titleLink}>
          <Typography variant="h1" className={styles.title}>
            {article.title}
          </Typography>
        </Link>
        
        {article.description && (
          <Typography variant="body" color="muted" className={styles.description}>
            {article.description}
          </Typography>
        )}
      </div>
    </section>
  );
};