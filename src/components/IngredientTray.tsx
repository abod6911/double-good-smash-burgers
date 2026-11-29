import React from 'react';
import { motion } from 'framer-motion';
import { INGREDIENTS } from '../config/assets';
import { IngredientDefinition } from '../types/burger';
import { TrayItemArtwork } from './SvgArtwork';

interface IngredientTrayProps {
  hasBottomBun: boolean;
  hasFilling: boolean;
  onAddIngredient: (item: IngredientDefinition) => void;
  onDragEndToBox: (
    item: IngredientDefinition,
    point: { x: number; y: number }
  ) => void;
  onDragStateChange: (dragging: boolean) => void;
}

export const IngredientTray: React.FC<IngredientTrayProps> = ({
  hasBottomBun,
  hasFilling,
  onAddIngredient,
  onDragEndToBox,
  onDragStateChange,
}) => {
  return (
    <motion.div
      key="ingredient-tray"
      initial={{ opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -28, transition: { duration: 0.22 } }}
      transition={{ type: 'spring', stiffness: 250, damping: 24 }}
      className="flex flex-col items-start w-full max-w-[270px]"
    >
      <div className="flex items-center justify-between w-full mb-2.5 px-1">
        <h2 className="font-display text-lg sm:text-xl tracking-tight text-[#1C1815]">
          Make it yours
        </h2>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C4734]">
          Click or Drag
        </span>
      </div>

      {/* 2-Column Food Prep Station Grid */}
      <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5 sm:gap-3 w-full">
        {INGREDIENTS.map((item, idx) => {
          const highlightBottomBun = !hasBottomBun && item.id === 'bottom-bun';
          const highlightTopBun = hasFilling && item.id === 'top-bun';
          const isHighlighted = highlightBottomBun || highlightTopBun;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 24,
                delay: idx * 0.04,
              }}
              className="relative flex flex-col items-center group"
            >
              <motion.button
                type="button"
                onClick={() => onAddIngredient(item)}
                drag
                dragSnapToOrigin
                dragElastic={0.25}
                onDragStart={() => onDragStateChange(true)}
                onDragEnd={(_, info) => {
                  onDragStateChange(false);
                  onDragEndToBox(item, info.point);
                }}
                whileHover={{ scale: 1.07, y: -3 }}
                whileTap={{ scale: 0.94 }}
                className={`relative p-2 rounded-2xl transition-shadow cursor-pointer focus:outline-none ${
                  isHighlighted
                    ? 'ring-2 ring-[#1B43E6] bg-[#FAF7F0]/60 shadow-[0_8px_18px_rgba(27,67,230,0.22)]'
                    : 'hover:bg-[#FAF7F0]/35'
                }`}
                aria-label={`Add ${item.name} ($${item.price.toFixed(2)})`}
              >
                <TrayItemArtwork id={item.id} />

                {isHighlighted && (
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-[#1B43E6] text-[#FAF7F0] text-[8px] font-extrabold uppercase tracking-wider shadow">
                    {highlightTopBun ? 'Finish' : 'Start'}
                  </span>
                )}
              </motion.button>

              {/* Translucent Pill Label + Price */}
              <div className="mt-1 px-2 py-0.5 rounded-full bg-[#FAF7F0]/85 border border-[#1C1815]/10 shadow-xs text-center whitespace-nowrap transition-transform group-hover:scale-105">
                <span className="text-[10px] font-bold text-[#1C1815]">
                  {item.name}
                </span>
                <span className="text-[10px] font-bold text-[#1B43E6] ml-1">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
