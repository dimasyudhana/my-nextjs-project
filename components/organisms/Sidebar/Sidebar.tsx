// components/organisms/Sidebar/Sidebar.tsx
import Link from 'next/link';
import { Category, Article } from '@/types/strapi';
import { CategoryBadge } from '@/components/molecules/CategoryBadge/CategoryBadge';
import { Typography } from '@/components/atoms/Typography/Typography';
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage';
import styles from './Sidebar.module.css';

interface SidebarProps {
  categories: Category[];
  popularArticles?: Article[];
  className?: string;
}

export const Sidebar = ({ categories = [], popularArticles = [], className = '' }: SidebarProps) => {
  return (
    <aside className={`${styles.sidebar} ${className}`}>
      <div className={styles.section}>
        <Typography variant="h4" className={styles.title}>
          Jelajahi Kategori
        </Typography>
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <CategoryBadge key={category.id} category={category} asLink={true} />
          ))}
          {categories.length === 0 && (
            <Typography variant="body-sm" color="muted">
              Belum ada kategori tersedia.
            </Typography>
          )}
        </div>
      </div>

      {popularArticles.length > 0 && (
        <div className={styles.section}>
          <Typography variant="h4" className={styles.title}>
            Artikel Populer
          </Typography>
          <div className={styles.popularList}>
            {popularArticles.map((article) => (
              <div key={article.id} className={styles.popularCard}>
                <div className={styles.thumbnailWrapper}>
                  {article.cover && (
                    <StrapiImage 
                      image={article.cover} 
                      alt={article.title}
                      fill={true}
                      className={styles.thumbnail} 
                    />
                  )}
                </div>
                <div className={styles.popularContent}>
                  <Link href={`/articles/${article.slug}`} className={styles.articleLink}>
                    {article.title}
                  </Link>
                  {article.category && (
                    <Typography variant="caption" color="muted" className={styles.categoryName}>
                      {article.category.name}
                    </Typography>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};