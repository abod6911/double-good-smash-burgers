import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Pencil } from 'lucide-react';
import { BurgerLayer, SideId } from '../types/burger';
import { SIDE_MAP } from '../config/assets';

interface ThermalReceiptProps {
  layers: BurgerLayer[];
  selectedSide: SideId | null;
  totalPrice: number;
  onCheckout: () => void;
  onEditBurger: () => void;
}

interface AggregatedLine {
  key: string;
  name: string;
  qty: number;
  subtotal: number;
}

/** Smoothly counts up/down displayed total when sides change */
const AnimatedTotal: React.FC<{ value: number }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (Math.abs(diff) < 0.01) {
      setDisplay(value);
      return;
    }

    const duration = 280;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>${display.toFixed(2)}</span>;
};

export const ThermalReceipt: React.FC<ThermalReceiptProps> = ({
  layers,
  selectedSide,
  totalPrice,
  onCheckout,
  onEditBurger,
}) => {
  // Aggregate layers by itemId preserving first appearance order
  const lineMap = new Map<string, AggregatedLine>();
  layers.forEach((layer) => {
    const existing = lineMap.get(layer.itemId);
    if (existing) {
      existing.qty += 1;
      existing.subtotal += layer.price;
    } else {
      lineMap.set(layer.itemId, {
        key: layer.itemId,
        name: layer.name,
        qty: 1,
        subtotal: layer.price,
      });
    }
  });

  const lines = Array.from(lineMap.values());
  if (selectedSide && SIDE_MAP[selectedSide]) {
    const side = SIDE_MAP[selectedSide];
    lines.push({
      key: `side-${side.id}`,
      name: side.name,
      qty: 1,
      subtotal: side.price,
    });
  }

  return (
    <motion.div
      key="thermal-receipt"
      initial={{ opacity: 0, x: -36, rotate: -4, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, rotate: -1.5, scale: 1 }}
      exit={{ opacity: 0, x: -30, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      className="flex flex-col items-center w-full max-w-[275px]"
    >
      {/* Physical Thermal Paper Card */}
      <div className="relative w-full bg-[#FAF7F0] text-[#1C1815] shadow-[0_18px_36px_rgba(28,24,21,0.22)] px-5 py-6">
        {/* Top Serrated Edge */}
        <div
          className="absolute -top-2 left-0 right-0 h-2"
          style={{
            backgroundImage:
              'radial-gradient(circle at 6px 0px, transparent 5px, #FAF7F0 5.5px)',
            backgroundSize: '12px 8px',
          }}
        />

        {/* Receipt Header */}
        <div className="font-mono-receipt text-center">
          <div className="font-display text-base tracking-tight text-[#1C1815]">
            DOUBLE GOOD
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-[#5C4734] mt-0.5">
            Custom Smash Order
          </div>
          <div className="text-[11px] text-[#1C1815]/40 my-2.5 overflow-hidden whitespace-nowrap">
            --------------------------------
          </div>
        </div>

        {/* Aggregated Line Items */}
        <div className="font-mono-receipt text-[11px] space-y-1.5 max-h-[200px] overflow-y-auto no-scrollbar pr-0.5">
          <AnimatePresence initial={false}>
            {lines.map((line) => (
              <motion.div
                key={line.key}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-baseline justify-between gap-2"
              >
                <span className="truncate font-medium">
                  {line.qty}x {line.name}
                </span>
                <span className="flex-1 border-b border-dotted border-[#1C1815]/25 mx-1" />
                <span className="font-semibold tabular-nums">
                  ${line.subtotal.toFixed(2)}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Divider & Total */}
        <div className="font-mono-receipt">
          <div className="text-[11px] text-[#1C1815]/40 my-2.5 overflow-hidden whitespace-nowrap">
            --------------------------------
          </div>
          <div className="flex items-center justify-between text-sm font-bold">
            <span>TOTAL</span>
            <span className="text-base tabular-nums">
              <AnimatedTotal value={totalPrice} />
            </span>
          </div>
        </div>

        {/* Bottom Serrated Edge */}
        <div
          className="absolute -bottom-2 left-0 right-0 h-2"
          style={{
            backgroundImage:
              'radial-gradient(circle at 6px 8px, transparent 5px, #FAF7F0 5.5px)',
            backgroundSize: '12px 8px',
          }}
        />
      </div>

      {/* Actions Directly Beneath Receipt */}
      <div className="mt-5 flex flex-col items-center gap-2.5 w-full">
        <motion.button
          type="button"
          onClick={onCheckout}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#1B43E6] hover:bg-[#E8382A] text-[#FAF7F0] font-bold text-sm px-6 py-3 rounded-full shadow-[0_10px_22px_rgba(27,67,230,0.3)] hover:shadow-[0_10px_22px_rgba(232,56,42,0.35)] transition-colors duration-200 cursor-pointer"
        >
          <span>Checkout</span>
          <ArrowUpRight className="w-4 h-4" />
        </motion.button>

        <button
          type="button"
          onClick={onEditBurger}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C1815]/75 hover:text-[#1C1815] px-4 py-1.5 rounded-full bg-[#FAF7F0]/55 hover:bg-[#FAF7F0]/85 transition-colors cursor-pointer"
        >
          <Pencil className="w-3 h-3" />
          <span>Edit burger</span>
        </button>
      </div>
    </motion.div>
  );
};
