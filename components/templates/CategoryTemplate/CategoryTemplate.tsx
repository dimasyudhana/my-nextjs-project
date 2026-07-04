// components/templates/CategoryTemplate/CategoryTemplate.tsx
import { Article, Category, StrapiPagination } from '@/types/strapi';
import { ArticleListTemplate } from '../ArticleListTemplate/ArticleListTemplate';

interface CategoryTemplateProps {
  category: Category;
  articles: Article[];
  categories: Category[];
  pagination?: StrapiPagination;
  currentPage: number;
}

export const CategoryTemplate = ({
  category,
  articles = [],
  categories = [],
  pagination,
  currentPage = 1,
}: CategoryTemplateProps) => {
  return (
    <ArticleListTemplate
      articles={articles}
      categories={categories}
      pagination={pagination}
      currentPage={currentPage}
      title={`Kategori: ${category.name}`}
      paginationBasePath={`/category/${category.slug}`}
    />
  );
};