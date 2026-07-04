// components/templates/ArticleDetailTemplate/ArticleDetailTemplate.tsx
import { Article, Category } from '@/types/strapi';
import { Header } from '@/components/organisms/Header/Header';
import { Footer } from '@/components/organisms/Footer/Footer';
import { ArticleDetail } from '@/components/organisms/ArticleDetail/ArticleDetail';
import { ArticleCard } from '@/components/molecules/ArticleCard/ArticleCard';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './ArticleDetailTemplate.module.css';

interface ArticleDetailTemplateProps {
  article: Article;
  relatedArticles?: Article[];
  categories: Category[];
}

export const ArticleDetailTemplate = ({
  article,
  relatedArticles = [],
  categories = [],
}: ArticleDetailTemplateProps) => {
  const currentPath = article ? `/articles/${article.slug}` : '';

  return (
    <div className={styles.layoutWrapper}>
      <Header categories={categories} currentPath={currentPath} />

      <main className={styles.container}>
        <ArticleDetail article={article} />

        {relatedArticles.length > 0 && (
          <section className={styles.relatedSection}>
            <div className={styles.relatedHeader}>
              <Typography variant="h3">Artikel Terkait</Typography>
            </div>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};