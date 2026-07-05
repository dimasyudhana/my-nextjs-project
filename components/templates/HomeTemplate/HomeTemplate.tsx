// components/templates/HomeTemplate/HomeTemplate.tsx
import { Article, Category, StrapiPagination } from '@/types/strapi';
import { Header } from '@/components/organisms/Header/Header';
import { Footer } from '@/components/organisms/Footer/Footer';
import { Sidebar } from '@/components/organisms/Sidebar/Sidebar';
import { ArticleList } from '@/components/organisms/ArticleList/ArticleList';
import { ArticleHero } from '@/components/organisms/ArticleHero/ArticleHero';
import { EnhancedHeroSection } from '@/components/organisms/EnhancedHeroSection/EnhancedHeroSection';
import { ArticleCarousel } from '@/components/organisms/ArticleCarousel/ArticleCarousel';
// import { SearchAndFilter } from '@/components/organisms/SearchAndFilter/SearchAndFilter';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './HomeTemplate.module.css';

interface HomeTemplateProps {
  featuredArticles: Article[];
  recentArticles: Article[];
  categories: Category[];
  pagination?: StrapiPagination;
  useModernLayout?: boolean;
}

export const HomeTemplate = ({
  featuredArticles = [],
  recentArticles = [],
  categories = [],
  pagination,
  useModernLayout = true,
}: HomeTemplateProps) => {
  const primaryHeroArticle = featuredArticles[0];
  const carouselArticles = featuredArticles.slice(1, 7);
  const sidePopularArticles = featuredArticles.slice(1, 4);

  return (
    <div className={styles.layoutWrapper}>
      <Header categories={categories} currentPath="/" />
      
      <main className={styles.container}>
        {/* Modern Hero Section */}
        {primaryHeroArticle && useModernLayout && (
          <EnhancedHeroSection 
            article={primaryHeroArticle}
            showParallax={true}
            ctaText="Read Full Article"
            // subtitle={primaryHeroArticle.description}
          />
        )}

        {/* Fallback to Classic Hero */}
        {primaryHeroArticle && !useModernLayout && (
          <div className={styles.heroSection}>
            <ArticleHero article={primaryHeroArticle} showBreadcrumb={false} />
          </div>
        )}

        {/* Featured Articles Carousel */}
        {carouselArticles.length > 0 && useModernLayout && (
          <ArticleCarousel
            articles={carouselArticles}
            title="Featured Articles"
            subtitle="Explore our latest content"
            itemsPerSlide={3}
            autoplay={true}
            autoplayDelay={5000}
            showDots={true}
            showArrows={true}
          />
        )}

        {/* Search & Filter Section
        {useModernLayout && (
          <SearchAndFilter
            articles={[...recentArticles, ...featuredArticles]}
            categories={categories}
          />
        )} */}

        {/* Classic Layout Fallback */}
        {!useModernLayout && (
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
        )}
      </main>

      <Footer />
    </div>
  );
};