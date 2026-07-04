'use client';

import { useState } from 'react';
import { SliderBlock as SliderBlockType } from '@/types/strapi';
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage';
import { Button } from '@/components/atoms/Button/Button';
import styles from './SliderBlock.module.css';

interface SliderBlockProps {
  block: SliderBlockType;
  className?: string;
}

export const SliderBlock = ({ block, className = '' }: SliderBlockProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const files = block.files || [];

  if (files.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? files.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === files.length - 1 ? 0 : prev + 1));
  };

  const currentFile = files[currentIndex];

  return (
    <div className={`${styles.slider} ${className}`} role="roledescription" aria-label="Image Slider Gallery">
      <div className={styles.viewport}>
        <StrapiImage 
          image={currentFile} 
          alt={currentFile.alternativeText || ''}
          fill={true}
          sizes="(max-width: 1200px) 100vw, 800px"
          className={styles.slideImage}
        />
      </div>
      
      {files.length > 1 && (
        <>
          <Button 
            variant="secondary" 
            className={`${styles.navButton} ${styles.prev}`}
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            &#10094;
          </Button>
          <Button 
            variant="secondary" 
            className={`${styles.navButton} ${styles.next}`}
            onClick={handleNext}
            aria-label="Next slide"
          >
            &#10095;
          </Button>
          
          <div className={styles.dots} role="group" aria-label="Slider navigation dots">
            {files.map((_, idx) => {
              const isActive = idx === currentIndex;
              
              return (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.dot} ${isActive ? styles.activeDot : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-pressed={isActive}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};