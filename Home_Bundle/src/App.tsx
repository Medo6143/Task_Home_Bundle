import { useState } from 'react'
import './App.css'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
interface ColorVariant {
  label: string
  img: string
}

interface Camera {
  id: string
  name: string
  desc: string
  img: string
  savePct?: number
  originalPrice: number
  salePrice?: number
  colors?: ColorVariant[]
}

const CAMERAS: Camera[] = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    desc: 'The clearest Wyze Cam ever made.',
    img: '/camera-1-white-v4.png',
    savePct: 22,
    originalPrice: 35.98,
    salePrice: 27.98,
    colors: [
      { label: 'White', img: '/camera-1-white-v4.png' },
      { label: 'Grey',  img: '/camera-1-gray-v4.png'  },
      { label: 'Black', img: '/camera-1-black-v4.png' },
    ],
  },
  {
    id: 'cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    desc: '360° pan and 180° tilt security camera.',
    img: '/camera-2-v3.png',
    savePct: 12,
    originalPrice: 39.98,
    salePrice: 34.98,
    colors: [
      { label: 'White', img: '/camera-2-white-v3.png' },
      { label: 'Black', img: '/camera-2-black-v3.png' },
    ],
  },
  {
    id: 'cam-floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    desc: '2K floodlight camera with a 160° wide-angle view for your garage.',
    img: '/camera-3-v2-white.png',
    savePct: 22,
    originalPrice: 89.98,
    salePrice: 69.98,
    colors: [
      { label: 'White', img: '/camera-3-v2-white.png' },
      { label: 'Black', img: '/cam-3-v2-black-color.png' },
    ],
  },
  {
    id: 'duo-doorbell',
    name: 'Wyze Duo Cam Doorbell',
    desc: 'Two cameras. Two views. Double the porch protection.',
    img: '/Wyze-Duo-Cam-Doorbell.png',
    originalPrice: 69.98,
  },
  {
    id: 'battery-cam-pro',
    name: 'Wyze Battery Cam Pro',
    desc: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    img: '/Wyze-Battery-Cam-Pro-white.png',
    originalPrice: 89.98,
    colors: [
      { label: 'White', img: '/Wyze-Battery-Cam-Pro-white.png' },
      { label: 'Black', img: '/Wyze-Battery-Cam-Pro-black.png' },
    ],
  },
]

/* ─────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────── */
const IconCamera = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="5.5" width="21" height="16" rx="3.5" stroke="#6F7882" strokeWidth="1.5"/>
    <circle cx="13" cy="13.5" r="4" stroke="#6F7882" strokeWidth="1.5"/>
    <circle cx="13" cy="13.5" r="1.5" fill="#6F7882"/>
    <path d="M23.5 10L27.5 8V19L23.5 17" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

const IconShield = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 3L4 7.5V15C4 20.55 8.84 25.74 15 27C21.16 25.74 26 20.55 26 15V7.5L15 3Z" stroke="#6F7882" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M10 15L13 18L20 11" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const IconSensor = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="3" width="14" height="20" rx="2.5" stroke="#6F7882" strokeWidth="1.5"/>
    <path d="M9 9h6M9 13h6M9 17h4" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="22" cy="22" r="5.5" stroke="#6F7882" strokeWidth="1.5"/>
    <path d="M20 22h4M22 20v4" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

const IconKeypad = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="3" width="20" height="24" rx="3" stroke="#6F7882" strokeWidth="1.5"/>
    <circle cx="11" cy="10" r="1.5" fill="#6F7882"/>
    <circle cx="15" cy="10" r="1.5" fill="#6F7882"/>
    <circle cx="19" cy="10" r="1.5" fill="#6F7882"/>
    <circle cx="11" cy="15" r="1.5" fill="#6F7882"/>
    <circle cx="15" cy="15" r="1.5" fill="#6F7882"/>
    <circle cx="19" cy="15" r="1.5" fill="#6F7882"/>
    <circle cx="11" cy="20" r="1.5" fill="#6F7882"/>
    <circle cx="15" cy="20" r="1.5" fill="#6F7882"/>
    <circle cx="19" cy="20" r="1.5" fill="#6F7882"/>
  </svg>
)

const IconMinus = ({ disabled }: { disabled: boolean }) => (
  <svg width="8" height="2" viewBox="0 0 8 2" fill="none">
    <rect width="8" height="2" rx="1" fill={disabled ? '#CED6DE' : '#525963'}/>
  </svg>
)

const IconPlus = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
    <rect x="3.5" width="1" height="8" rx="0.5" fill="#525963"/>
    <rect y="3.5" width="8" height="1" rx="0.5" fill="#525963"/>
  </svg>
)

