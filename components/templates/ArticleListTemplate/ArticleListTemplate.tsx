// components/templates/ArticleListTemplate/ArticleListTemplate.tsx
import { Article, Category, StrapiPagination } from '@/types/strapi';
import { Header } from '@/components/organisms/Header/Header';
import { Footer } from '@/components/organisms/Footer/Footer';
import { Sidebar } from '@/components/organisms/Sidebar/Sidebar';
import { ArticleList } from '@/components/organisms/ArticleList/ArticleList';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './ArticleListTemplate.module.css';

interface ArticleListTemplateProps {
  articles: Article[];
  categories: Category[];
  pagination?: StrapiPagination;
  currentPage: number;
  title?: string;
  paginationBasePath?: string;
}

export const ArticleListTemplate = ({
  articles = [],
  categories = [],
  pagination,
  currentPage = 1,
  title = 'Semua Artikel',
  paginationBasePath = '/articles',
}: ArticleListTemplateProps) => {
  return (
    <div className={styles.layoutWrapper}>
      <Header categories={categories} currentPath={paginationBasePath} />

      <main className={styles.container}>
        <div className={styles.contentGrid}>
          <section className={styles.mainContent}>
            <header className={styles.pageHeader}>
              <Typography variant="h1">{title}</Typography>
            </header>

            <ArticleList
              articles={articles}
              columns={2}
              showPagination={true}
              pagination={pagination}
              paginationBasePath={paginationBasePath}
              currentPage={currentPage}
            />
          </section>

          <Sidebar categories={categories} className={styles.sidebarSection} />
        </div>
      </main>

      <Footer />
    </div>
  );
};