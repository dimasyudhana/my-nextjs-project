// components/blocks/BlockRenderer.tsx
import { Block } from '@/types/strapi';
import { RichTextBlock } from '../blocks/RichTextBlock/RichTextBlock';
import { MediaBlock } from '../blocks/MediaBlock/MediaBlock';
import { QuoteBlock } from '../blocks/QuoteBlock/QuoteBlock';
import { SliderBlock } from '../blocks/SliderBlock/SliderBlock';

interface BlockRendererProps {
  blocks: Block[];
  className?: string;
}

export const BlockRenderer = ({ blocks, className = '' }: BlockRendererProps) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className={`dynamic-blocks ${className}`} data-testid="block-renderer-container">
      {blocks.map((block) => {
        const uniqueKey = `${block.__component}-${block.id}`;

        switch (block.__component) {
          case 'shared.rich-text':
            return <RichTextBlock key={uniqueKey} block={block} />;
          case 'shared.media':
            return <MediaBlock key={uniqueKey} block={block} />;
          case 'shared.quote':
            return <QuoteBlock key={uniqueKey} block={block} />;
          case 'shared.slider':
            return <SliderBlock key={uniqueKey} block={block} />;
          default:
            // TypeScript compile-time safety guard against dynamic zones mismatch
            const _exhaustiveGuard: never = block;
            console.warn('Unhandled component block injected:', (_exhaustiveGuard as Block).__component);
            return null;
        }
      })}
    </div>
  );
};