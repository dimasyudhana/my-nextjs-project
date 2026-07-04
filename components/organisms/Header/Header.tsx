// components/organisms/Header/Header.tsx
import Link from 'next/link';
import { Category } from '@/types/strapi';
import styles from './Header.module.css';

interface HeaderProps {
  categories?: Category[];
  currentPath?: string;
  className?: string;
}

export const Header = ({ categories = [], currentPath = '', className = '' }: HeaderProps) => {
  const isPathActive = (path: string) => currentPath === path;

  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.container}>
        <div className={styles.logoArea}>
          <Link href="/" className={styles.logo}>
            CMS<span>Blog</span>
          </Link>
        </div>
        
        <nav className={styles.navigation} aria-label="Navigasi utama">
          <ul className={styles.navList}>
            <li>
              <Link 
                href="/" 
                className={`${styles.navLink} ${isPathActive('/') ? styles.active : ''}`}
                aria-current={isPathActive('/') ? 'page' : undefined}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/articles" 
                className={`${styles.navLink} ${isPathActive('/articles') ? styles.active : ''}`}
                aria-current={isPathActive('/articles') ? 'page' : undefined}
              >
                Articles
              </Link>
            </li>
            {categories.map((category) => {
              const categoryPath = `/category/${category.slug}`;
              const isActive = isPathActive(categoryPath);
              
              return (
                <li key={category.id}>
                  <Link 
                    href={categoryPath} 
                    className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {category.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};