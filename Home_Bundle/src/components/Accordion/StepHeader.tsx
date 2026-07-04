import type { ReactNode } from 'react';
import type { StepId } from '../../types';

interface StepHeaderProps {
  stepNumber: StepId;
  title: string;
  isOpen: boolean;
  selectedCount?: number;
  onClick: () => void;
  icon: ReactNode;
}

export const StepHeader: React.FC<StepHeaderProps> = ({
  stepNumber,
  title,
  isOpen,
  selectedCount = 0,
  onClick,
  icon,
}) => {
  return (
    <div className="flex flex-col w-full">
      {/* Step X of 4 label */}
      <div className="flex items-center px-[15px] h-3">
        <span className="text-[12px] font-medium tracking-[1.6px] uppercase text-mid leading-none">
          Step {stepNumber} of 4
        </span>
      </div>

      {/* Main Header row */}
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
        className={`flex flex-row items-center p-[20px_15px] gap-2 border-t-[0.5px] border-b-[0.5px] border-border-dark cursor-pointer transition-colors select-none mt-[5px] ${
          isOpen ? 'bg-white border-wyze-purple-30 shadow-sm' : 'bg-transparent hover:bg-[#f8f9fc]'
        }`}
      >
        <div className="flex-shrink-0 text-gray-600">
          {icon}
        </div>
        <span className="flex-grow text-[22px] sm:text-[24px] md:text-[28px] font-bold text-obsidian leading-tight">
          {title}
        </span>
        <div className="ml-auto flex items-center gap-1 text-wyze-purple text-[12px] sm:text-[14px] font-medium whitespace-nowrap">
          {selectedCount > 0 && <span>{selectedCount} selected</span>}
          <div
            className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[7px] border-b-wyze-purple transition-transform duration-250 ${
              isOpen ? '' : 'rotate-180'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
