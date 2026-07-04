// components/organisms/ArticleList/ArticleList.tsx
import { Article, StrapiPagination } from '@/types/strapi';
import { ArticleCard } from '@/components/molecules/ArticleCard/ArticleCard';
import { Pagination } from '@/components/molecules/Pagination/Pagination';
import { Typography } from '@/components/atoms/Typography/Typography';
import { Skeleton } from '@/components/atoms/Skeleton/Skeleton';
import styles from './ArticleList.module.css';

interface ArticleListProps {
  articles: Article[];
  loading?: boolean;
  emptyMessage?: string;
  columns?: 1 | 2 | 3;
  showPagination?: boolean;
  pagination?: StrapiPagination;
  paginationBasePath?: string;
  currentPage?: number;
  className?: string;
}

export const ArticleList = ({
  articles = [],
  loading = false,
  emptyMessage = 'Belum ada artikel',
  columns = 3,
  showPagination = false,
  pagination,
  paginationBasePath = '/articles',
  currentPage = 1,
  className = '',
}: ArticleListProps) => {
  const gridClass = styles[`columns-${columns}`] || styles['columns-3'];

  if (loading) {
    return (
      <div className={`${styles.wrapper} ${className}`} data-testid="article-list-loading">
        <div className={`${styles.grid} ${gridClass}`}>
          {Array.from({ length: columns * 2 }).map((_, idx) => (
            <div key={idx} className={styles.skeletonCard} data-testid="article-skeleton">
              <Skeleton variant="rectangular" width="100%" height="200px" />
              <div className={styles.skeletonContent}>
                <Skeleton variant="text" width="40%" height="20px" />
                <Skeleton variant="text" width="90%" height="28px" lines={2} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className={`${styles.emptyState} ${className}`} data-testid="article-list-empty">
        <Typography variant="body" color="muted">
          {emptyMessage}
        </Typography>
      </div>
    );
  }

  return (
    <div className={`${styles.wrapper} ${className}`} data-testid="article-list-ready">
      <div className={`${styles.grid} ${gridClass}`}>
        {articles.map((article) => (
          <div key={article.id} data-testid="article-card-wrapper">
            <ArticleCard article={article} />
          </div>
        ))}
      </div>

      {showPagination && pagination && (
        <Pagination
          pagination={pagination}
          basePath={paginationBasePath}
          currentPage={currentPage}
          className={styles.paginationSpace}
        />
      )}
    </div>
  );
};