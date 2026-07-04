import { RichTextBlock as RichTextBlockType } from '@/types/strapi';
import styles from './RichTextBlock.module.css';

interface RichTextBlockProps {
  block: RichTextBlockType;
  className?: string;
}

export const RichTextBlock = ({ block, className = '' }: RichTextBlockProps) => {
  if (!block.body) return null;

  return (
    <div 
      className={`${styles.richText} ${className}`}
      dangerouslySetInnerHTML={{ __html: block.body }}
    />
  );
};