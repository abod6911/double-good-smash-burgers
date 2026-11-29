import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BurgerLayer, IngredientId } from '../types/burger';
import { BurgerLayerArtwork } from './SvgArtwork';

interface BurgerStackProps {
  layers: BurgerLayer[];
  activeSauceId: string | null;
}

export const BurgerStack: React.FC<BurgerStackProps> = ({ layers }) => {
  // Compute cumulative bottom offset for each layer
  let cumulativeBottom = 0;

  return (
    <div className="relative w-full h-full flex items-end justify-center pointer-events-none">
      <div className="relative w-48 sm:w-52 h-[220px] flex items-end justify-center">
        <AnimatePresence initial={false}>
          {layers.map((layer, index) => {
            const bottomOffset = cumulativeBottom;
            cumulativeBottom += layer.thickness;

            if (layer.category === 'sauce') {
              return (
                <motion.div
                  key={layer.uid}
                  style={{
                    bottom: `${bottomOffset + 8}px`,
                    zIndex: index + 10,
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.16 } }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 w-36 h-12 pointer-events-none"
                >
                  <svg
                    viewBox="0 0 180 54"
                    className="w-full h-full overflow-visible"
                    fill="none"
                  >
                    {/* Base sauce drizzle */}
                    <motion.path
                      d="M28 28 C44 10, 52 44, 72 24 C90 6, 98 44, 118 22 C134 6, 144 38, 156 22"
                      stroke={layer.sauceColor || '#E8382A'}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                    />
                    {/* Glossy specular highlight */}
                    <motion.path
                      d="M30 26 C44 12, 52 41, 72 22 C90 8, 98 41, 118 20 C134 8, 144 35, 154 20"
                      stroke={layer.sauceHighlight || '#FFFFFF'}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.72"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: 'easeInOut', delay: 0.04 }}
                    />
                  </svg>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={layer.uid}
                style={{
                  bottom: `${bottomOffset}px`,
                  zIndex: index + 10,
                }}
                initial={{
                  y: -90,
                  scale: 1.15,
                  opacity: 0,
                  rotate: layer.rotation * 2,
                }}
                animate={{
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  rotate: layer.rotation,
                }}
                exit={{
                  y: -40,
                  scale: 0.85,
                  opacity: 0,
                  transition: { duration: 0.18 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 22,
                }}
                className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center origin-center"
              >
                <BurgerLayerArtwork
                  id={layer.itemId as IngredientId}
                  className="w-40 sm:w-44 h-auto"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
