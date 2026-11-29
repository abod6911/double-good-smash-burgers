import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BurgerLayer, SideId } from '../types/burger';
import { BurgerStack } from './BurgerStack';
import { SideCartonArtwork } from './SvgArtwork';
import { SIDE_MAP } from '../config/assets';

interface BurgerCanvasProps {
  layers: BurgerLayer[];
  selectedSide: SideId | null;
  onRemoveSide: () => void;
  burgerDropRef: React.RefObject<HTMLDivElement | null>;
  sideDropRef: React.RefObject<HTMLDivElement | null>;
  isDraggingIngredient: boolean;
  isDraggingSide: boolean;
  activeSauceId: string | null;
}

export const BurgerCanvas: React.FC<BurgerCanvasProps> = ({
  layers,
  selectedSide,
  onRemoveSide,
  burgerDropRef,
  sideDropRef,
  isDraggingIngredient,
  isDraggingSide,
  activeSauceId,
}) => {
  const hasLayers = layers.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className="relative flex flex-col items-center justify-center w-full max-w-[540px] select-none"
    >
      {/* Folded Back Lid resting behind the open box */}
      <div className="relative w-[88%] h-10 sm:h-12 bg-gradient-to-b from-[#E5B11D] to-[#F7C631] rounded-t-2xl border-2 border-[#DDA518] border-b-0 shadow-[0_-6px_16px_rgba(42,26,11,0.12)] flex items-center justify-center overflow-hidden -mb-1 z-0">
        <div className="w-24 h-1.5 rounded-full bg-[#C9920F]/45" />
      </div>

      {/* Main Opened Dual-Compartment Takeout Box */}
      <div className="relative w-full aspect-[1.52/1] bg-[#F7C631] rounded-[26px] p-2.5 sm:p-3.5 border-2 border-[#DDA518] shadow-[0_24px_48px_rgba(36,22,8,0.28),0_4px_0_#C9920F,inset_0_2px_4px_rgba(255,244,195,0.65)] z-10">
        {/* Inner Cardboard Rim & Depth */}
        <div className="relative w-full h-full rounded-[18px] bg-[#FAF7F0] border-2 border-[#C9920F]/55 shadow-[inset_0_8px_18px_rgba(28,24,21,0.18)] overflow-hidden grid grid-cols-[1.22fr_0.78fr]">
          {/* Greaseproof Wax Paper Repeating Micro-Logo Pattern */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.13]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="wax-logos"
                width="86"
                height="58"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-18)"
              >
                <text
                  x="8"
                  y="22"
                  fill="#1B43E6"
                  fontSize="8.5"
                  fontWeight="900"
                  fontFamily="Archivo Black, sans-serif"
                >
                  DOUBLE
                </text>
                <text
                  x="8"
                  y="31"
                  fill="#1B43E6"
                  fontSize="8.5"
                  fontWeight="900"
                  fontFamily="Archivo Black, sans-serif"
                >
                  GOOD
                </text>
                <circle cx="58" cy="24" r="2.2" fill="#E8382A" />
                <text
                  x="48"
                  y="50"
                  fill="#E8382A"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SMASH!
                </text>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wax-logos)" />
          </svg>

          {/* Left Compartment: Burger Assembly Zone */}
          <div
            ref={burgerDropRef}
            className={`relative h-full flex flex-col items-center justify-end pb-4 sm:pb-6 border-r-2 border-dashed border-[#DDA518]/65 transition-colors duration-200 ${
              isDraggingIngredient ? 'bg-[#F7C631]/18' : ''
            }`}
          >
            {!hasLayers && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none"
              >
                <div
                  className={`w-36 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center transition-colors ${
                    isDraggingIngredient
                      ? 'border-[#1B43E6] bg-[#1B43E6]/5'
                      : 'border-[#1C1815]/20'
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#1C1815]/50">
                    Stack Burger Here
                  </span>
                  <span className="text-[10px] text-[#1C1815]/40 mt-0.5">
                    Click or drag items
                  </span>
                </div>
              </motion.div>
            )}

            <BurgerStack layers={layers} activeSauceId={activeSauceId} />
          </div>

          {/* Right Compartment: Sides Zone */}
          <div
            ref={sideDropRef}
            className={`relative h-full flex flex-col items-center justify-center p-3 transition-colors duration-200 ${
              isDraggingSide ? 'bg-[#1B43E6]/10' : ''
            }`}
          >
            <AnimatePresence mode="wait">
              {selectedSide ? (
                <motion.button
                  key={selectedSide}
                  type="button"
                  onClick={onRemoveSide}
                  title="Click to remove side"
                  initial={{ y: -60, scale: 1.15, opacity: 0, rotate: -6 }}
                  animate={{ y: 0, scale: 1, opacity: 1, rotate: 2 }}
                  exit={{ y: -30, scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1.05, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative flex flex-col items-center justify-center cursor-pointer focus:outline-none"
                >
                  <SideCartonArtwork
                    id={selectedSide}
                    className="w-24 sm:w-28 h-auto drop-shadow-[0_10px_14px_rgba(28,24,21,0.22)]"
                  />
                  <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1C1815]/80 text-[#FAF7F0] text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Remove {SIDE_MAP[selectedSide]?.name}
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key="side-placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`flex flex-col items-center justify-center text-center px-2 py-4 rounded-2xl border-2 border-dashed transition-colors ${
                    isDraggingSide
                      ? 'border-[#1B43E6] bg-[#1B43E6]/5'
                      : 'border-[#1C1815]/15'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C1815]/45 leading-tight">
                    + Add Something
                    <br />
                    On The Side
                  </span>
                  <svg
                    width="24"
                    height="14"
                    viewBox="0 0 24 14"
                    fill="none"
                    className="mt-1.5 text-[#1C1815]/35"
                  >
                    <path
                      d="M2 7 H20 M15 2 L21 7 L15 12"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
