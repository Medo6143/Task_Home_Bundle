import React from 'react';

interface ReviewCategoryProps {
  label: string;
  children: React.ReactNode;
}

export const ReviewCategory: React.FC<ReviewCategoryProps> = ({ label, children }) => {
  return (
    <div className="flex flex-col gap-2">
      {/* Category header */}
      <span className="text-[10px] font-bold tracking-[1.4px] uppercase text-gray-600">
        {label}
      </span>
      {/* List content */}
      <div className="flex flex-col gap-[10px]">
        {children}
      </div>
      {/* Divider */}
      <div className="h-[0.5px] bg-dark/15 my-2" />
    </div>
  );
};
