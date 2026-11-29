import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, X } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  totalPrice: number;
  onClose: () => void;
  onBuildAnother: () => void;
  onOrderConfirmed: () => void;
}

const PICKUP_OPTIONS = [
  'As soon as possible · 20 min',
  'In 30 minutes',
  'In 45 minutes',
  'In 1 hour',
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  totalPrice,
  onClose,
  onBuildAnother,
  onOrderConfirmed,
}) => {
  const [name, setName] = useState('');
  const [pickupTime, setPickupTime] = useState(PICKUP_OPTIONS[0]);
  const [confirmed, setConfirmed] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('DG-408');
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  useEffect(() => {
    if (!isOpen) {
      setConfirmed(false);
      setName('');
      setPickupTime(PICKUP_OPTIONS[0]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!confirmed) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [confirmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const randomNum = Math.floor(300 + Math.random() * 699);
    setTicketNumber(`DG-${randomNum}`);

    const mins = pickupTime.includes('30')
      ? 30
      : pickupTime.includes('45')
        ? 45
        : pickupTime.includes('1 hour')
          ? 60
          : 20;
    setSecondsLeft(mins * 60);
    setConfirmed(true);
    onOrderConfirmed();
  };

  const formattedCountdown = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1815]/30 backdrop-blur-md"
        >
          <motion.div
            key="checkout-card"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="relative w-full max-w-md bg-[#F7C631] text-[#1C1815] rounded-[28px] p-7 sm:p-8 shadow-[0_28px_60px_rgba(28,24,21,0.38)] border-2 border-[#DDA518]"
          >
            {/* Top-Right Circular Royal-Blue Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#1B43E6] hover:bg-[#1435B8] text-[#FAF7F0] flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <AnimatePresence mode="wait">
              {!confirmed ? (
                <motion.form
                  key="checkout-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col"
                >
                  <h2 className="font-display text-3xl sm:text-[34px] leading-[0.98] tracking-tight pr-10">
                    Good food.
                    <br />
                    Coming your way.
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1815]/75 mb-1.5">
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0]/45 border border-[#1C1815]/15 text-[#1C1815] placeholder:text-[#1C1815]/45 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#1B43E6] focus:bg-[#FAF7F0]/75 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1815]/75 mb-1.5">
                        Pickup time
                      </label>
                      <div className="relative">
                        <select
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full appearance-none px-4 py-3 rounded-xl bg-[#FAF7F0]/45 border border-[#1C1815]/15 text-[#1C1815] font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#1B43E6] focus:bg-[#FAF7F0]/75 transition-all pr-10"
                        >
                          {PICKUP_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <Clock className="w-4 h-4 text-[#1C1815]/55 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Divider & Summary Row */}
                  <div className="my-6 border-t border-[#1C1815]/15 pt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1C1815]/75">
                      Your total
                    </span>
                    <span className="font-display text-2xl text-[#1C1815] tabular-nums">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1B43E6] hover:bg-[#1435B8] text-[#FAF7F0] font-bold text-sm py-3.5 rounded-full shadow-[0_10px_24px_rgba(27,67,230,0.32)] transition-colors cursor-pointer"
                  >
                    <span>Place my order</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="order-confirmed"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="flex flex-col items-center text-center py-2"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="w-16 h-16 rounded-full bg-[#1B43E6] text-[#FAF7F0] flex items-center justify-center shadow-lg mb-4"
                  >
                    <CheckCircle2 className="w-9 h-9" />
                  </motion.div>

                  <span className="px-3 py-1 rounded-full bg-[#FAF7F0] text-[#1B43E6] font-mono-receipt font-bold text-xs tracking-wider shadow-xs">
                    #{ticketNumber}
                  </span>

                  <h2 className="font-display text-3xl leading-tight mt-3">
                    Order fired, {name.trim()}!
                  </h2>
                  <p className="text-sm font-medium text-[#1C1815]/80 mt-2 max-w-xs">
                    Your smash burger is hitting the flat-top now. Ready in:
                  </p>

                  <div className="my-5 px-6 py-3 rounded-2xl bg-[#FAF7F0]/60 border border-[#1C1815]/10">
                    <span className="font-mono-receipt text-2xl font-bold tracking-wider tabular-nums text-[#1C1815]">
                      {formattedCountdown}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    onClick={onBuildAnother}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full bg-[#1B43E6] hover:bg-[#1435B8] text-[#FAF7F0] font-bold text-sm py-3.5 rounded-full shadow-[0_10px_24px_rgba(27,67,230,0.32)] transition-colors cursor-pointer"
                  >
                    Build another burger
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
