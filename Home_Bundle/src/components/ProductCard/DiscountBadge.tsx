import React from 'react';

interface DiscountBadgeProps {
  pct: number;
}

export const DiscountBadge: React.FC<DiscountBadgeProps> = ({ pct }) => (
  <span className="absolute top-5 left-2 z-10 bg-wyze-purple text-white text-[11px] font-bold px-[6px] py-[2px] rounded-[10px] leading-[15px]">
    Save {pct}%
  </span>
);
