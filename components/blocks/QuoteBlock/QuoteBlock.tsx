import { QuoteBlock as QuoteBlockType } from '@/types/strapi';
import styles from './QuoteBlock.module.css';

interface QuoteBlockProps {
  block: QuoteBlockType;
  className?: string;
}

export const QuoteBlock = ({ block, className = '' }: QuoteBlockProps) => {
  return (
    <blockquote className={`${styles.quoteContainer} ${className}`}>
      <p className={styles.body}>{block.body}</p>
      {block.title && <cite className={styles.author}>— {block.title}</cite>}
    </blockquote>
  );
};