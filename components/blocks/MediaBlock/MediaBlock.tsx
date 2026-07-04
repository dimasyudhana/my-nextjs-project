import { MediaBlock as MediaBlockType } from '@/types/strapi';
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage';
import { Typography } from '@/components/atoms/Typography/Typography';
import styles from './MediaBlock.module.css';

interface MediaBlockProps {
  block: MediaBlockType;
  className?: string;
}

export const MediaBlock = ({ block, className = '' }: MediaBlockProps) => {
  if (!block.file) return null;

  return (
    <figure className={`${styles.mediaContainer} ${className}`}>
      <div className={styles.imageWrapper}>
        <StrapiImage 
          image={block.file} 
          alt={block.file.alternativeText || ''}
          fill={true}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 800px"
          className={styles.image}
        />
      </div>
      {block.file.caption && (
        <figcaption className={styles.caption}>
          <Typography variant="caption" color="muted">
            {block.file.caption}
          </Typography>
        </figcaption>
      )}
    </figure>
  );
};