import type { ReactNode } from 'react';
import { useDispatch } from 'react-redux';
import productsData from './data/products.json';
import { AccordionStep } from './components/Accordion/AccordionStep';
import { ProductCard } from './components/ProductCard/ProductCard';
import { ReviewPanel } from './components/ReviewPanel/ReviewPanel';
import { setOpenStep, goToStep, selectPlan, getItemTotalQuantity } from './store/slices/bundleSlice';
import type { AppDispatch } from './store/store';
import { useBundleSelection } from './hooks/useBundleSelection';
import type { Product, StepId } from './types';
import { Button } from './components/shared/Button';
import { FiCamera, FiCpu, FiPackage, FiShield } from 'react-icons/fi';

interface ProductGridProps {
  items: Product[];
  columnsClass: string;
  renderItem: (item: Product) => ReactNode;
}

function ProductGrid({ items, columnsClass, renderItem }: ProductGridProps) {
  return <div className={`grid ${columnsClass} gap-[15px] w-full`}>{items.map(renderItem)}</div>;
}

interface StepActionButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

function StepActionButton({ label, onClick, className = '' }: StepActionButtonProps) {
  return (
    <Button variant="outline" className={`px-6 py-2 w-full sm:w-auto justify-center ${className}`} onClick={onClick}>
      {label}
    </Button>
  );
}

interface PlanOptionCardProps {
  plan: Product;
  isSelected: boolean;
  onSelect: () => void;
}

function PlanOptionCard({ plan, isSelected, onSelect }: PlanOptionCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`flex flex-col p-5 bg-white border-2 rounded-[10px] cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-wyze-purple-70 shadow-md'
          : 'border-gray-200 hover:border-wyze-purple-30'
      }`}
    >
      {plan.tag && (
        <span className="self-start text-[10px] font-bold uppercase tracking-wider bg-wyze-purple text-white px-2 py-0.5 rounded mb-2">
          {plan.tag}
        </span>
      )}
      <span className="text-[18px] font-bold text-dark">{plan.name}</span>
      <span className="text-[13px] text-dark/75 mt-1 leading-snug flex-grow">{plan.description}</span>
      <div className="mt-4 flex items-baseline gap-2">
        {plan.salePrice !== undefined ? (
          <>
            <span className="text-[14px] text-gray-600 line-through">${plan.originalPrice.toFixed(2)}/mo</span>
            <span className="text-[20px] font-bold text-dark">${plan.salePrice.toFixed(2)}/mo</span>
          </>
        ) : (
          <span className="text-[20px] font-bold text-dark">${plan.originalPrice.toFixed(2)}/mo</span>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, planId, openStep, allProducts } = useBundleSelection();

  // Get lists from JSON
  const cameras = productsData.cameras as Product[];
  const plans = productsData.plans as Product[];
  const sensors = productsData.sensors as Product[];
  const protection = productsData.protection as Product[];

  // Counts of selected items for header indicators
  const selectedCameraCount = Object.values(items).filter(
    (it) => allProducts[it.productId]?.category === 'camera' && getItemTotalQuantity(it) > 0
  ).length;

  const selectedSensorCount = Object.values(items).filter(
    (it) => allProducts[it.productId]?.category === 'sensor' && getItemTotalQuantity(it) > 0
  ).length;

  const selectedProtectionCount = Object.values(items).filter(
    (it) => allProducts[it.productId]?.category === 'protection' && getItemTotalQuantity(it) > 0
  ).length;

  const handleStepClick = (stepId: StepId) => {
    dispatch(setOpenStep(stepId));
  };

  return (
    <div className="flex flex-col md:flex-row lg:flex-col gap-4 sm:gap-6 px-4 py-4 sm:px-6 md:px-5 lg:px-[49px] xl:px-[105px] bg-white min-h-screen items-start max-w-[1440px] mx-auto">
      {/* ── LEFT COLUMN: ACCORDION STEPS ── */}
      <div className="flex flex-col gap-3 md:gap-[13px] flex-grow w-full min-w-0">

        {/* ══ STEP 1: Cameras ══ */}
        <AccordionStep
          stepNumber={1}
          title="Choose your cameras"
          isOpen={openStep === 1}
          selectedCount={selectedCameraCount}
          onClick={() => handleStepClick(1)}
          icon={<FiCamera size={30} />}
        >
          <ProductGrid
            items={cameras}
            columnsClass="grid-cols-1 sm:grid-cols-2 xl:grid-cols-5"
            renderItem={(cam) => <ProductCard key={cam.id} product={cam} />}
          />
          <div className="flex justify-center">

          <StepActionButton
            label="Next: Choose your plan"
            onClick={() => dispatch(goToStep(2))}
            className="mt-4"
            />
            </div>
        </AccordionStep>

        {/* ══ STEP 2: Plan ══ */}
        <AccordionStep
          stepNumber={2}
          title="Choose your plan"
          isOpen={openStep === 2}
          selectedCount={planId ? 1 : 0}
          onClick={() => handleStepClick(2)}
          icon={<FiShield size={30} />}
        >
          <div className="flex flex-col gap-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((p) => (
                <PlanOptionCard
                  key={p.id}
                  plan={p}
                  isSelected={planId === p.id}
                  onSelect={() => dispatch(selectPlan(p.id))}
                />
              ))}
            </div>
            <div className="flex justify-center">
              <StepActionButton
                label="Next: Choose your sensors"
                onClick={() => dispatch(goToStep(3))}
                className="mt-2"
              />
            </div>
          </div>
        </AccordionStep>

        {/* ══ STEP 3: Sensors ══ */}
        <AccordionStep
          stepNumber={3}
          title="Choose your sensors"
          isOpen={openStep === 3}
          selectedCount={selectedSensorCount}
          onClick={() => handleStepClick(3)}
          icon={<FiCpu size={30} />}
        >
          <div className="flex flex-col gap-4 w-full">
            <ProductGrid
              items={sensors}
              columnsClass="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
              renderItem={(sensor) => <ProductCard key={sensor.id} product={sensor} />}
            />
            <div className="flex justify-center">
              <StepActionButton
                label="Next: Add extra protection"
                onClick={() => dispatch(goToStep(4))}
                className="mt-2"
              />
            </div>
          </div>
        </AccordionStep>

        {/* ══ STEP 4: Protection ══ */}
        <AccordionStep
          stepNumber={4}
          title="Add extra protection"
          isOpen={openStep === 4}
          selectedCount={selectedProtectionCount}
          onClick={() => handleStepClick(4)}
          icon={<FiPackage size={30} />}
        >
          <ProductGrid
            items={protection}
            columnsClass="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
            renderItem={(item) => <ProductCard key={item.id} product={item} />}
          />
        </AccordionStep>

      </div>

      {/* ── RIGHT COLUMN: REVIEW & SUMMARY ── */}
      <ReviewPanel />
    </div>
  );
}
