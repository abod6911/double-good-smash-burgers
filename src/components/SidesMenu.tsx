import React from 'react';
import { motion } from 'framer-motion';
import { SIDES } from '../config/assets';
import { SideDefinition, SideId } from '../types/burger';
import { SideCartonArtwork } from './SvgArtwork';

interface SidesMenuProps {
  selectedSide: SideId | null;
  onSelectSide: (side: SideDefinition) => void;
  onDragEndToBox: (
    side: SideDefinition,
    point: { x: number; y: number }
  ) => void;
  onDragStateChange: (dragging: boolean) => void;
}

export const SidesMenu: React.FC<SidesMenuProps> = ({
  selectedSide,
  onSelectSide,
  onDragEndToBox,
  onDragStateChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.08 }}
      className="flex flex-col items-center lg:items-end w-full max-w-[200px]"
    >
      {/* Royal-Blue Badge */}
      <div className="mb-3 px-4 py-1.5 rounded-full bg-[#1B43E6] shadow-[0_6px_14px_rgba(27,67,230,0.28)]">
        <span className="font-display text-xs uppercase tracking-wider text-[#F7C631]">
          Better together
        </span>
      </div>

      {/* 3 Branded Yellow Paper Sleeves */}
      <div className="flex flex-row lg:flex-col items-center gap-3 sm:gap-3.5">
        {SIDES.map((side, idx) => {
          const isSelected = selectedSide === side.id;

          return (
            <motion.div
              key={side.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 24,
                delay: 0.1 + idx * 0.05,
              }}
              className="flex flex-col items-center group"
            >
              <motion.button
                type="button"
                onClick={() => onSelectSide(side)}
                drag
                dragSnapToOrigin
                dragElastic={0.25}
                onDragStart={() => onDragStateChange(true)}
                onDragEnd={(_, info) => {
                  onDragStateChange(false);
                  onDragEndToBox(side, info.point);
                }}
                whileHover={{ scale: 1.07, y: -3 }}
                whileTap={{ scale: 0.94 }}
                className={`relative p-1.5 rounded-2xl transition-all cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'ring-2 ring-[#1B43E6] bg-[#FAF7F0]/65 shadow-[0_8px_18px_rgba(27,67,230,0.2)]'
                    : 'hover:bg-[#FAF7F0]/35'
                }`}
                aria-label={`Select ${side.name} ($${side.price.toFixed(2)})`}
              >
                <SideCartonArtwork
                  id={side.id}
                  className="w-16 sm:w-20 h-auto drop-shadow-[0_8px_12px_rgba(28,24,21,0.18)]"
                />
              </motion.button>

              <div className="mt-0.5 px-2.5 py-0.5 rounded-full bg-[#FAF7F0]/85 border border-[#1C1815]/10 shadow-xs whitespace-nowrap">
                <span className="text-[10px] font-bold text-[#1C1815]">
                  {side.name}
                </span>
                <span className="text-[10px] font-bold text-[#1B43E6] ml-1">
                  ${side.price.toFixed(2)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
