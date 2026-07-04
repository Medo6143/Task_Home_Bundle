import React from 'react';
import { useDispatch } from 'react-redux';
import { setVariant } from '../../store/slices/bundleSlice';
import type { AppDispatch } from '../../store/store';
import type { Variant } from '../../types';

interface VariantSelectorProps {
  productId: string;
  variants: Variant[];
  selectedIndex: number;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  productId,
  variants,
  selectedIndex,
}) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="flex flex-row gap-[6px] flex-wrap">
      {variants.map((v, i) => {
        const isActive = selectedIndex === i;
        return (
          <button
            key={v.label}
            onClick={(e) => {
              e.stopPropagation();
              dispatch(setVariant({ productId, variantIndex: i }));
            }}
            aria-label={`Color: ${v.label}`}
            className={`flex items-center gap-[5px] h-[26px] px-[5px] rounded-[2px] border-[0.5px] transition-colors cursor-pointer ${
              isActive
                ? 'bg-teal-bg border-teal'
                : 'bg-white border-gray-300 hover:border-gray-400'
            }`}
          >
            <img
              src={v.img}
              alt={v.label}
              className="w-5 h-5 object-contain rounded-[3px]"
            />
            <span className="text-[10px] font-medium tracking-[0.6px] text-dark leading-none">
              {v.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
