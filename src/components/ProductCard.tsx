import React from 'react';
import { Product } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  compact = false,
}) => {
  const badgeClasses =
    product.badgeVariant === 'new'
      ? 'bg-light-secondary-container text-light-on-secondary-container'
      : 'bg-success text-on-success';

  return (
    <article className="h-full bg-light-surface rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-150">
      <div>
        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="w-full relative bg-light-surface p-gutter-md flex items-center justify-center aspect-square border-b border-light-outline-variant cursor-pointer group"
        >
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
            fallbackLabel={product.shortName}
          />
          <span
            className={`absolute top-3 right-3 px-gutter-sm py-0.5 rounded-full font-body text-label-sm ${badgeClasses}`}
          >
            {compact && product.badgeVariant === 'new' ? 'متوفر' : product.badgeText}
          </span>
        </button>

        <div className="p-gutter-md flex flex-col gap-gutter-xs">
          <span
            className="font-mono text-mono-md text-light-on-surface-variant text-right"
            dir="ltr"
          >
            {product.oem}
          </span>
          <h3 className="font-title text-title-md text-light-primary leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product.id)}
              className="text-right hover:text-light-secondary transition-colors cursor-pointer"
            >
              {compact ? product.shortName : product.name}
            </button>
          </h3>
          {!compact && (
            <p className="font-body text-label-sm text-light-on-surface-variant">
              {product.category}
            </p>
          )}
        </div>
      </div>

      <div className="px-gutter-md pb-gutter-md flex flex-col gap-gutter-sm mt-auto">
        <p className="font-headline text-title-lg text-light-secondary tabular-nums pt-1">
          {product.priceFormatted}
        </p>
        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="w-full text-center py-2.5 px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-brand-navy/90 transition-colors cursor-pointer"
        >
          <span className="font-label text-label-lg">عرض التفاصيل</span>
        </button>
      </div>
    </article>
  );
};
