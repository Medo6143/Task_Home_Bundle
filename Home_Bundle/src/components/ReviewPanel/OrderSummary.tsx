import React from 'react';
import { persistBundleState } from '../../store/slices/bundleSlice';
import { store } from '../../store/store';
import { Button } from '../shared/Button';

interface OrderSummaryProps {
  grandOrigPrice: number;
  grandSalePrice: number;
  totalSavings: number;
  onCheckout?: () => void;
  onSaveLater?: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  grandOrigPrice,
  grandSalePrice,
  totalSavings,
  onCheckout,
  onSaveLater,
}) => {
  const handleSaveLater = () => {
    persistBundleState(store.getState().bundle);
    onSaveLater?.();
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Guarantee Section */}
      <div className="flex flex-col sm:flex-row items-start gap-3 bg-white rounded-[8px] p-3 border border-dark/5">
        <img src="/budget.png" alt="Guarantee" className="w-[131px] self-center sm:self-auto" />
        <div className="flex-grow">
          <div className="text-[18px] sm:text-[20px] font-bold text-dark mb-1">
            30-day hassle-free returns
          </div>
          <div className="text-[12px] text-dark/40 ">
            If you're not totally in love with the product, we will refund you 100%.
          </div>
        </div>
      </div>

      {/* Totals Section */}
      <div className="flex flex-col gap-2">
        <span className="inline-flex self-start bg-wyze-purple text-white text-[11px] font-semibold px-2 py-[3px] rounded-[4px] leading-none">
          as low as $19.19/mo
        </span>
        <div className="flex flex-wrap items-baseline justify-end gap-2">
          <span className="text-[15px] text-gray-600 line-through">
            ${grandOrigPrice.toFixed(2)}
          </span>
          <span className="text-[28px] font-bold text-obsidian leading-none">
            ${grandSalePrice.toFixed(2)}
          </span>
        </div>
        {totalSavings > 0 && (
          <span className="text-[12px] font-semibold text-wyze-purple text-center">
            Congrats! You're saving ${totalSavings.toFixed(2)} on your security bundle!
          </span>
        )}
      </div>

      {/* Checkout Button */}
      <Button
        onClick={onCheckout}
        className="w-full py-[14px] text-[16px] font-bold tracking-[0.3px] shadow-sm hover:shadow"
      >
        Checkout
      </Button>

      {/* Save Later */}
      <button
        onClick={handleSaveLater}
        className="text-center text-[12px] text-gray-600 underline hover:text-dark transition-colors mt-[-6px]"
      >
        Save my system for later
      </button>
    </div>
  );
};