// components/templates/HomeTemplate/HomeTemplate.tsx
import { Article, Category, StrapiPagination } from '@/types/strapi';
import { Header } from '@/components/organisms/Header/Header';
import { Footer } from '@/components/organisms/Footer/Footer';
import { Sidebar } from '@/components/organisms/Sidebar/Sidebar';
import { ArticleList } from '@/components/organisms/ArticleList/ArticleList';
import { ArticleHero } from '@/components/organisms/ArticleHero/ArticleHero';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './HomeTemplate.module.css';

interface HomeTemplateProps {
  featuredArticles: Article[];
  recentArticles: Article[];
  categories: Category[];
  pagination?: StrapiPagination;
}

export const HomeTemplate = ({
  featuredArticles = [],
  recentArticles = [],
  categories = [],
  pagination,
}: HomeTemplateProps) => {
  const primaryHeroArticle = featuredArticles[0];
  const sidePopularArticles = featuredArticles.slice(1, 4); // Ambil sisa artikel featured untuk sidebar

  return (
    <div className={styles.layoutWrapper}>
      <Header categories={categories} currentPath="/" />
      
      <main className={styles.container}>
        {primaryHeroArticle && (
          <div className={styles.heroSection}>
            <ArticleHero article={primaryHeroArticle} showBreadcrumb={false} />
          </div>
        )}

        <div className={styles.contentGrid}>
          <section className={styles.mainContent}>
            <div className={styles.sectionHeader}>
              <Typography variant="h2">Artikel Terbaru</Typography>
            </div>
            
            <ArticleList 
              articles={recentArticles} 
              columns={2} 
              showPagination={true}
              pagination={pagination}
              paginationBasePath="/articles"
              currentPage={pagination?.page || 1}
            />
          </section>

          <Sidebar 
            categories={categories} 
            popularArticles={sidePopularArticles} 
            className={styles.sidebarSection}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};