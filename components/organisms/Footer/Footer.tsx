// components/organisms/Footer/Footer.tsx
import Link from 'next/link';
import styles from './Footer.module.css';

interface FooterProps {
  className?: string;
}

export const Footer = ({ className = '' }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} ${className}`}>
      <div className={styles.container}>
        <div className={styles.copyright}>
          &copy; {currentYear} CMSBlog. All rights reserved. Built with Next.js & Strapi.
        </div>
        <div className={styles.links}>
          <Link href="/" className={styles.link}>Privacy Policy</Link>
          <Link href="/" className={styles.link}>Terms of Service</Link>
          <Link href="/articles" className={styles.link}>Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};