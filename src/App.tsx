import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BurgerLayer,
  IngredientDefinition,
  SauceDefinition,
  SauceId,
  SideDefinition,
  SideId,
  Stage,
} from './types/burger';
import { INGREDIENT_MAP, SIDE_MAP } from './config/assets';
import { soundFX } from './utils/sound';
import { RedHandCursor } from './components/RedHandCursor';
import { HeroBox } from './components/HeroBox';
import { BurgerCanvas } from './components/BurgerCanvas';
import { IngredientTray } from './components/IngredientTray';
import { SauceBar } from './components/SauceBar';
import { SidesMenu } from './components/SidesMenu';
import { ThermalReceipt } from './components/ThermalReceipt';
import { CheckoutModal } from './components/CheckoutModal';

const DETERMINISTIC_ROTATIONS = [-2.2, 1.8, -1.4, 2.5, -2.8, 1.2, -1.9, 2.1];

function isPointInsideRect(
  point: { x: number; y: number },
  rect: DOMRect | undefined,
  padding = 44
): boolean {
  if (!rect) return false;
  return (
    point.x >= rect.left - padding &&
    point.x <= rect.right + padding &&
    point.y >= rect.top - padding &&
    point.y <= rect.bottom + padding
  );
}

export function App() {
  const [stage, setStage] = useState<Stage>('HERO_CLOSED');
  const [layers, setLayers] = useState<BurgerLayer[]>([]);
  const [selectedSide, setSelectedSide] = useState<SideId | null>(null);
  const [activeSauceId, setActiveSauceId] = useState<SauceId | null>(null);
  const [muted, setMuted] = useState(false);

  const [isDraggingIngredient, setIsDraggingIngredient] = useState(false);
  const [isDraggingSide, setIsDraggingSide] = useState(false);
  const [isDraggingSauce, setIsDraggingSauce] = useState(false);

  const burgerDropRef = useRef<HTMLDivElement>(null);
  const sideDropRef = useRef<HTMLDivElement>(null);
  const uidCounter = useRef(1);

  const nextUid = (prefix: string) => {
    uidCounter.current += 1;
    return `${prefix}-${uidCounter.current}`;
  };

  const hasBottomBun = useMemo(
    () => layers.some((l) => l.itemId === 'bottom-bun'),
    [layers]
  );

  const hasFilling = useMemo(
    () =>
      layers.some(
        (l) => l.itemId !== 'bottom-bun' && l.itemId !== 'top-bun'
      ),
    [layers]
  );

  const totalPrice = useMemo(() => {
    const burgerSum = layers.reduce((sum, l) => sum + l.price, 0);
    const sideSum = selectedSide ? SIDE_MAP[selectedSide].price : 0;
    return burgerSum + sideSum;
  }, [layers, selectedSide]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFX.setMuted(next);
  };

  const handleOpenBox = useCallback(() => {
    soundFX.playPaperRustle();
    setStage('BUILDING');
  }, []);

  const handleStartOver = useCallback(() => {
    soundFX.playPaperRustle();
    setLayers([]);
    setSelectedSide(null);
    setActiveSauceId(null);
    setStage('HERO_CLOSED');
  }, []);

  const handleResetBox = useCallback(() => {
    soundFX.playPaperRustle();
    setLayers([]);
    setSelectedSide(null);
    setActiveSauceId(null);
    setStage('BUILDING');
  }, []);

  const handleAddIngredient = useCallback(
    (item: IngredientDefinition) => {
      if (stage !== 'BUILDING') return;

      const newLayers: BurgerLayer[] = [];
      let currentCount = layers.length;

      // Smart culinary flow: lay Bottom Bun automatically if missing
      if (!hasBottomBun && item.id !== 'bottom-bun') {
        const bottomBun = INGREDIENT_MAP['bottom-bun'];
        newLayers.push({
          uid: nextUid('bottom-bun'),
          itemId: bottomBun.id,
          name: bottomBun.name,
          price: bottomBun.price,
          category: bottomBun.category,
          thickness: bottomBun.thickness,
          rotation: DETERMINISTIC_ROTATIONS[currentCount % DETERMINISTIC_ROTATIONS.length],
        });
        currentCount += 1;
      }

      newLayers.push({
        uid: nextUid(item.id),
        itemId: item.id,
        name: item.name,
        price: item.price,
        category: item.category,
        thickness: item.thickness,
        rotation: DETERMINISTIC_ROTATIONS[currentCount % DETERMINISTIC_ROTATIONS.length],
      });

      soundFX.playPop(item.id === 'top-bun' ? 0.85 : 1 + (currentCount % 4) * 0.06);
      setLayers((prev) => [...prev, ...newLayers]);

      if (item.id === 'top-bun') {
        setTimeout(() => {
          soundFX.playPaperRustle();
          setStage('RECEIPT_REVIEW');
        }, 380);
      }
    },
    [stage, layers.length, hasBottomBun]
  );

  const handleAddSauce = useCallback(
    (sauce: SauceDefinition) => {
      if (stage !== 'BUILDING' || activeSauceId) return;

      setActiveSauceId(sauce.id);
      soundFX.playSquish();

      const newLayers: BurgerLayer[] = [];
      let currentCount = layers.length;

      if (!hasBottomBun) {
        const bottomBun = INGREDIENT_MAP['bottom-bun'];
        newLayers.push({
          uid: nextUid('bottom-bun'),
          itemId: bottomBun.id,
          name: bottomBun.name,
          price: bottomBun.price,
          category: bottomBun.category,
          thickness: bottomBun.thickness,
          rotation: DETERMINISTIC_ROTATIONS[currentCount % DETERMINISTIC_ROTATIONS.length],
        });
        currentCount += 1;
      }

      newLayers.push({
        uid: nextUid(sauce.id),
        itemId: sauce.id,
        name: sauce.name,
        price: sauce.price,
        category: 'sauce',
        thickness: 4,
        rotation: 0,
        sauceColor: sauce.drizzleColor,
        sauceHighlight: sauce.drizzleHighlight,
      });

      setLayers((prev) => [...prev, ...newLayers]);

      // Un-tilt bottle after drizzle completes
      setTimeout(() => {
        setActiveSauceId(null);
      }, 650);
    },
    [stage, activeSauceId, layers.length, hasBottomBun]
  );

  const handleSelectSide = useCallback((side: SideDefinition) => {
    soundFX.playPop(1.1);
    setSelectedSide((prev) => (prev === side.id ? null : side.id));
  }, []);

  const handleUndoLayer = useCallback(() => {
    if (layers.length === 0) return;
    soundFX.playPop(0.8);
    setLayers((prev) => prev.slice(0, -1));
  }, [layers.length]);

  const handleEditBurger = useCallback(() => {
    soundFX.playPaperRustle();
    setLayers((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].itemId === 'top-bun') {
        return prev.slice(0, -1);
      }
      return prev;
    });
    setStage('BUILDING');
  }, []);

  const handleIngredientDragEnd = useCallback(
    (item: IngredientDefinition, point: { x: number; y: number }) => {
      const rect = burgerDropRef.current?.getBoundingClientRect();
      if (isPointInsideRect(point, rect, 56)) {
        handleAddIngredient(item);
      }
    },
    [handleAddIngredient]
  );

  const handleSauceDragEnd = useCallback(
    (sauce: SauceDefinition, point: { x: number; y: number }) => {
      const rect = burgerDropRef.current?.getBoundingClientRect();
      if (isPointInsideRect(point, rect, 64)) {
        handleAddSauce(sauce);
      }
    },
    [handleAddSauce]
  );

  const handleSideDragEnd = useCallback(
    (side: SideDefinition, point: { x: number; y: number }) => {
      const sideRect = sideDropRef.current?.getBoundingClientRect();
      const burgerRect = burgerDropRef.current?.getBoundingClientRect();
      if (
        isPointInsideRect(point, sideRect, 64) ||
        isPointInsideRect(point, burgerRect, 30)
      ) {
        soundFX.playPop(1.1);
        setSelectedSide(side.id);
      }
    },
    []
  );

  // Dynamic Bottom Bar Copy & Actions
  const bottomPrimary = useMemo(() => {
    if (stage === 'HERO_CLOSED') {
      return {
        label: 'Open box & build',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        action: handleOpenBox,
      };
    }
    if (stage === 'RECEIPT_REVIEW' || stage === 'CHECKOUT_MODAL') {
      return {
        label: 'Your box is ready!',
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        action: () => setStage('CHECKOUT_MODAL'),
      };
    }
    if (layers.length === 0) {
      return {
        label: 'Click or drag ingredients',
        icon: null,
        action: () => handleAddIngredient(INGREDIENT_MAP['bottom-bun']),
      };
    }
    if (!hasFilling) {
      return {
        label: 'Stack patties & toppings',
        icon: null,
        action: () => handleAddIngredient(INGREDIENT_MAP['smash-patty']),
      };
    }
    return {
      label: 'Add top bun to finish',
      icon: <ArrowRight className="w-3.5 h-3.5" />,
      action: () => handleAddIngredient(INGREDIENT_MAP['top-bun']),
    };
  }, [stage, layers.length, hasFilling, handleOpenBox, handleAddIngredient]);

  const bottomSecondary = useMemo(() => {
    if (stage === 'HERO_CLOSED') {
      return {
        label: 'Menu ↗',
        action: handleOpenBox,
      };
    }
    if (stage === 'RECEIPT_REVIEW') {
      return {
        label: 'Edit burger',
        action: handleEditBurger,
      };
    }
    if (layers.length > 0) {
      return {
        label: 'Undo layer',
        icon: <Undo2 className="w-3.5 h-3.5" />,
        action: handleUndoLayer,
      };
    }
    return {
      label: 'Reset',
      action: handleResetBox,
    };
  }, [
    stage,
    layers.length,
    handleOpenBox,
    handleEditBurger,
    handleUndoLayer,
    handleResetBox,
  ]);

  const isCursorActive =
    stage === 'BUILDING' || stage === 'RECEIPT_REVIEW';
  const isGrabbing =
    isDraggingIngredient || isDraggingSide || isDraggingSauce;

  return (
    <div className="relative w-screen h-[100dvh] wood-countertop overflow-hidden flex flex-col justify-between">
      {/* Custom Red Hand Cursor on Desktop Workspace */}
      <RedHandCursor active={isCursorActive} isGrabbing={isGrabbing} />

      {/* 1. Persistent Top Bar (Floating, Transparent over Wood Canvas) */}
      <header className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-9 py-4 flex items-center justify-between pointer-events-none">
        {/* Left: Stacked Cobalt-Blue Brand Mark + Tiny Uppercase Tagline */}
        <button
          type="button"
          onClick={handleStartOver}
          className="pointer-events-auto flex items-center gap-3 group cursor-pointer focus:outline-none text-left"
        >
          <div className="font-display text-[17px] sm:text-[20px] leading-[0.86] tracking-tight text-[#1B43E6] group-hover:scale-[1.03] transition-transform">
            DOUBLE
            <br />
            GOOD
          </div>
          <div className="h-6 w-px bg-[#1C1815]/15 hidden sm:block" />
          <div className="hidden sm:flex flex-col text-[9px] font-extrabold uppercase tracking-[0.14em] leading-[1.2] text-[#1C1815]/75">
            <span>SMASH BURGERS</span>
            <span className="text-[#E8382A]">BUILT BY YOU</span>
          </div>
        </button>

        {/* Right: Sound Toggle + Start Building / Start Over Pill */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="w-9 h-9 rounded-full bg-[#FAF7F0]/80 hover:bg-[#FAF7F0] text-[#1C1815] flex items-center justify-center shadow-sm border border-[#1C1815]/10 transition-transform hover:scale-105 cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-[#1C1815]/60" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#1B43E6]" />
            )}
          </button>

          {stage === 'HERO_CLOSED' ? (
            <button
              type="button"
              onClick={handleOpenBox}
              className="inline-flex items-center gap-1.5 bg-[#FAF7F0] hover:bg-white text-[#1C1815] text-xs font-bold px-4 py-2 rounded-full shadow-sm border border-[#1C1815]/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Start building</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex items-center gap-1.5 bg-[#FAF7F0] hover:bg-white text-[#1C1815] text-xs font-bold px-4 py-2 rounded-full shadow-sm border border-[#1C1815]/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Start over</span>
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Main Single-Canvas Stage Area */}
      <main className="relative flex-1 w-full h-full overflow-hidden">
        <AnimatePresence mode="wait">
          {stage === 'HERO_CLOSED' ? (
            <HeroBox key="hero-box" onOpenBox={handleOpenBox} />
          ) : (
            <motion.div
              key="builder-workspace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full h-full pt-14 sm:pt-16 pb-16 px-4 sm:px-8 max-w-[1380px] mx-auto flex flex-col justify-between lg:grid lg:grid-cols-[270px_1fr_200px] lg:items-center lg:gap-6"
            >
              {/* Desktop Left Zone: Ingredients Grid OR Thermal Receipt */}
              <div className="hidden lg:flex items-center justify-start h-full">
                <AnimatePresence mode="wait">
                  {stage === 'BUILDING' ? (
                    <IngredientTray
                      key="desktop-tray"
                      hasBottomBun={hasBottomBun}
                      hasFilling={hasFilling}
                      onAddIngredient={handleAddIngredient}
                      onDragEndToBox={handleIngredientDragEnd}
                      onDragStateChange={setIsDraggingIngredient}
                    />
                  ) : (
                    <ThermalReceipt
                      key="desktop-receipt"
                      layers={layers}
                      selectedSide={selectedSide}
                      totalPrice={totalPrice}
                      onCheckout={() => setStage('CHECKOUT_MODAL')}
                      onEditBurger={handleEditBurger}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Center Zone: Top Sauce Bottles + Opened Takeout Box */}
              <div className="flex flex-col items-center justify-center flex-1 lg:h-full gap-2 sm:gap-3">
                <SauceBar
                  activeSauceId={activeSauceId}
                  disabled={stage !== 'BUILDING'}
                  onAddSauce={handleAddSauce}
                  onDragEndToBox={handleSauceDragEnd}
                  onDragStateChange={setIsDraggingSauce}
                />

                <BurgerCanvas
                  layers={layers}
                  selectedSide={selectedSide}
                  onRemoveSide={() => setSelectedSide(null)}
                  burgerDropRef={burgerDropRef}
                  sideDropRef={sideDropRef}
                  isDraggingIngredient={isDraggingIngredient || isDraggingSauce}
                  isDraggingSide={isDraggingSide}
                  activeSauceId={activeSauceId}
                />
              </div>

              {/* Desktop Right Zone: Better Together Sides Menu */}
              <div className="hidden lg:flex items-center justify-end h-full">
                <SidesMenu
                  selectedSide={selectedSide}
                  onSelectSide={handleSelectSide}
                  onDragEndToBox={handleSideDragEnd}
                  onDragStateChange={setIsDraggingSide}
                />
              </div>

              {/* Tablet / Mobile Bottom Dock (Preserves full flow on smaller screens) */}
              <div className="lg:hidden w-full overflow-x-auto no-scrollbar py-2 flex items-center justify-start sm:justify-center gap-6">
                {stage === 'BUILDING' ? (
                  <>
                    <IngredientTray
                      hasBottomBun={hasBottomBun}
                      hasFilling={hasFilling}
                      onAddIngredient={handleAddIngredient}
                      onDragEndToBox={handleIngredientDragEnd}
                      onDragStateChange={setIsDraggingIngredient}
                    />
                    <SidesMenu
                      selectedSide={selectedSide}
                      onSelectSide={handleSelectSide}
                      onDragEndToBox={handleSideDragEnd}
                      onDragStateChange={setIsDraggingSide}
                    />
                  </>
                ) : (
                  <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 pb-4">
                    <ThermalReceipt
                      layers={layers}
                      selectedSide={selectedSide}
                      totalPrice={totalPrice}
                      onCheckout={() => setStage('CHECKOUT_MODAL')}
                      onEditBurger={handleEditBurger}
                    />
                    <SidesMenu
                      selectedSide={selectedSide}
                      onSelectSide={handleSelectSide}
                      onDragEndToBox={handleSideDragEnd}
                      onDragStateChange={setIsDraggingSide}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 2. Persistent Bottom Floating Pill Bar */}
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2.5 pointer-events-auto">
        <motion.button
          type="button"
          onClick={bottomPrimary.action}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 bg-[#1B43E6] hover:bg-[#1435B8] text-[#FAF7F0] text-xs font-bold px-5 py-2.5 rounded-full shadow-[0_8px_20px_rgba(27,67,230,0.3)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{bottomPrimary.label}</span>
          {bottomPrimary.icon}
        </motion.button>

        <motion.button
          type="button"
          onClick={bottomSecondary.action}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-1.5 bg-[#FAF7F0]/85 hover:bg-[#FAF7F0] backdrop-blur-sm text-[#1C1815] text-xs font-bold px-4 py-2.5 rounded-full shadow-sm border border-[#1C1815]/10 transition-colors cursor-pointer whitespace-nowrap"
        >
          {'icon' in bottomSecondary && bottomSecondary.icon}
          <span>{bottomSecondary.label}</span>
        </motion.button>
      </footer>

      {/* Stage 4: Checkout Modal */}
      <CheckoutModal
        isOpen={stage === 'CHECKOUT_MODAL'}
        totalPrice={totalPrice}
        onClose={() => setStage('RECEIPT_REVIEW')}
        onBuildAnother={handleResetBox}
        onOrderConfirmed={() => soundFX.playSuccess()}
      />
    </div>
  );
}

export default App;
