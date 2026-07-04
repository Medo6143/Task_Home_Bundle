import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import productsData from '../data/products.json';
import { getItemTotalQuantity } from '../store/slices/bundleSlice';
import type { Product } from '../types';

/* Flatten every product into a lookup map once */
const ALL_PRODUCTS: Record<string, Product> = {};
(
  [
    ...productsData.cameras,
    ...productsData.plans,
    ...productsData.sensors,
    ...productsData.protection,
  ] as Product[]
).forEach((p) => {
  ALL_PRODUCTS[p.id] = p;
});

/** Returns derived totals and helpers from the Redux bundle state */
export function useBundleSelection() {
  const items   = useSelector((s: RootState) => s.bundle.items);
  const planId  = useSelector((s: RootState) => s.bundle.selectedPlanId);
  const openStep = useSelector((s: RootState) => s.bundle.openStep);

  /* ── count of distinct selected products (qty > 0) ── */
  const selectedCameraCount = Object.values(items).filter(
    (it) => ALL_PRODUCTS[it.productId]?.category === 'camera' && getItemTotalQuantity(it) > 0
  ).length;

  /* ── camera subtotals ── */
  const cameraTotals = Object.values(items).reduce(
    (acc, it) => {
      const p = ALL_PRODUCTS[it.productId];
      if (!p || p.category !== 'camera') return acc;
      const qty = getItemTotalQuantity(it);
      acc.orig += p.originalPrice * qty;
      acc.sale += (p.salePrice ?? p.originalPrice) * qty;
      return acc;
    },
    { orig: 0, sale: 0 }
  );

  /* ── sensor subtotals ── */
  const sensorTotals = Object.values(items).reduce(
    (acc, it) => {
      const p = ALL_PRODUCTS[it.productId];
      if (!p || p.category !== 'sensor') return acc;
      const qty = getItemTotalQuantity(it);
      const effectivePrice = p.free ? 0 : (p.salePrice ?? p.originalPrice);
      acc.orig += p.originalPrice * qty;
      acc.sale += effectivePrice * qty;
      return acc;
    },
    { orig: 0, sale: 0 }
  );

  /* ── protection / accessories subtotals ── */
  const protectionTotals = Object.values(items).reduce(
    (acc, it) => {
      const p = ALL_PRODUCTS[it.productId];
      if (!p || p.category !== 'protection') return acc;
      const qty = getItemTotalQuantity(it);
      acc.orig += p.originalPrice * qty;
      acc.sale += (p.salePrice ?? p.originalPrice) * qty;
      return acc;
    },
    { orig: 0, sale: 0 }
  );

  /* ── plan ── */
  const plan = ALL_PRODUCTS[planId];
  const planOrig = plan?.originalPrice ?? 0;
  const planSale = plan?.salePrice ?? plan?.originalPrice ?? 0;

  /* ── shipping ── */
  const shippingOrig = 5.99;
  const shippingSale = 0; // always free

  /* ── grand totals ── */
  const grandOrig =
    cameraTotals.orig +
    sensorTotals.orig +
    protectionTotals.orig +
    planOrig +
    shippingOrig;

  const grandSale =
    cameraTotals.sale +
    sensorTotals.sale +
    protectionTotals.sale +
    planSale +
    shippingSale;

  const totalSavings = grandOrig - grandSale;

  return {
    items,
    planId,
    openStep,
    plan,
    selectedCameraCount,
    cameraTotals,
    sensorTotals,
    protectionTotals,
    planOrig,
    planSale,
    shippingOrig,
    shippingSale,
    grandOrig,
    grandSale,
    totalSavings,
    allProducts: ALL_PRODUCTS,
  };
}
