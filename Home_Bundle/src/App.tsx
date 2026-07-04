import { useDispatch } from 'react-redux';
import productsData from './data/products.json';
import { AccordionStep } from './components/Accordion/AccordionStep';
import { ProductCard } from './components/ProductCard/ProductCard';
import { ReviewPanel } from './components/ReviewPanel/ReviewPanel';
import { setOpenStep, goToStep, selectPlan } from './store/slices/bundleSlice';
import type { AppDispatch } from './store/store';
import { useBundleSelection } from './hooks/useBundleSelection';
import type { Product, StepId } from './types';
import { Button } from './components/shared/Button';
import { FiCamera, FiCpu, FiPackage, FiShield } from 'react-icons/fi';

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
    (it) => allProducts[it.productId]?.category === 'camera' && it.qty > 0
  ).length;

  const selectedSensorCount = Object.values(items).filter(
    (it) => allProducts[it.productId]?.category === 'sensor' && it.qty > 0
  ).length;

  const selectedProtectionCount = Object.values(items).filter(
    (it) => allProducts[it.productId]?.category === 'protection' && it.qty > 0
  ).length;

  const handleStepClick = (stepId: StepId) => {
    dispatch(setOpenStep(stepId));
  };

  return (
    <div className="flex flex-col md:flex-row lg:flex-col gap-6 p-[20px_16px] lg:p-[49px_105px] bg-white min-h-screen items-start max-w-[1440px] mx-auto">
      {/* ── LEFT COLUMN: ACCORDION STEPS ── */}
      <div className="flex flex-col gap-[13px] flex-grow w-full min-w-0">

        {/* ══ STEP 1: Cameras ══ */}
        <AccordionStep
          stepNumber={1}
          title="Choose your cameras"
          isOpen={openStep === 1}
          selectedCount={selectedCameraCount}
          onClick={() => handleStepClick(1)}
          icon={<FiCamera size={30} />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-[15px] w-full">
            {cameras.map((cam) => (
              <ProductCard key={cam.id} product={cam} />
            ))}
          </div>
          <Button
            variant="outline"
            className="mt-4 px-6 py-2"
            onClick={() => dispatch(goToStep(2))}
          >
            Next: Choose your plan
          </Button>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((p) => {
                const isSelected = planId === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => dispatch(selectPlan(p.id))}
                    className={`flex flex-col p-5 bg-white border-2 rounded-[10px] cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'border-wyze-purple-70 shadow-md'
                        : 'border-gray-200 hover:border-wyze-purple-30'
                    }`}
                  >
                    {p.tag && (
                      <span className="self-start text-[10px] font-bold uppercase tracking-wider bg-wyze-purple text-white px-2 py-0.5 rounded mb-2">
                        {p.tag}
                      </span>
                    )}
                    <span className="text-[18px] font-bold text-dark">{p.name}</span>
                    <span className="text-[13px] text-dark/75 mt-1 leading-snug flex-grow">
                      {p.description}
                    </span>
                    <div className="mt-4 flex items-baseline gap-2">
                      {p.salePrice !== undefined ? (
                        <>
                          <span className="text-[14px] text-gray-600 line-through">
                            ${p.originalPrice.toFixed(2)}/mo
                          </span>
                          <span className="text-[20px] font-bold text-dark">
                            ${p.salePrice.toFixed(2)}/mo
                          </span>
                        </>
                      ) : (
                        <span className="text-[20px] font-bold text-dark">
                          ${p.originalPrice.toFixed(2)}/mo
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end">
              <Button
                variant="outline"
                className="mt-2 px-6 py-2"
                onClick={() => dispatch(goToStep(3))}
              >
                Next: Choose your sensors
              </Button>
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[15px] w-full">
              {sensors.map((sensor) => (
                <ProductCard key={sensor.id} product={sensor} />
              ))}
            </div>
            <div className="flex justify-end">
              <Button
                variant="outline"
                className="mt-2 px-6 py-2"
                onClick={() => dispatch(goToStep(4))}
              >
                Next: Add extra protection
              </Button>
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
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[15px] w-full">
            {protection.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </AccordionStep>

      </div>

      {/* ── RIGHT COLUMN: REVIEW & SUMMARY ── */}
      <ReviewPanel />
    </div>
  );
}
