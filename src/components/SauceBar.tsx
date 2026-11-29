import React from 'react';
import { motion } from 'framer-motion';
import { SAUCES } from '../config/assets';
import { SauceDefinition, SauceId } from '../types/burger';
import { SauceBottleArtwork } from './SvgArtwork';

interface SauceBarProps {
  activeSauceId: SauceId | null;
  disabled: boolean;
  onAddSauce: (sauce: SauceDefinition) => void;
  onDragEndToBox: (
    sauce: SauceDefinition,
    point: { x: number; y: number }
  ) => void;
  onDragStateChange: (dragging: boolean) => void;
}

export const SauceBar: React.FC<SauceBarProps> = ({
  activeSauceId,
  disabled,
  onAddSauce,
  onDragEndToBox,
  onDragStateChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.08 }}
      className="flex items-end justify-center gap-4 sm:gap-7 z-30"
    >
      {SAUCES.map((sauce, idx) => {
        const isTilting = activeSauceId === sauce.id;

        // Calculate horizontal offset to center over the left burger compartment during pour
        const pourXOffset = idx === 0 ? 18 : idx === 1 ? -46 : -110;

        return (
          <motion.div
            key={sauce.id}
            className="relative flex flex-col items-center group"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 22,
              delay: idx * 0.05,
            }}
          >
            {/* Interactive Bottle */}
            <motion.button
              type="button"
              disabled={disabled || isTilting}
              onClick={() => onAddSauce(sauce)}
              drag={!disabled && !isTilting}
              dragSnapToOrigin
              dragElastic={0.25}
              onDragStart={() => onDragStateChange(true)}
              onDragEnd={(_, info) => {
                onDragStateChange(false);
                onDragEndToBox(sauce, info.point);
              }}
              whileHover={!disabled && !isTilting ? { y: -5, scale: 1.06 } : {}}
              whileTap={!disabled && !isTilting ? { scale: 0.96 } : {}}
              animate={
                isTilting
                  ? {
                      x: pourXOffset,
                      y: 88,
                      rotate: -138, // ~42 degrees downward tilt from upright
                      scale: 1.12,
                      zIndex: 60,
                    }
                  : {
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                      zIndex: 10,
                    }
              }
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 20,
              }}
              className="relative cursor-pointer focus:outline-none disabled:opacity-60"
              aria-label={`Drizzle ${sauce.name} ($${sauce.price.toFixed(2)})`}
            >
              <SauceBottleArtwork
                sauce={sauce}
                className="w-10 sm:w-12 h-auto drop-shadow-[0_10px_14px_rgba(28,24,21,0.22)]"
              />
            </motion.button>

            {/* Hover Label Pill */}
            <div className="mt-1 px-2.5 py-0.5 rounded-full bg-[#FAF7F0]/90 border border-[#1C1815]/10 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <span className="text-[10px] font-bold text-[#1C1815]">
                {sauce.shortName}
              </span>
              <span className="text-[10px] font-semibold text-[#1B43E6] ml-1">
                ${sauce.price.toFixed(2)}
              </span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
