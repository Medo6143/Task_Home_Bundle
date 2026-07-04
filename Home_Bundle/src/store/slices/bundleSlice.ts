import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, StepId } from '../../types';

export const BUNDLE_STORAGE_KEY = 'wyze-home-bundle-state';

/* ── initial cart ── */
const DEFAULT_ITEMS: Record<string, CartItem> = {
  'cam-v4':        { productId: 'cam-v4',        selectedVariant: 0, variantQuantities: { 0: 1 } },
  'cam-pan-v3':    { productId: 'cam-pan-v3',    selectedVariant: 0, variantQuantities: { 0: 2 } },
  'motion-sensor': { productId: 'motion-sensor', selectedVariant: 0, variantQuantities: { 0: 2 } },
  'sense-hub':     { productId: 'sense-hub',     selectedVariant: 0, variantQuantities: { 0: 1 } },
  'microsd-256':   { productId: 'microsd-256',   selectedVariant: 0, variantQuantities: { 0: 2 } },
};

export interface BundleState {
  /** Map of productId → CartItem */
  items: Record<string, CartItem>;
  /** Currently open accordion step (0 = all collapsed) */
  openStep: StepId | 0;
  /** Currently selected plan product id */
  selectedPlanId: string;
}

const createDefaultState = (): BundleState => ({
  items: DEFAULT_ITEMS,
  openStep: 1,
  selectedPlanId: 'cam-unlimited',
});

export const getInitialBundleState = (): BundleState => {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }

  try {
    const stored = window.localStorage.getItem(BUNDLE_STORAGE_KEY);
    if (!stored) {
      return createDefaultState();
    }

    const parsed = JSON.parse(stored) as Partial<BundleState>;
    return {
      items: parsed.items ?? createDefaultState().items,
      openStep: parsed.openStep ?? createDefaultState().openStep,
      selectedPlanId: parsed.selectedPlanId ?? createDefaultState().selectedPlanId,
    };
  } catch {
    return createDefaultState();
  }
};

export const getItemQuantityForVariant = (item: CartItem | undefined, variantIndex = 0) => {
  if (!item) return 0;

  if (item.variantQuantities && typeof item.variantQuantities[variantIndex] === 'number') {
    return item.variantQuantities[variantIndex];
  }

  return typeof item.qty === 'number' ? item.qty : 0;
};

export const getItemTotalQuantity = (item: CartItem | undefined) => {
  if (!item) return 0;

  if (item.variantQuantities) {
    return Object.values(item.variantQuantities).reduce((sum, qty) => sum + qty, 0);
  }

  return typeof item.qty === 'number' ? item.qty : 0;
};

export const persistBundleState = (state: BundleState) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(
      BUNDLE_STORAGE_KEY,
      JSON.stringify({
        items: state.items,
        openStep: state.openStep,
        selectedPlanId: state.selectedPlanId,
      })
    );
  } catch {
    // ignore storage write failures
  }
};

const initialState: BundleState = getInitialBundleState();

const bundleSlice = createSlice({
  name: 'bundle',
  initialState,
  reducers: {
    /** Set quantity for a product. qty=0 removes it from the bundle */
    setQty(state, action: PayloadAction<{ productId: string; qty: number; variantIndex?: number }>) {
      const { productId, qty, variantIndex = 0 } = action.payload;
      const existing = state.items[productId];

      if (qty <= 0) {
        if (existing) {
          const nextQuantities = { ...(existing.variantQuantities ?? {}) };
          delete nextQuantities[variantIndex];

          if (Object.keys(nextQuantities).length === 0) {
            delete state.items[productId];
          } else {
            existing.variantQuantities = nextQuantities;
            existing.selectedVariant = variantIndex;
          }
        }
        return;
      }

      if (!existing) {
        state.items[productId] = {
          productId,
          selectedVariant: variantIndex,
          variantQuantities: { [variantIndex]: qty },
        };
        return;
      }

      const nextQuantities = { ...(existing.variantQuantities ?? {}) };
      nextQuantities[variantIndex] = qty;
      existing.variantQuantities = nextQuantities;
      existing.selectedVariant = variantIndex;
      existing.qty = qty;
    },

    /** Set the selected colour/variant for a product */
    setVariant(state, action: PayloadAction<{ productId: string; variantIndex: number }>) {
      const { productId, variantIndex } = action.payload;
      if (state.items[productId]) {
        state.items[productId].selectedVariant = variantIndex;
      } else {
        // auto-add with qty 1 when variant clicked
        state.items[productId] = {
          productId,
          selectedVariant: variantIndex,
          variantQuantities: { [variantIndex]: 1 },
        };
      }
    },

    /** Toggle a product in/out of the bundle (click on card body) */
    toggleProduct(state, action: PayloadAction<string>) {
      const id = action.payload;
      const existing = state.items[id];
      const currentQty = getItemTotalQuantity(existing);
      if (existing && currentQty > 0) {
        // already in cart — do nothing (user uses qty stepper to remove)
      } else {
        state.items[id] = {
          productId: id,
          selectedVariant: 0,
          variantQuantities: { 0: 1 },
        };
      }
    },

    /** Change the selected plan */
    selectPlan(state, action: PayloadAction<string>) {
      state.selectedPlanId = action.payload;
    },

    /** Open or toggle an accordion step */
    setOpenStep(state, action: PayloadAction<StepId | 0>) {
      state.openStep = state.openStep === action.payload ? 0 : action.payload;
    },

    /** Force-open a step (e.g. clicking "Next") */
    goToStep(state, action: PayloadAction<StepId>) {
      state.openStep = action.payload;
    },
  },
});

export const { setQty, setVariant, toggleProduct, selectPlan, setOpenStep, goToStep } =
  bundleSlice.actions;

export default bundleSlice.reducer;
