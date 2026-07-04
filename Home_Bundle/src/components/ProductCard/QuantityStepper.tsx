import React from 'react';
import { useDispatch } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import { setQty } from '../../store/slices/bundleSlice';
import type { AppDispatch } from '../../store/store';

interface QuantityStepperProps {
  productId: string;
  value: number;
  variantIndex?: number;
  /** compact = smaller buttons for sidebar */
  compact?: boolean;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  productId,
  value,
  variantIndex = 0,
  compact = false,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const btnSize  = compact ? 'w-[18px] h-[18px]' : 'w-5 h-5';
  const valClass = compact ? 'text-[13px] min-w-[14px]' : 'text-[16px] min-w-[10px]';

  const decrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(setQty({ productId, qty: Math.max(0, value - 1), variantIndex }));
  };

  const increment = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(setQty({ productId, qty: value + 1, variantIndex }));
  };

  return (
    <div className="flex items-center gap-[6px] h-7">
      {/* Minus */}
      <button
        onClick={decrement}
        aria-label="Decrease quantity"
        className={`${btnSize} rounded-[4px] flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
          value > 0
            ? 'bg-white border-gray-300'
            : 'bg-white border-gray-300 opacity-60'
        }`}
      >
        {/* horizontal bar */}
        <span
          className="block rounded-[1px]"
          style={{
            width: compact ? 6 : 8,
            height: 1.5,
            background: value > 0 ? '#525963' : '#CED6DE',
          }}
        />
      </button>

      {/* Value */}
      <span
        className={`${valClass} font-medium text-center text-obsidian leading-5 select-none`}
      >
        {value}
      </span>

      {/* Plus */}
      <button
        onClick={increment}
        aria-label="Increase quantity"
        className={`${btnSize} rounded-[4px] flex items-center justify-center flex-shrink-0 bg-gray-200 border-none transition-colors hover:bg-gray-300`}
      >
        <FiPlus size={compact ? 7 : 8} className="text-[#525963]" />
      </button>
    </div>
  );
};
