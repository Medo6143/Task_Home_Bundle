import type { Product } from '../types';

export interface ProductImageMeta {
  src: string | null;
  title: string;
}

export function resolveProductImage(product: Product, selectedVariant = 0): ProductImageMeta {
  const fallbackSrc = product.img ?? null;
  const src =
    product.variants && product.variants.length > 0
      ? product.variants[selectedVariant]?.img ?? fallbackSrc
      : fallbackSrc;

  return {
    src,
    title: product.name,
  };
}