const IconTruck = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M1 4h10v9H1V4z" stroke="#4E2FD2" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M11 7h4l3 3v3h-7V7z" stroke="#4E2FD2" strokeWidth="1.2" strokeLinejoin="round"/>
    <circle cx="4.5" cy="14.5" r="1.5" stroke="#4E2FD2" strokeWidth="1.2"/>
    <circle cx="14.5" cy="14.5" r="1.5" stroke="#4E2FD2" strokeWidth="1.2"/>
  </svg>
)

/* ─────────────────────────────────────────
   QUANTITY STEPPER
───────────────────────────────────────── */
function QtyStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="qty-stepper">
      <button
        className={`qty-btn minus ${value > 0 ? 'active' : ''}`}
        onClick={e => { e.stopPropagation(); onChange(Math.max(0, value - 1)) }}
        aria-label="Decrease quantity"
      >
        <IconMinus disabled={value === 0} />
      </button>
      <span className="qty-val">{value}</span>
      <button
        className="qty-btn plus"
        onClick={e => { e.stopPropagation(); onChange(value + 1) }}
        aria-label="Increase quantity"
      >
        <IconPlus />
      </button>
    </div>
  )
}

/* ─────────────────────────────────────────
   CAMERA CARD
───────────────────────────────────────── */
function CameraCard({
  camera,
  qty,
  selectedColor,
  onQtyChange,
  onColorChange,
  onClick,
}: {
  camera: Camera
  qty: number
  selectedColor: number
  onQtyChange: (id: string, v: number) => void
  onColorChange: (id: string, idx: number) => void
  onClick: (id: string) => void
}) {
  const isSelected = qty > 0
  const displayImg = camera.colors ? camera.colors[selectedColor].img : camera.img

  return (
    <div
      className={`camera-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(camera.id)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(camera.id)}
      aria-label={`Select ${camera.name}`}
    >
      {camera.savePct && <span className="save-badge">Save {camera.savePct}%</span>}

      <div className="product-img-wrap">
        <img src={displayImg} alt={camera.name} />
      </div>

      <div className="card-body">
        <div className="card-info">
          <div className="card-name">{camera.name}</div>
          <div className="card-desc">
            {camera.desc} <a href="#" onClick={e => e.stopPropagation()}>Learn More</a>
          </div>

          {camera.colors && (
            <div className="color-swatches">
              {camera.colors.map((c, i) => (
                <div
                  key={c.label}
                  className={`swatch ${selectedColor === i ? 'active' : ''}`}
                  onClick={e => { e.stopPropagation(); onColorChange(camera.id, i) }}
                  role="button"
                  aria-label={`Color: ${c.label}`}
                >
                  <img src={c.img} alt={c.label} />
                  <span className="swatch-label">{c.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-footer">
          <QtyStepper value={qty} onChange={v => onQtyChange(camera.id, v)} />
          <div className="price-group">
            {camera.salePrice ? (
              <>
                <span className="price-original">${camera.originalPrice.toFixed(2)}</span>
                <span className="price-sale">${camera.salePrice.toFixed(2)}</span>
              </>
            ) : (
              <span className="price-sale">${camera.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   SIDEBAR ITEM STEPPER (mini)
───────────────────────────────────────── */
function SidebarStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="sidebar-item-stepper">
      <button className="sidebar-qty-btn" onClick={() => onChange(Math.max(0, value - 1))}>−</button>
      <span className="sidebar-qty-val">{value}</span>
      <button className="sidebar-qty-btn" onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}

/* ─────────────────────────────────────────
   MAIN APP
───────────────────────────────────────── */
export default function App() {
  // Camera quantities
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'cam-v4': 1,
    'cam-pan-v3': 2,
    'cam-floodlight-v2': 0,
    'duo-doorbell': 0,
    'battery-cam-pro': 0,
  })

  // Selected color per camera
  const [colors, setColors] = useState<Record<string, number>>({
    'cam-v4': 0,
    'cam-pan-v3': 0,
    'cam-floodlight-v2': 0,
    'duo-doorbell': 0,
    'battery-cam-pro': 0,
  })

  // Accordion open state
  const [openStep, setOpenStep] = useState<number>(1)

  const handleQtyChange = (id: string, v: number) => {
    setQuantities(prev => ({ ...prev, [id]: v }))
  }

  const handleColorChange = (id: string, idx: number) => {
    setColors(prev => ({ ...prev, [id]: idx }))
  }

  const handleCardClick = (id: string) => {
    // Toggle: if qty is 0, set to 1; otherwise keep qty
    if (quantities[id] === 0) {
      setQuantities(prev => ({ ...prev, [id]: 1 }))
    }
  }

  const selectedCount = Object.values(quantities).filter(q => q > 0).length
  const selectedCameras = CAMERAS.filter(c => quantities[c.id] > 0)

  // Sidebar totals
  const camOrigTotal = selectedCameras.reduce(
    (s, c) => s + c.originalPrice * quantities[c.id], 0
  )
  const camSaleTotal = selectedCameras.reduce(
    (s, c) => s + (c.salePrice ?? c.originalPrice) * quantities[c.id], 0
  )

  const sensorOrigTotal = 59.98 + 29.92
  const sensorSaleTotal = 59.98          // hub is FREE
  const accessoryTotal  = 41.96

  const grandOrig = camOrigTotal + sensorOrigTotal + accessoryTotal + 12.99 + 5.99
  const grandSale = camSaleTotal + sensorSaleTotal + accessoryTotal + 9.99 + 0
  const savings   = grandOrig - grandSale

  return (
    <div className="page-wrapper">

      {/* ── LEFT COLUMN ── */}
      <div className="steps-column">

        {/* ══ STEP 1 – Cameras (expanded) ══ */}
        <div className="step-panel">
          <div className="camera-panel">
            <div className="step-label-bar">
              <span className="step-label">Step 1 of 4</span>
            </div>

            <div
              className="step-header"
              onClick={() => setOpenStep(openStep === 1 ? 0 : 1)}
              role="button"
              aria-expanded={openStep === 1}
              tabIndex={0}
            >
              <IconCamera />
              <span className="step-title">Choose your cameras</span>
              {selectedCount > 0 && (
                <span className="step-meta">
                  {selectedCount} selected
                  <span className={`chevron ${openStep === 1 ? '' : 'down'}`} />
                </span>
              )}
            </div>

            {openStep === 1 && (
              <div className="camera-grid-wrapper">
                <div className="camera-grid">
                  {CAMERAS.map(cam => (
                    <CameraCard
                      key={cam.id}
                      camera={cam}
                      qty={quantities[cam.id]}
                      selectedColor={colors[cam.id]}
                      onQtyChange={handleQtyChange}
                      onColorChange={handleColorChange}
                      onClick={handleCardClick}
                    />
                  ))}
                </div>
                <button className="next-btn" onClick={() => setOpenStep(2)}>
                  Next: Choose your sensors
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ══ STEP 2 – Plan ══ */}
        <div className="collapsed-step">
          <div className="step-label-bar">
            <span className="step-label">Step 2 of 4</span>
          </div>
          <div
            className="step-header"
            onClick={() => setOpenStep(openStep === 2 ? 0 : 2)}
            role="button"
            aria-expanded={openStep === 2}
            tabIndex={0}
          >
            <IconShield />
            <span className="step-title">Choose your plan</span>
            <span className={`chevron ${openStep === 2 ? '' : 'down'}`} />
          </div>
          {openStep === 2 && (
            <div style={{ padding: '20px 15px', borderBottom: '0.5px solid var(--border-dark)' }}>
              <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>
                Plan selection coming soon. Cam Unlimited at $9.99/mo (was $12.99/mo) is pre-selected.
              </p>
              <button className="next-btn" style={{ marginTop: 16 }} onClick={() => setOpenStep(3)}>
                Next: Choose your sensors
              </button>
            </div>
          )}
        </div>

        {/* ══ STEP 3 – Sensors ══ */}
        <div className="collapsed-step">
          <div className="step-label-bar">
            <span className="step-label">Step 3 of 4</span>
          </div>
          <div
            className="step-header"
            onClick={() => setOpenStep(openStep === 3 ? 0 : 3)}
            role="button"
            aria-expanded={openStep === 3}
            tabIndex={0}
          >
            <IconSensor />
            <span className="step-title">Choose your sensors</span>
            <span className={`chevron ${openStep === 3 ? '' : 'down'}`} />
          </div>
          {openStep === 3 && (
            <div style={{ padding: '20px 15px', borderBottom: '0.5px solid var(--border-dark)' }}>
              <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>
                Wyze Sense Motion Sensor ×2 — $59.98 · Wyze Sense Hub (Required) ×1 — FREE
              </p>
              <button className="next-btn" style={{ marginTop: 16 }} onClick={() => setOpenStep(4)}>
                Next: Add extra protection
              </button>
            </div>
          )}
        </div>

        {/* ══ STEP 4 – Extra protection ══ */}
        <div className="collapsed-step">
          <div className="step-label-bar">
            <span className="step-label">Step 4 of 4</span>
          </div>
          <div
            className="step-header"
            onClick={() => setOpenStep(openStep === 4 ? 0 : 4)}
            role="button"
            aria-expanded={openStep === 4}
            tabIndex={0}
          >
            <IconKeypad />
            <span className="step-title">Add extra protection</span>
            <span className={`chevron ${openStep === 4 ? '' : 'down'}`} />
          </div>
          {openStep === 4 && (
            <div style={{ padding: '20px 15px', borderBottom: '0.5px solid var(--border-dark)' }}>
              <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>
                Wyze MicroSD Card (256GB) ×2 — $41.96
              </p>
            </div>
          )}
        </div>

      </div>

      {/* ── RIGHT SIDEBAR ── */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-title">Your security system</div>
          <div className="sidebar-subtitle">
            Review your personalized protection system designed to keep what matters most safe.
          </div>
        </div>

        {/* Guarantee */}
        <div className="guarantee-row">
          <div className="guarantee-badge" aria-label="100% Wyze satisfaction guarantee">
            <span style={{ fontSize: 7, marginTop: 2 }}>Wyze<br />satisfaction<br />guarantee</span>
          </div>
          <div className="guarantee-text-wrap">
            <div className="guarantee-title">30-day hassle-free returns</div>
            <div className="guarantee-desc">
              If you're not totally in love with the product, we will refund you 100%.
            </div>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Cameras */}
        {selectedCameras.length > 0 && (
          <div className="sidebar-section">
            <div className="sidebar-section-label">Cameras</div>
            {selectedCameras.map(cam => (
              <div className="sidebar-item" key={cam.id}>
                <img
                  className="sidebar-item-img"
                  src={cam.colors ? cam.colors[colors[cam.id]].img : cam.img}
                  alt={cam.name}
                />
                <span className="sidebar-item-name">{cam.name}</span>
                <SidebarStepper
                  value={quantities[cam.id]}
                  onChange={v => handleQtyChange(cam.id, v)}
                />
                <div className="sidebar-item-price">
                  {cam.salePrice && (
                    <span className="sidebar-price-orig">
                      ${(cam.originalPrice * quantities[cam.id]).toFixed(2)}
                    </span>
                  )}
                  <span className="sidebar-price-sale">
                    ${((cam.salePrice ?? cam.originalPrice) * quantities[cam.id]).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="sidebar-divider" />

        {/* Sensors */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Sensors</div>
          <div className="sidebar-item">
            <div style={{ width: 32, height: 32, background: '#f0f4f7', borderRadius: 4, flexShrink: 0, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <IconSensor />
            </div>
            <span className="sidebar-item-name">Wyze Sense Motion Sensor</span>
            <SidebarStepper value={2} onChange={() => {}} />
            <div className="sidebar-item-price">
              <span className="sidebar-price-sale">$59.98</span>
            </div>
          </div>
          <div className="sidebar-item">
            <div style={{ width: 32, height: 32, background: '#f0f4f7', borderRadius: 4, flexShrink: 0, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <IconSensor />
            </div>
            <span className="sidebar-item-name">Wyze Sense Hub (Required)</span>
            <SidebarStepper value={1} onChange={() => {}} />
            <div className="sidebar-item-price">
              <span className="sidebar-price-orig">$29.92</span>
              <span className="sidebar-price-sale" style={{ color: 'var(--wyze-purple)' }}>FREE</span>
            </div>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Accessories */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Accessories</div>
          <div className="sidebar-item">
            <div style={{ width: 32, height: 32, background: '#f0f4f7', borderRadius: 4, flexShrink: 0, display:'flex', alignItems:'center', justifyContent:'center', fontSize: 10, fontWeight: 700, color: '#525963' }}>
              SD
            </div>
            <span className="sidebar-item-name">Wyze MicroSD Card (256GB)</span>
            <SidebarStepper value={2} onChange={() => {}} />
            <div className="sidebar-item-price">
              <span className="sidebar-price-sale">$41.96</span>
            </div>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Plan */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Plan</div>
          <div className="sidebar-plan-row">
            <div className="plan-logo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5"/>
                <path d="M5 8l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="plan-name">Cam <span>Unlimited</span></span>
            <div className="plan-prices">
              <span className="plan-price-orig">$12.99/mo</span>
              <span className="plan-price-sale">$9.99/mo</span>
            </div>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Shipping */}
        <div className="shipping-row">
          <span className="shipping-label">
            <IconTruck /> Fast Shipping
          </span>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--gray-600)', textDecoration: 'line-through' }}>$5.99</span>
            <span className="free-tag">FREE</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Total */}
        <div className="sidebar-total-wrap">
          <div className="monthly-badge">as low as $19.19/mo</div>
          <div className="total-row">
            <span className="total-orig">${grandOrig.toFixed(2)}</span>
            <span className="total-sale">${grandSale.toFixed(2)}</span>
          </div>
          <div className="savings-note">
            Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
          </div>
        </div>

        <button className="checkout-btn" id="checkout-btn">Checkout</button>
        <div className="save-later">Save my system for later</div>
      </aside>

    </div>
  )
}
