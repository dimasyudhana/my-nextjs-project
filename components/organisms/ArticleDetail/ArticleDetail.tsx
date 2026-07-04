// components/organisms/ArticleDetail/ArticleDetail.tsx
import { Article } from '@/types/strapi';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage';
import { CategoryBadge } from '@/components/molecules/CategoryBadge/CategoryBadge';
import { Typography } from '@/components/atoms/Typography/Typography';
import { AuthorBio } from '@/components/molecules/AuthorBio/AuthorBio';
import styles from './ArticleDetail.module.css';

interface ArticleDetailProps {
  article: Article;
  className?: string;
}

export const ArticleDetail = ({ article, className = '' }: ArticleDetailProps) => {
  const displayDate = article.publishedAt 
    ? new Date(article.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) 
    : '';

  return (
    <article className={`${styles.detailContainer} ${className}`} data-testid="article-detail">
      <header className={styles.header}>
        {article.category && (
          <CategoryBadge category={article.category} asLink={true} className={styles.category} />
        )}
        <Typography variant="h1" className={styles.mainTitle}>
          {article.title}
        </Typography>
        
        <div className={styles.metaRow}>
          {displayDate && (
            <time className={styles.time} dateTime={article.publishedAt??undefined}>
              {displayDate}
            </time>
          )}
        </div>
      </header>

      {article.cover && (
        <div className={styles.mainCoverWrapper}>
          <StrapiImage
            image={article.cover}
            alt={article.title}
            fill={true}
            priority={true}
            sizes="(max-width: 1200px) 100vw, 1200px"
            className={styles.mainCover}
          />
        </div>
      )}

      {article.description && (
        <div className={styles.descriptionBox}>
          <Typography variant="body" className={styles.leadText}>
            {article.description}
          </Typography>
        </div>
      )}

      {article.blocks && article.blocks.length > 0 && (
        <section className={styles.bodyContent}>
          <BlockRenderer blocks={article.blocks} />
        </section>
      )}

      {article.author && (
        <footer className={styles.footerSection}>
          <AuthorBio author={article.author} />
        </footer>
      )}
    </article>
  );
};