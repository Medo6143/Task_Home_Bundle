import React from 'react';
import { QuantityStepper } from '../ProductCard/QuantityStepper';

interface ReviewLineItemProps {
  productId: string;
  name: string;
  img: string | null;
  title?: string;
  qty: number;
  originalPrice: number;
  salePrice?: number;
  free?: boolean;
  isReadOnly?: boolean;
  customIcon?: React.ReactNode;
  variantIndex?: number;
}

export const ReviewLineItem: React.FC<ReviewLineItemProps> = ({
  productId,
  name,
  img,
  title,
  qty,
  originalPrice,
  salePrice,
  free = false,
  isReadOnly = false,
  customIcon,
  variantIndex = 0,
}) => {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-[10px]">
      {/* Product Image / Icon */}
      {img ? (
        <img
          src={img}
          alt={title ?? name}
          title={title ?? name}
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
      <span className="flex-grow text-[13px] font-semibold text-dark leading-tight min-w-0">
        {name}
      </span>

      {/* Stepper / Qty view */}
      <div className="flex-shrink-0">
        {isReadOnly ? (
          <span className="text-[13px] font-medium text-obsidian">×{qty}</span>
        ) : (
          <QuantityStepper productId={productId} value={qty} variantIndex={variantIndex} compact />
        )}
      </div>

      {/* Prices */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end gap-[6px] sm:gap-[1px] flex-shrink-0 min-w-[50px] self-start sm:self-auto">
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
