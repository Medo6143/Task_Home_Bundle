import { configureStore } from '@reduxjs/toolkit';
import bundleReducer, { getInitialBundleState, persistBundleState } from './slices/bundleSlice';

export const store = configureStore({
  reducer: {
    bundle: bundleReducer,
  },
  preloadedState: {
    bundle: getInitialBundleState(),
  },
});

store.subscribe(() => {
  persistBundleState(store.getState().bundle);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
