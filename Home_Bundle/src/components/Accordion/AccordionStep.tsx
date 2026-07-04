import type { StepId } from '../../types';
import { StepHeader } from './StepHeader';

interface AccordionStepProps {
  stepNumber: StepId;
  title: string;
  isOpen: boolean;
  selectedCount?: number;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  stepNumber,
  title,
  isOpen,
  selectedCount = 0,
  onClick,
  icon,
  children,
}) => {
  // Step 1 (Cameras) gets custom blue-ish background container
  const isStep1 = stepNumber === 1;

  if (isStep1) {
    return (
      <div className="flex flex-col gap-[5px] w-full bg-blue-bg rounded-[10px] pt-[15px] overflow-hidden">
        {/* Step X of 4 label */}
        <div className="flex items-center px-[15px] h-3">
          <span className="text-[12px] font-medium tracking-[1.6px] uppercase text-mid leading-none">
            Step {stepNumber} of 4
          </span>
        </div>

        {/* Header row */}
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e) => e.key === 'Enter' && onClick()}
          className="flex flex-row items-center p-[20px_15px] gap-2 border-t-[0.5px] border-border-dark bg-transparent hover:bg-black/2 transition-colors cursor-pointer select-none"
        >
          <div className="flex-shrink-0 text-gray-600">
            {icon}
          </div>
          <span className="flex-grow text-[28px] font-bold text-obsidian leading-none">
            {title}
          </span>
          <div className="flex items-center gap-1 text-wyze-purple text-[14px] font-medium whitespace-nowrap">
            {selectedCount > 0 && <span>{selectedCount} selected</span>}
            <div
              className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[7px] border-b-wyze-purple transition-transform duration-250 ${
                isOpen ? '' : 'rotate-180'
              }`}
            />
          </div>
        </div>

        {isOpen && (
          <div className="flex flex-col items-end gap-[15px] p-[20px_15px] border-t-[0.5px] border-border-dark">
            {children}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[5px] w-full">
      <StepHeader
        stepNumber={stepNumber}
        title={title}
        isOpen={isOpen}
        selectedCount={selectedCount}
        onClick={onClick}
        icon={icon}
      />
      {isOpen && (
        <div className="p-[20px_15px] border-b-[0.5px] border-border-dark">
          {children}
        </div>
      )}
    </div>
  );
};
