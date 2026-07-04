import React from 'react';
import { useBundleSelection } from '../../hooks/useBundleSelection';
import { ReviewCategory } from './ReviewCategory';
import { ReviewLineItem } from './ReviewLineItem';
import { OrderSummary } from './OrderSummary';
import { FiCheck, FiSmartphone, FiTruck } from 'react-icons/fi';

export const ReviewPanel: React.FC = () => {
  const {
    items,
    plan,
    allProducts,
    grandOrig,
    grandSale,
    totalSavings,
    planOrig,
    planSale,
  } = useBundleSelection();

  // Group current cart items by category
  const cameras: typeof items[string][] = [];
  const sensors: typeof items[string][] = [];
  const protection: typeof items[string][] = [];

  Object.values(items).forEach((item) => {
    const prod = allProducts[item.productId];
    if (!prod || item.qty <= 0) return;
    if (prod.category === 'camera') cameras.push(item);
    else if (prod.category === 'sensor') sensors.push(item);
    else if (prod.category === 'protection') protection.push(item);
  });

  return (
    <aside className="lg:w-[100%] xl:flex-row md:w-[320px] w-full shrink-0 bg-blue-bg rounded-[10px] justify-between p-5 flex flex-col  sticky top-6 max-h-[calc(100vh-48px)] overflow-x-hidden">
      {/* Title */}
      <div>
      <div>
        <h2 className="text-[20px] font-bold text-obsidian leading-normal">
          Your security system
        </h2>
        <p className="text-[13px] text-dark/65 mt-1 leading-relaxed">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      <div className="h-[0.5px] bg-dark/15 my-1" />

      {/* Cameras Section */}
      {cameras.length > 0 && (
        <ReviewCategory label="Cameras">
          {cameras.map((item) => {
            const p = allProducts[item.productId];
            const variantImg =
              p.variants && p.variants.length > 0
                ? p.variants[item.selectedVariant]?.img ?? p.img
                : p.img;

            return (
              <ReviewLineItem
                key={item.productId}
                productId={item.productId}
                name={p.name}
                img={variantImg}
                qty={item.qty}
                originalPrice={p.originalPrice}
                salePrice={p.salePrice}
              />
            );
          })}
        </ReviewCategory>
      )}

      {/* Sensors Section */}
      {sensors.length > 0 && (
        <ReviewCategory label="Sensors">
          {sensors.map((item) => {
            const p = allProducts[item.productId];
            return (
              <ReviewLineItem
                key={item.productId}
                productId={item.productId}
                name={p.name}
                img={p.img}
                qty={item.qty}
                originalPrice={p.originalPrice}
                salePrice={p.salePrice}
                free={p.free}
                customIcon={<FiSmartphone size={20} className="text-gray-600" />}
              />
            );
          })}
        </ReviewCategory>
      )}

      {/* Accessories Section */}
      {protection.length > 0 && (
        <ReviewCategory label="Accessories">
          {protection.map((item) => {
            const p = allProducts[item.productId];
            return (
              <ReviewLineItem
                key={item.productId}
                productId={item.productId}
                name={p.name}
                img={p.img}
                qty={item.qty}
                originalPrice={p.originalPrice}
                salePrice={p.salePrice}
              />
            );
          })}
        </ReviewCategory>
      )}

      {/* Plan Section */}
      {plan && (
        <ReviewCategory label="Plan">
          <div className="flex items-center gap-2">
            <div className="w-[30px] h-[30px] bg-wyze-purple rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0">
              <FiCheck size={16} className="text-white" />
            </div>
            <span className="text-[13px] font-semibold text-dark">
              Cam <span className="text-wyze-purple">Unlimited</span>
            </span>
            <div className="flex gap-1 items-center ml-auto shrink-0">
              {planOrig !== planSale && (
                <span className="text-[12px] text-gray-600 line-through">
                  ${planOrig.toFixed(2)}/mo
                </span>
              )}
              <span className="text-[13px] font-bold text-dark">
                ${planSale.toFixed(2)}/mo
              </span>
            </div>
          </div>
          <div className="h-[0.5px] bg-dark/15 my-2" />
        </ReviewCategory>
      )}

      {/* Fast Shipping row */}
      <div className="flex items-center justify-between text-[13px] py-1 -mt-2">
        <span className="flex items-center gap-[6px] font-semibold text-dark">
          <FiTruck size={20} className="text-[#4E2FD2]" />
          Fast Shipping
        </span>
        <div className="flex items-center gap-[6px]">
          <span className="text-[12px] text-gray-600 line-through">$5.99</span>
          <span className="text-wyze-purple font-bold">FREE</span>
        </div>
      </div>
      </div>

      {/* Checkout and totals summary block */}
      <OrderSummary
        grandOrigPrice={grandOrig}
        grandSalePrice={grandSale}
        totalSavings={totalSavings}
        onCheckout={() => console.log('Proceeding to checkout with prices:', grandSale)}
        onSaveLater={() => console.log('System bundle saved')}
      />
    </aside>
  );
};