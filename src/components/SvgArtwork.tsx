import React from 'react';
import { IngredientId, SauceDefinition, SideId } from '../types/burger';
import { INGREDIENT_MAP, SIDE_MAP } from '../config/assets';

interface LayerArtProps {
  id: IngredientId;
  className?: string;
}

export const BurgerLayerArtwork: React.FC<LayerArtProps> = ({
  id,
  className = 'w-44 h-auto',
}) => {
  const def = INGREDIENT_MAP[id];
  if (def?.imageUrl) {
    return (
      <img
        src={def.imageUrl}
        alt={def.name}
        className={`${className} object-contain pointer-events-none select-none drop-shadow-[0_6px_8px_rgba(28,24,21,0.28)]`}
        draggable={false}
      />
    );
  }

  switch (id) {
    case 'bottom-bun':
      return (
        <svg viewBox="0 0 220 72" className={className} fill="none">
          <defs>
            <linearGradient id="bbun-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E49E48" />
              <stop offset="65%" stopColor="#C97E2E" />
              <stop offset="100%" stopColor="#A6611A" />
            </linearGradient>
            <radialGradient id="bbun-top" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFF0C8" />
              <stop offset="70%" stopColor="#F5D38E" />
              <stop offset="100%" stopColor="#DCA24E" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="54" rx="96" ry="15" fill="rgba(28,24,21,0.22)" />
          <path
            d="M18 32 C18 52, 46 62, 110 62 C174 62, 202 52, 202 32 L202 24 C202 38, 174 47, 110 47 C46 47, 18 38, 18 24 Z"
            fill="url(#bbun-side)"
          />
          <ellipse cx="110" cy="26" rx="92" ry="20" fill="url(#bbun-top)" stroke="#D48B36" strokeWidth="1.5" />
          <ellipse cx="110" cy="25" rx="76" ry="13" fill="none" stroke="#E5B76E" strokeWidth="1" strokeDasharray="6 4" opacity="0.65" />
        </svg>
      );

    case 'smash-patty':
      return (
        <svg viewBox="0 0 230 74" className={className} fill="none">
          <defs>
            <linearGradient id="patty-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D3B24" />
              <stop offset="50%" stopColor="#4F2616" />
              <stop offset="100%" stopColor="#35170C" />
            </linearGradient>
          </defs>
          <ellipse cx="115" cy="56" rx="102" ry="14" fill="rgba(28,24,21,0.28)" />
          {/* Crispy irregular smashed edge */}
          <path
            d="M14 34 C10 24, 24 18, 38 16 C56 12, 80 10, 115 10 C150 10, 178 13, 195 17 C212 20, 222 28, 215 38 C219 46, 202 55, 176 57 C148 60, 86 60, 52 57 C28 54, 11 46, 14 34 Z"
            fill="#2E130A"
          />
          <path
            d="M16 30 C15 21, 32 14, 58 11 C88 8, 146 8, 178 12 C204 15, 216 23, 212 33 C208 43, 182 51, 115 51 C48 51, 18 42, 16 30 Z"
            fill="url(#patty-grad)"
          />
          {/* Charred crust & juicy highlights */}
          <path d="M44 24 Q76 18 112 22 T182 23" stroke="#2B1108" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <path d="M58 35 Q96 31 136 35 T174 33" stroke="#2B1108" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          <ellipse cx="75" cy="21" rx="14" ry="3.5" fill="#8C5135" opacity="0.55" />
          <ellipse cx="145" cy="27" rx="18" ry="4" fill="#8C5135" opacity="0.45" />
          <circle cx="38" cy="31" r="2.2" fill="#9E6244" opacity="0.7" />
          <circle cx="188" cy="30" r="2.5" fill="#9E6244" opacity="0.7" />
        </svg>
      );

    case 'cheddar-cheese':
      return (
        <svg viewBox="0 0 226 68" className={className} fill="none">
          <defs>
            <linearGradient id="cheese-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD23F" />
              <stop offset="55%" stopColor="#F7A81B" />
              <stop offset="100%" stopColor="#DE8608" />
            </linearGradient>
          </defs>
          {/* Draped melted cheese */}
          <path
            d="M24 22 L114 6 L204 22 L192 38 C196 47, 191 56, 182 54 C174 52, 173 41, 162 40 L124 44 C118 55, 110 61, 102 58 C95 55, 96 44, 86 41 L48 40 C38 48, 29 48, 26 39 C23 32, 26 26, 24 22 Z"
            fill="rgba(28,24,21,0.18)"
            transform="translate(0,4)"
          />
          <path
            d="M24 20 L114 5 L204 20 L192 36 C196 45, 191 54, 182 52 C174 50, 173 39, 162 38 L124 42 C118 53, 110 59, 102 56 C95 53, 96 42, 86 39 L48 38 C38 46, 29 46, 26 37 C23 30, 26 24, 24 20 Z"
            fill="url(#cheese-grad)"
            stroke="#D97E06"
            strokeWidth="1.2"
          />
          <path d="M58 17 L114 9 L164 18" stroke="#FFE98A" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'lettuce':
      return (
        <svg viewBox="0 0 230 68" className={className} fill="none">
          <defs>
            <linearGradient id="lettuce-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86DB48" />
              <stop offset="65%" stopColor="#5BB326" />
              <stop offset="100%" stopColor="#3B8712" />
            </linearGradient>
          </defs>
          <path
            d="M16 34 C10 24, 24 16, 36 20 C44 10, 62 12, 74 18 C86 8, 108 10, 118 17 C132 9, 152 10, 164 19 C178 13, 198 15, 206 25 C218 28, 218 42, 202 45 C194 54, 172 52, 158 47 C144 55, 122 54, 110 47 C96 55, 72 54, 58 46 C40 52, 20 46, 16 34 Z"
            fill="url(#lettuce-grad)"
            stroke="#347A10"
            strokeWidth="1.5"
          />
          <path d="M44 30 Q74 24 96 34" stroke="#B7F283" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <path d="M114 28 Q144 22 178 32" stroke="#B7F283" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <path d="M82 38 Q114 33 142 39" stroke="#C9F79E" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case 'tomatoes':
      return (
        <svg viewBox="0 0 216 62" className={className} fill="none">
          {/* Left slice */}
          <g transform="translate(18, 12)">
            <ellipse cx="52" cy="24" rx="48" ry="16" fill="#B81D13" />
            <ellipse cx="52" cy="20" rx="48" ry="16" fill="#E83527" stroke="#A6180F" strokeWidth="1.4" />
            <ellipse cx="52" cy="20" rx="38" ry="11" fill="#F25646" />
            <ellipse cx="36" cy="18" rx="9" ry="4" fill="#FFD1B8" opacity="0.75" />
            <ellipse cx="68" cy="18" rx="9" ry="4" fill="#FFD1B8" opacity="0.75" />
            <ellipse cx="52" cy="24" rx="8" ry="3" fill="#FFD1B8" opacity="0.75" />
          </g>
          {/* Right slice */}
          <g transform="translate(88, 16)">
            <ellipse cx="52" cy="24" rx="48" ry="16" fill="#B81D13" />
            <ellipse cx="52" cy="20" rx="48" ry="16" fill="#EF3E2F" stroke="#A6180F" strokeWidth="1.4" />
            <ellipse cx="52" cy="20" rx="38" ry="11" fill="#F76454" />
            <ellipse cx="36" cy="18" rx="9" ry="4" fill="#FFD1B8" opacity="0.75" />
            <ellipse cx="68" cy="18" rx="9" ry="4" fill="#FFD1B8" opacity="0.75" />
            <path d="M24 14 Q36 10 48 12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          </g>
        </svg>
      );

    case 'pickles':
      return (
        <svg viewBox="0 0 212 58" className={className} fill="none">
          {[
            { cx: 58, cy: 28, rx: 32, ry: 12 },
            { cx: 152, cy: 26, rx: 32, ry: 12 },
            { cx: 106, cy: 33, rx: 34, ry: 13 },
          ].map((p, idx) => (
            <g key={idx}>
              <ellipse cx={p.cx} cy={p.cy + 4} rx={p.rx} ry={p.ry} fill="#366E1B" />
              <ellipse
                cx={p.cx}
                cy={p.cy}
                rx={p.rx}
                ry={p.ry}
                fill="#6AB337"
                stroke="#3E7D1D"
                strokeWidth="2"
              />
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx - 7} ry={p.ry - 4} fill="#9CD964" />
              <circle cx={p.cx - 8} cy={p.cy} r="1.5" fill="#E9F9C9" />
              <circle cx={p.cx + 8} cy={p.cy - 1} r="1.5" fill="#E9F9C9" />
              <circle cx={p.cx} cy={p.cy + 2} r="1.5" fill="#E9F9C9" />
            </g>
          ))}
        </svg>
      );

    case 'red-onions':
      return (
        <svg viewBox="0 0 216 58" className={className} fill="none">
          {[
            { cx: 70, cy: 28, rx: 38, ry: 13 },
            { cx: 146, cy: 28, rx: 38, ry: 13 },
            { cx: 108, cy: 34, rx: 34, ry: 12 },
          ].map((r, idx) => (
            <g key={idx}>
              <ellipse
                cx={r.cx}
                cy={r.cy}
                rx={r.rx}
                ry={r.ry}
                stroke="#8F226A"
                strokeWidth="5.5"
                fill="none"
              />
              <ellipse
                cx={r.cx}
                cy={r.cy}
                rx={r.rx - 3}
                ry={r.ry - 1.5}
                stroke="#E4B5D7"
                strokeWidth="2"
                fill="none"
              />
            </g>
          ))}
        </svg>
      );

    case 'top-bun':
      return (
        <svg viewBox="0 0 220 96" className={className} fill="none">
          <defs>
            <radialGradient id="tbun-dome" cx="42%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#F8C773" />
              <stop offset="45%" stopColor="#E49B3E" />
              <stop offset="85%" stopColor="#C16F1B" />
              <stop offset="100%" stopColor="#9B520E" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="80" rx="96" ry="13" fill="rgba(28,24,21,0.22)" />
          <path
            d="M16 64 C16 26, 54 6, 110 6 C166 6, 204 26, 204 64 C204 75, 174 82, 110 82 C46 82, 16 75, 16 64 Z"
            fill="url(#tbun-dome)"
            stroke="#9B520E"
            strokeWidth="1.2"
          />
          {/* Glossy highlight */}
          <path
            d="M44 36 C58 18, 88 14, 122 16"
            stroke="#FFE9B5"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.48"
          />
          {/* Toasted sesame seeds */}
          {[
            [68, 28, -18],
            [92, 20, 12],
            [118, 19, -8],
            [144, 25, 22],
            [162, 37, -14],
            [80, 40, 18],
            [108, 34, -22],
            [134, 38, 10],
            [56, 46, 28],
            [150, 49, -15],
            [96, 50, 5],
            [124, 51, -12],
          ].map(([x, y, rot], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="4.2"
              ry="2.2"
              fill="#FFF3D2"
              stroke="#C98A3A"
              strokeWidth="0.6"
              transform={`rotate(${rot} ${x} ${y})`}
            />
          ))}
        </svg>
      );
  }
};

export const TrayItemArtwork: React.FC<{ id: IngredientId }> = ({ id }) => {
  const isDeliTub =
    id === 'tomatoes' ||
    id === 'lettuce' ||
    id === 'pickles' ||
    id === 'red-onions';

  if (isDeliTub) {
    return (
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Clear plastic deli tub rim */}
        <div className="absolute inset-0 rounded-full bg-white/45 border-2 border-white/80 shadow-[0_6px_12px_rgba(28,24,21,0.16),inset_0_2px_6px_rgba(255,255,255,0.85)] backdrop-blur-[1px]" />
        <div className="relative w-12 h-12 flex items-center justify-center">
          <BurgerLayerArtwork id={id} className="w-12 h-auto" />
        </div>
        {/* Plastic specular rim */}
        <div className="absolute inset-1 rounded-full border border-white/60 pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* Crisp wax butcher paper square */}
      <div className="absolute inset-1 rounded-xl bg-[#FAF7F0] border border-[#E5DEC9] shadow-[0_5px_10px_rgba(28,24,21,0.16)] rotate-[-3deg]" />
      <div className="relative z-10 flex items-center justify-center">
        <BurgerLayerArtwork id={id} className="w-13 h-auto" />
      </div>
    </div>
  );
};

export const SauceBottleArtwork: React.FC<{
  sauce: SauceDefinition;
  className?: string;
}> = ({ sauce, className = 'w-11 h-24' }) => {
  if (sauce.imageUrl) {
    return (
      <img
        src={sauce.imageUrl}
        alt={sauce.name}
        className={`${className} object-contain pointer-events-none select-none`}
        draggable={false}
      />
    );
  }

  return (
    <svg viewBox="0 0 64 132" className={className} fill="none">
      {/* Contact shadow */}
      <ellipse cx="32" cy="126" rx="20" ry="4" fill="rgba(28,24,21,0.2)" />
      {/* Nozzle */}
      <path d="M28 4 L36 4 L39 20 L25 20 Z" fill={sauce.nozzleColor} />
      {/* Cap ring */}
      <rect x="20" y="19" width="24" height="8" rx="3" fill={sauce.nozzleColor} stroke="rgba(28,24,21,0.18)" strokeWidth="1" />
      {/* Bottle body */}
      <path
        d="M20 27 C14 31, 11 38, 11 48 L11 114 C11 121, 16 125, 23 125 L41 125 C48 125, 53 121, 53 114 L53 48 C53 38, 50 31, 44 27 Z"
        fill={sauce.bottleColor}
        stroke="rgba(28,24,21,0.16)"
        strokeWidth="1.2"
      />
      {/* Bottle shading */}
      <path
        d="M41 28 C46 32, 49 39, 49 48 L49 114 C49 119, 45 123, 39 123 L41 123 C46 123, 51 119, 51 114 L51 48 C51 39, 48 32, 43 28 Z"
        fill={sauce.bottleShade}
        opacity="0.55"
      />
      {/* Specular highlight */}
      <rect x="16" y="38" width="4.5" height="72" rx="2.2" fill="white" opacity="0.35" />
      {/* DOUBLE GOOD Blue Label */}
      <rect x="12" y="54" width="40" height="44" rx="4" fill="#FAF7F0" stroke="#1B43E6" strokeWidth="1.5" />
      <rect x="14" y="56" width="36" height="14" rx="2" fill="#1B43E6" />
      <text
        x="32"
        y="65.5"
        textAnchor="middle"
        fill="#FAF7F0"
        fontSize="6.5"
        fontWeight="900"
        fontFamily="Archivo Black, sans-serif"
      >
        DOUBLE
      </text>
      <text
        x="32"
        y="78"
        textAnchor="middle"
        fill="#1B43E6"
        fontSize="6.5"
        fontWeight="900"
        fontFamily="Archivo Black, sans-serif"
      >
        GOOD
      </text>
      <text
        x="32"
        y="89"
        textAnchor="middle"
        fill="#E8382A"
        fontSize="5"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {sauce.shortName.toUpperCase()}
      </text>
    </svg>
  );
};

export const SideCartonArtwork: React.FC<{
  id: SideId;
  className?: string;
}> = ({ id, className = 'w-20 h-20' }) => {
  const def = SIDE_MAP[id];
  if (def?.imageUrl) {
    return (
      <img
        src={def.imageUrl}
        alt={def.name}
        className={`${className} object-contain pointer-events-none select-none`}
        draggable={false}
      />
    );
  }

  return (
    <svg viewBox="0 0 110 110" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="55" cy="99" rx="34" ry="7" fill="rgba(28,24,21,0.2)" />
      {/* Back carton rim */}
      <path d="M24 38 Q55 24 86 38 L81 90 Q55 96 29 90 Z" fill="#DDA518" />

      {/* Food content depending on side */}
      {id === 'classic-fries' && (
        <g>
          {[
            [34, 14, 7, 38, -10],
            [43, 9, 7, 42, -5],
            [52, 7, 7.5, 44, 0],
            [61, 10, 7, 42, 6],
            [69, 15, 7, 38, 11],
            [39, 18, 6.5, 34, -3],
            [56, 16, 6.5, 36, 4],
          ].map(([x, y, w, h, rot], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="2"
              fill={i % 2 === 0 ? '#F9C74F' : '#F3AA20'}
              stroke="#C97E10"
              strokeWidth="0.9"
              transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}
            />
          ))}
        </g>
      )}

      {id === 'curly-fries' && (
        <g strokeLinecap="round" fill="none">
          <path d="M34 42 C26 30, 42 22, 36 14 C32 9, 44 8, 48 16" stroke="#E88D1E" strokeWidth="6" />
          <path d="M48 44 C42 32, 58 24, 52 14 C48 8, 62 7, 64 16" stroke="#F6B23A" strokeWidth="6" />
          <path d="M64 42 C60 30, 76 24, 70 15 C67 10, 78 12, 76 22" stroke="#E38219" strokeWidth="6" />
          <path d="M40 36 C46 28, 56 32, 60 22" stroke="#FFD166" strokeWidth="3.5" />
        </g>
      )}

      {id === 'onion-rings' && (
        <g>
          {[
            [44, 30, 15, 11, -12],
            [66, 30, 15, 11, 12],
            [55, 22, 16, 12, 0],
            [52, 36, 15, 11, 4],
          ].map(([cx, cy, rx, ry, rot], i) => (
            <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke="#C97214" strokeWidth="7" fill="none" />
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke="#F5B23B" strokeWidth="4.5" fill="none" />
            </g>
          ))}
        </g>
      )}

      {/* Front Yellow Paper Sleeve */}
      <path
        d="M23 40 Q55 48 87 40 L80 91 Q55 98 30 91 Z"
        fill="#F7C631"
        stroke="#DDA518"
        strokeWidth="1.4"
      />
      {/* Brand mark on sleeve */}
      <text
        x="55"
        y="67"
        textAnchor="middle"
        fill="#1B43E6"
        fontSize="8.5"
        fontWeight="900"
        fontFamily="Archivo Black, sans-serif"
      >
        DOUBLE
      </text>
      <text
        x="55"
        y="76"
        textAnchor="middle"
        fill="#1B43E6"
        fontSize="8.5"
        fontWeight="900"
        fontFamily="Archivo Black, sans-serif"
      >
        GOOD
      </text>
      <circle cx="55" cy="84" r="2" fill="#E8382A" />
    </svg>
  );
};
