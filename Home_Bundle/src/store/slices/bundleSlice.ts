import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, StepId } from '../../types';

/* ── initial cart ── */
const DEFAULT_ITEMS: Record<string, CartItem> = {
  'cam-v4':        { productId: 'cam-v4',        qty: 1, selectedVariant: 0 },
  'cam-pan-v3':    { productId: 'cam-pan-v3',    qty: 2, selectedVariant: 0 },
  'motion-sensor': { productId: 'motion-sensor', qty: 2, selectedVariant: 0 },
  'sense-hub':     { productId: 'sense-hub',     qty: 1, selectedVariant: 0 },
  'microsd-256':   { productId: 'microsd-256',   qty: 2, selectedVariant: 0 },
};

interface BundleState {
  /** Map of productId → CartItem */
  items: Record<string, CartItem>;
  /** Currently open accordion step (0 = all collapsed) */
  openStep: StepId | 0;
  /** Currently selected plan product id */
  selectedPlanId: string;
}

const initialState: BundleState = {
  items: DEFAULT_ITEMS,
  openStep: 1,
  selectedPlanId: 'cam-unlimited',
};

const bundleSlice = createSlice({
  name: 'bundle',
  initialState,
  reducers: {
    /** Set quantity for a product. qty=0 removes it from the bundle */
    setQty(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const { productId, qty } = action.payload;
      if (qty <= 0) {
        delete state.items[productId];
      } else {
        if (state.items[productId]) {
          state.items[productId].qty = qty;
        } else {
          state.items[productId] = { productId, qty, selectedVariant: 0 };
        }
      }
    },

    /** Set the selected colour/variant for a product */
    setVariant(state, action: PayloadAction<{ productId: string; variantIndex: number }>) {
      const { productId, variantIndex } = action.payload;
      if (state.items[productId]) {
        state.items[productId].selectedVariant = variantIndex;
      } else {
        // auto-add with qty 1 when variant clicked
        state.items[productId] = { productId, qty: 1, selectedVariant: variantIndex };
      }
    },

    /** Toggle a product in/out of the bundle (click on card body) */
    toggleProduct(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.items[id] && state.items[id].qty > 0) {
        // already in cart — do nothing (user uses qty stepper to remove)
      } else {
        state.items[id] = { productId: id, qty: 1, selectedVariant: 0 };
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
