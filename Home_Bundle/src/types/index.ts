/* ─────────────────────────────────────────────────────
   Shared domain types for the Wyze Home Bundle builder
───────────────────────────────────────────────────── */

export interface Variant {
  label: string;
  img: string;
}

export type ProductCategory = 'camera' | 'plan' | 'sensor' | 'protection';

export interface Product {
  id: string;
  category: ProductCategory;
  name: string;
  description: string;
  img: string | null;
  savePct?: number;
  originalPrice: number;
  salePrice?: number;
  /** For plan products only */
  monthlyPrice?: number;
  tag?: string | null;
  /** sensor hub is required and ships free */
  required?: boolean;
  free?: boolean;
  variants?: Variant[];
}

/** One entry in the cart / bundle */
export interface CartItem {
  productId: string;
  /** Index into product.variants[] — 0 when no variants */
  selectedVariant: number;
  /** Quantity per variant index. Missing entries are treated as 0. */
  variantQuantities?: Record<number, number>;
  /** Legacy fallback for older persisted state */
  qty?: number;
}

/** Which accordion step is active */
export type StepId = 1 | 2 | 3 | 4;

export interface StepConfig {
  id: StepId;
  label: string;
  title: string;
  nextLabel: string;
}
