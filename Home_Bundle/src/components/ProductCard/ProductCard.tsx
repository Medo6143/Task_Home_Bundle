import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleProduct } from '../../store/slices/bundleSlice';
import type { AppDispatch, RootState } from '../../store/store';
import type { Product } from '../../types';
import { DiscountBadge } from './DiscountBadge';
import { VariantSelector } from './VariantSelector';
import { QuantityStepper } from './QuantityStepper';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch   = useDispatch<AppDispatch>();
  const cartItem   = useSelector((s: RootState) => s.bundle.items[product.id]);
  const qty        = cartItem?.qty ?? 0;
  const variantIdx = cartItem?.selectedVariant ?? 0;
  const isSelected = qty > 0;

  /* Resolve display image (variant-aware) */
  const displayImg =
    product.variants && product.variants.length > 0
      ? product.variants[variantIdx]?.img ?? product.img
      : product.img;

  const handleCardClick = () => {
    if (!isSelected) dispatch(toggleProduct(product.id));
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Select ${product.name}`}
      onClick={handleCardClick}
      onKeyDown={(e) => e.key === 'Enter' && handleCardClick()}
      className={`
        relative flex xl:flex-col items-center justify-center flex-1 min-w-0
        bg-white rounded-[10px] p-[15px_11px] gap-[19px]
        border-2 transition-all duration-200 cursor-pointer select-none
        ${isSelected
          ? 'border-wyze-purple-70 shadow-[0_4px_20px_rgba(78,47,210,0.12)]'
          : 'border-transparent hover:border-wyze-purple-30 hover:shadow-[0_2px_12px_rgba(78,47,210,0.07)] '}
      `}
    >
      {/* Discount badge */}
      {product.savePct && <DiscountBadge pct={product.savePct} />}

      {/* Product image */}
      <div className="w-full h-[100px] sm:w-[80px] flex  items-center justify-center overflow-hidden rounded-[5px] flex-shrink-0">
        {displayImg && (
          <img
            src={displayImg}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
          />
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-[10px]  sm:items-center w-full">

        {/* Info: name + desc + variants */}
        <div className="flex flex-col  gap-[8px] w-full">
          <span className="text-[17px] sm:text-[15px] font-bold text-dark tracking-[0.3px] leading-none">
            {product.name}
          </span>
          <span className="text-[13px] sm:text-[12px] font-normal text-dark/75 leading-[1.3] tracking-[0.3px]">
            {product.description}{' '}
            <a
              href="#"
              onClick={(e) => e.stopPropagation()}
              className="text-wyze-purple font-medium"
            >
              Learn More
            </a>
          </span>

          {product.variants && product.variants.length > 0 && (
            <VariantSelector
              productId={product.id}
              variants={product.variants}
              selectedIndex={variantIdx}
            />
          )}
        </div>

        {/* Footer: stepper + price */}
        <div className="flex flex-row items-end sm:items-center w-full gap-[10px]">
          <QuantityStepper productId={product.id} value={qty} />

          <div className="flex flex-row items-center   justify-end gap-[4px] flex-1 h-7">
            {product.salePrice !== undefined && product.salePrice !== product.originalPrice ? (
              <>
                <span className="text-[15px] font-normal text-sale-red line-through tracking-[0.3px]">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-[15px] font-normal text-price-gray tracking-[0.3px]">
                  ${product.salePrice.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-[15px] font-normal text-price-gray tracking-[0.3px]">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
