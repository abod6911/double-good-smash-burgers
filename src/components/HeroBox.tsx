import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroBoxProps {
  onOpenBox: () => void;
}

export const HeroBox: React.FC<HeroBoxProps> = ({ onOpenBox }) => {
  return (
    <motion.div
      key="hero-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.28 } }}
      className="relative w-full h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 sm:px-12 lg:px-20 pt-16 pb-24 max-w-7xl mx-auto gap-8 lg:gap-12"
    >
      {/* Left Column: Editorial Headline & Subcopy */}
      <motion.div
        initial={{ opacity: 0, x: -36 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -48, transition: { duration: 0.25 } }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="w-full lg:w-[44%] flex flex-col items-start text-left z-10"
      >
        <h1 className="font-display text-[44px] sm:text-[62px] lg:text-[72px] leading-[0.94] tracking-[-0.03em] text-[#1C1815]">
          Good things
          <br />
          come in
          <br />
          <span className="text-[#1B43E6]">layers.</span>
        </h1>
        <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.55] text-[#5C4734] max-w-md font-medium">
          Freshly smashed patties, crisp toppings, and house-made sauces. Unbox
          your order and stack it your way.
        </p>
      </motion.div>

      {/* Center-Right Focal Object: 3/4 Perspective Closed Yellow Takeout Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{
          opacity: 0,
          scale: 1.16,
          y: -12,
          transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
        className="w-full lg:w-[54%] flex flex-col items-center justify-center"
      >
        <motion.button
          type="button"
          onClick={onOpenBox}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="group relative cursor-pointer focus:outline-none"
          aria-label="Open DOUBLE GOOD takeout box"
        >
          {/* Realistic contact shadow on wooden counter */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-[84%] h-12 rounded-full bg-[#2A1A0B]/30 blur-xl transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#2A1A0B]/25" />

          {/* Closed 3/4 Perspective Takeout Box SVG */}
          <svg
            viewBox="0 0 460 320"
            className="w-[300px] sm:w-[390px] lg:w-[440px] h-auto drop-shadow-[0_18px_24px_rgba(40,24,10,0.22)]"
            fill="none"
          >
            <defs>
              <linearGradient id="lid-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBD85D" />
                <stop offset="55%" stopColor="#F7C631" />
                <stop offset="100%" stopColor="#E6B21E" />
              </linearGradient>
              <linearGradient id="front-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6B21E" />
                <stop offset="100%" stopColor="#C9920F" />
              </linearGradient>
              <linearGradient id="side-wall" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D6A015" />
                <stop offset="100%" stopColor="#B8820A" />
              </linearGradient>
            </defs>

            {/* Right side depth wall */}
            <path
              d="M368 78 L422 146 L406 238 L348 188 Z"
              fill="url(#side-wall)"
              stroke="#B27D0A"
              strokeWidth="1.5"
            />
            {/* Front cardboard wall */}
            <path
              d="M38 184 L350 246 L406 238 L422 146 L350 186 L38 134 Z"
              fill="url(#front-wall)"
              stroke="#B27D0A"
              strokeWidth="1.5"
            />
            {/* Front clasp tab */}
            <path
              d="M174 170 L236 182 L228 214 C226 220, 218 222, 202 219 L180 214 C172 212, 168 206, 170 198 Z"
              fill="#F7C631"
              stroke="#C9920F"
              strokeWidth="1.5"
            />

            {/* Top Lid */}
            <path
              d="M78 44 L368 78 L422 146 L350 186 L38 134 Z"
              fill="url(#lid-top)"
              stroke="#DDA518"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Subtle cardboard crease highlight */}
            <path
              d="M42 134 L349 184 L418 146"
              stroke="#FFE68A"
              strokeWidth="2"
              opacity="0.7"
            />

            {/* Lid Printed Graphics (Perspective-aligned) */}
            <g transform="translate(226, 112) rotate(8) skewX(-16)">
              {/* Monochrome Doodles */}
              <g stroke="#1C1815" strokeWidth="1.6" opacity="0.24" fill="none">
                {/* Mini doodle burger top-left */}
                <path d="M-112 -28 C-112 -36, -92 -36, -92 -28 Z" />
                <line x1="-114" y1="-24" x2="-90" y2="-24" />
                <path d="M-112 -20 H-92 C-92 -16, -112 -16, -112 -20 Z" />
                {/* Mini doodle fries bottom-right */}
                <path d="M84 10 L102 10 L99 28 L87 28 Z" />
                <line x1="88" y1="3" x2="88" y2="10" />
                <line x1="93" y1="1" x2="93" y2="10" />
                <line x1="98" y1="4" x2="98" y2="10" />
                {/* Sparkle stars */}
                <path d="M98 -28 L100 -22 L106 -20 L100 -18 L98 -12 L96 -18 L90 -20 L96 -22 Z" />
                <circle cx="-102" cy="18" r="3" />
              </g>

              {/* Stacked Royal Blue Brand Logo */}
              <text
                x="0"
                y="-12"
                textAnchor="middle"
                fill="#1B43E6"
                fontSize="30"
                fontWeight="900"
                letterSpacing="-1"
                fontFamily="Archivo Black, sans-serif"
              >
                DOUBLE
              </text>
              <text
                x="0"
                y="16"
                textAnchor="middle"
                fill="#1B43E6"
                fontSize="30"
                fontWeight="900"
                letterSpacing="-1"
                fontFamily="Archivo Black, sans-serif"
              >
                GOOD
              </text>

              {/* Red Italic Tagline */}
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill="#E8382A"
                fontSize="11"
                fontWeight="800"
                fontStyle="italic"
                letterSpacing="1.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                BUILD YOUR BURGER
              </text>
            </g>
          </svg>
        </motion.button>

        {/* Primary CTA Pill directly beneath the box */}
        <motion.button
          type="button"
          onClick={onOpenBox}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="mt-5 inline-flex items-center gap-2.5 bg-[#1B43E6] hover:bg-[#1435B8] text-[#FAF7F0] font-bold text-xs sm:text-sm tracking-[0.06em] uppercase px-7 py-3.5 rounded-full shadow-[0_10px_24px_rgba(27,67,230,0.34)] transition-colors cursor-pointer"
        >
          <span>OPEN BOX &amp; BUILD NOW</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
