import React from 'react';
import { RegionalProduct } from '../types';

interface ProductBottleArtProps {
  style: RegionalProduct['bottleStyle'];
  brand: string;
}

export const ProductBottleArt: React.FC<ProductBottleArtProps> = ({ style, brand }) => {
  return (
    <div className="relative w-full h-48 rounded-2xl bg-gradient-to-b from-[#FDF2F6] via-[#F9E3EC] to-[#F3D5E1] flex flex-col items-center justify-center p-4 overflow-hidden select-none">
      {/* Subtle botanical leaf watermark */}
      <svg
        className="absolute -bottom-3 -left-3 w-24 h-24 text-[#E6B8C9]/45 pointer-events-none"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10,90 C20,50 50,25 90,15 C80,55 55,80 10,90 Z" />
      </svg>
      <svg
        className="absolute -top-3 -right-3 w-20 h-20 text-[#E6B8C9]/35 pointer-events-none rotate-180"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10,90 C20,50 50,25 90,15 C80,55 55,80 10,90 Z" />
      </svg>

      {style === 'serum' && (
        <svg className="w-24 h-36 drop-shadow-md" viewBox="0 0 120 180" fill="none">
          {/* Rubber pipette bulb */}
          <rect x="49" y="14" width="22" height="24" rx="10" fill="#F2BACD" stroke="#C94A76" strokeWidth="1.5" />
          {/* Metallic collar */}
          <rect x="44" y="36" width="32" height="12" rx="3" fill="#F8E8EE" stroke="#C94A76" strokeWidth="1.5" />
          {/* Glass bottle body */}
          <rect x="32" y="48" width="56" height="112" rx="16" fill="url(#serumGrad)" stroke="#C94A76" strokeWidth="1.5" />
          {/* Product label */}
          <rect x="38" y="72" width="44" height="62" rx="6" fill="#FFFFFF" fillOpacity="0.88" />
          <line x1="46" y1="88" x2="74" y2="88" stroke="#C94A76" strokeWidth="2" strokeLinecap="round" />
          <line x1="49" y1="98" x2="71" y2="98" stroke="#9D6B7D" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="60" cy="116" r="7" fill="#F9E3EC" stroke="#C94A76" strokeWidth="1.2" />
          <defs>
            <linearGradient id="serumGrad" x1="32" y1="48" x2="88" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F7C7D8" />
              <stop offset="0.5" stopColor="#EDA3BD" />
              <stop offset="1" stopColor="#D97A9C" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {style === 'cream' && (
        <svg className="w-24 h-36 drop-shadow-md" viewBox="0 0 120 180" fill="none">
          {/* Cosmetic tube body */}
          <path
            d="M30 28 H90 L80 132 C79 138 74 142 68 142 H52 C46 142 41 138 40 132 L30 28 Z"
            fill="url(#creamGrad)"
            stroke="#C94A76"
            strokeWidth="1.5"
          />
          {/* Tube crimp top */}
          <line x1="30" y1="33" x2="90" y2="33" stroke="#C94A76" strokeWidth="1.5" />
          {/* Cap at bottom */}
          <rect x="44" y="142" width="32" height="20" rx="4" fill="#FFFFFF" stroke="#C94A76" strokeWidth="1.5" />
          {/* Minimal label */}
          <rect x="43" y="56" width="34" height="52" rx="5" fill="#FFFFFF" fillOpacity="0.82" />
          <line x1="49" y1="72" x2="71" y2="72" stroke="#C94A76" strokeWidth="2" strokeLinecap="round" />
          <line x1="51" y1="82" x2="69" y2="82" stroke="#9D6B7D" strokeWidth="1.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="creamGrad" x1="30" y1="28" x2="90" y2="142" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FCE9F0" />
              <stop offset="1" stopColor="#ECAEC4" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {style === 'micellar' && (
        <svg className="w-24 h-36 drop-shadow-md" viewBox="0 0 120 180" fill="none">
          {/* Flip cap */}
          <rect x="46" y="18" width="28" height="18" rx="4" fill="#E8D8DF" stroke="#8C5A6B" strokeWidth="1.5" />
          {/* Clear cylinder bottle */}
          <rect x="33" y="36" width="54" height="124" rx="18" fill="url(#micellarGrad)" stroke="#9E6B7D" strokeWidth="1.5" />
          {/* Liquid line */}
          <path d="M34 56 Q60 60 86 56" stroke="#C94A76" strokeWidth="1" strokeDasharray="2 2" />
          {/* Label */}
          <rect x="39" y="70" width="42" height="58" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
          <line x1="46" y1="86" x2="74" y2="86" stroke="#C94A76" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="96" x2="72" y2="96" stroke="#9D6B7D" strokeWidth="1.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="micellarGrad" x1="33" y1="36" x2="87" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="1" stopColor="#F2DCE4" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {(style === 'spf' || style === 'cleanser' || style === 'mist') && (
        <svg className="w-24 h-36 drop-shadow-md" viewBox="0 0 120 180" fill="none">
          {/* Pump nozzle */}
          <path d="M52 24 H76 V30 H64 V38 H52 V24 Z" fill="#FFFFFF" stroke="#C94A76" strokeWidth="1.5" />
          <rect x="45" y="38" width="30" height="10" rx="3" fill="#F7D4E0" stroke="#C94A76" strokeWidth="1.5" />
          {/* Airless pump bottle */}
          <rect x="34" y="48" width="52" height="112" rx="14" fill="url(#pumpGrad)" stroke="#C94A76" strokeWidth="1.5" />
          <rect x="40" y="68" width="40" height="64" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
          <text x="60" y="94" textAnchor="middle" fill="#C94A76" fontSize="11" fontWeight="700">
            {style === 'spf' ? 'SPF 50+' : style === 'mist' ? 'MIST' : 'pH 5.5'}
          </text>
          <line x1="47" y1="106" x2="73" y2="106" stroke="#9D6B7D" strokeWidth="1.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="pumpGrad" x1="34" y1="48" x2="86" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FADBE6" />
              <stop offset="1" stopColor="#E598B4" />
            </linearGradient>
          </defs>
        </svg>
      )}

      <span className="mt-1 text-[11px] font-medium text-[#7A4B5B] tracking-wide truncate max-w-full">
        {brand}
      </span>
    </div>
  );
};
