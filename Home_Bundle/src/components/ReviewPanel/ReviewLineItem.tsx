import React from 'react';
import { QuantityStepper } from '../ProductCard/QuantityStepper';

interface ReviewLineItemProps {
  productId: string;
  name: string;
  img: string | null;
  qty: number;
  originalPrice: number;
  salePrice?: number;
  free?: boolean;
  isReadOnly?: boolean;
  customIcon?: React.ReactNode;
}

export const ReviewLineItem: React.FC<ReviewLineItemProps> = ({
  productId,
  name,
  img,
  qty,
  originalPrice,
  salePrice,
  free = false,
  isReadOnly = false,
  customIcon,
}) => {
  return (
    <div className="flex flex-row items-center gap-[10px]">
      {/* Product Image / Icon */}
      {img ? (
        <img
          src={img}
          alt={name}
          className="w-8 h-8 object-contain flex-shrink-0 rounded-[4px]"
        />
      ) : customIcon ? (
        <div className="w-8 h-8 bg-gray-200 rounded-[4px] flex-shrink-0 flex items-center justify-center">
          {customIcon}
        </div>
      ) : (
        <div className="w-8 h-8 bg-gray-200 rounded-[4px] flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-gray-700">
          SD
        </div>
      )}

      {/* Product Name */}
      <span className="flex-grow text-[13px] font-semibold text-dark leading-tight">
        {name}
      </span>

      {/* Stepper / Qty view */}
      <div className="flex-shrink-0">
        {isReadOnly ? (
          <span className="text-[13px] font-medium text-obsidian">×{qty}</span>
        ) : (
          <QuantityStepper productId={productId} value={qty} compact />
        )}
      </div>

      {/* Prices */}
      <div className="flex flex-col items-end gap-[1px] flex-shrink-0 min-w-[50px]">
        {free ? (
          <>
            <span className="text-[12px] font-normal text-red-500 line-through">
              ${(originalPrice * qty).toFixed(2)}
            </span>
            <span className="text-[13px] font-semibold text-wyze-purple">
              FREE
            </span>
          </>
        ) : salePrice !== undefined && salePrice !== originalPrice ? (
          <>
            <span className="text-[12px] font-normal text-red-500 line-through">
              ${(originalPrice * qty).toFixed(2)}
            </span>
            <span className="text-[13px] font-semibold text-dark">
              ${(salePrice * qty).toFixed(2)}
            </span>
          </>
        ) : (
          <span className="text-[13px] font-semibold text-dark">
            ${(originalPrice * qty).toFixed(2)}
          </span>
        )}
      </div>
    </div>
  );
};
