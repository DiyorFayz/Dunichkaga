import React from 'react';
import { motion } from 'framer-motion';

// Real photo framed with 3D Clay styling for Dunyoxon
export const DunyoxonPhotoFrame: React.FC<{
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
}> = ({ src = '/images/sweet_smile.jpg', alt = 'Dunyoxon', size = 230, className = '' }) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center p-3 sm:p-4 clay-frame select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Decorative floating mini clay stars and crowns */}
      <motion.div
        animate={{ y: [-5, 5, -5], rotate: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-4 -right-2 text-2xl sm:text-3xl drop-shadow-md z-10"
      >
        👑
      </motion.div>
      <motion.div
        animate={{ y: [5, -5, 5], rotate: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-3 -left-2 text-2xl sm:text-3xl drop-shadow-md z-10"
      >
        🌸
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-2 -left-3 text-xl drop-shadow-md z-10"
      >
        ✨
      </motion.div>

      {/* Real Photo with smooth rounded-full and inner shadow */}
      <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-inner relative group bg-rose-100">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-500"
          loading="eager"
        />
        {/* Soft specular glow overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-white/40 pointer-events-none" />
      </div>
    </div>
  );
};

// Puffy 3D Clay Balloon Component
export const ClayBalloon: React.FC<{
  color?: 'peach' | 'lavender' | 'mint' | 'yellow' | 'rose';
  size?: number;
  className?: string;
  delay?: number;
}> = ({ color = 'peach', size = 64, className = '', delay = 0 }) => {
  const colorMap = {
    peach: { body: 'url(#peach-grad)', highlight: '#FFF0EC', string: '#E59886' },
    lavender: { body: 'url(#lavender-grad)', highlight: '#F6EFFF', string: '#B599E8' },
    mint: { body: 'url(#mint-grad)', highlight: '#EEFBF4', string: '#70CBA0' },
    yellow: { body: 'url(#yellow-grad)', highlight: '#FFFEEA', string: '#E5B94E' },
    rose: { body: 'url(#rose-grad)', highlight: '#FFF0F4', string: '#F28BA2' },
  };

  const selected = colorMap[color];

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ 
        y: [0, -18, 0],
        rotate: [-3, 3, -3]
      }}
      transition={{
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay },
        rotate: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
        opacity: { duration: 0.6 }
      }}
      className={`inline-block select-none pointer-events-none drop-shadow-lg ${className}`}
      style={{ width: size, height: size * 1.35 }}
    >
      <svg viewBox="0 0 100 135" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="peach-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF1EC" />
            <stop offset="35%" stopColor="#FFA692" />
            <stop offset="90%" stopColor="#E86E53" />
            <stop offset="100%" stopColor="#C95339" />
          </radialGradient>
          <radialGradient id="lavender-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F8F3FF" />
            <stop offset="35%" stopColor="#C39FF8" />
            <stop offset="90%" stopColor="#966EE2" />
            <stop offset="100%" stopColor="#7950C7" />
          </radialGradient>
          <radialGradient id="mint-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#EDFDF5" />
            <stop offset="35%" stopColor="#7CDAB0" />
            <stop offset="90%" stopColor="#43B882" />
            <stop offset="100%" stopColor="#2F9966" />
          </radialGradient>
          <radialGradient id="yellow-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFEE5" />
            <stop offset="35%" stopColor="#FEE478" />
            <stop offset="90%" stopColor="#F6C035" />
            <stop offset="100%" stopColor="#DE9E16" />
          </radialGradient>
          <radialGradient id="rose-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF0F4" />
            <stop offset="35%" stopColor="#FFA1B6" />
            <stop offset="90%" stopColor="#F16886" />
            <stop offset="100%" stopColor="#D44263" />
          </radialGradient>
        </defs>

        <path
          d="M 50 82 Q 44 98 56 112 T 48 132"
          fill="none"
          stroke={selected.string}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <polygon points="46,84 54,84 50,78" fill={selected.string} />
        <ellipse cx="50" cy="45" rx="38" ry="43" fill={selected.body} />
        <ellipse cx="38" cy="28" rx="14" ry="9" transform="rotate(-30 38 28)" fill="#FFFFFF" opacity="0.65" />
        <ellipse cx="36" cy="26" rx="7" ry="4" transform="rotate(-30 36 26)" fill="#FFFFFF" opacity="0.9" />
      </svg>
    </motion.div>
  );
};

// 3D Clay Birthday Cake with Interactive Candles
export const ClayCake: React.FC<{
  isBlownOut?: boolean;
  onBlowCandles?: () => void;
  className?: string;
}> = ({ isBlownOut = false, className = '' }) => {
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 240 220" className="w-56 md:w-64 h-auto drop-shadow-xl overflow-visible">
        <defs>
          <radialGradient id="plate-grad" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F3E9F8" />
            <stop offset="100%" stopColor="#DFC8EC" />
          </radialGradient>
          <radialGradient id="cake-base" cx="45%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFEFEB" />
            <stop offset="50%" stopColor="#FFC2B5" />
            <stop offset="100%" stopColor="#E79585" />
          </radialGradient>
          <radialGradient id="cake-top-tier" cx="45%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="60%" stopColor="#FEE4C3" />
            <stop offset="100%" stopColor="#F7C48D" />
          </radialGradient>
          <radialGradient id="cream-frosting" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FFF1F4" />
            <stop offset="100%" stopColor="#FFD3DC" />
          </radialGradient>
          <radialGradient id="flame-grad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#FFF37A" />
            <stop offset="70%" stopColor="#FF9E2C" />
            <stop offset="100%" stopColor="#E63946" />
          </radialGradient>
        </defs>

        <ellipse cx="120" cy="200" rx="95" ry="16" fill="url(#plate-grad)" />
        <ellipse cx="120" cy="198" rx="90" ry="13" fill="#FFFFFF" opacity="0.6" />

        <path
          d="M 45 150 C 45 140, 195 140, 195 150 L 195 186 C 195 198, 45 198, 45 186 Z"
          fill="url(#cake-base)"
        />
        <path
          d="M 45 150 Q 55 168 65 154 Q 78 174 90 152 Q 105 172 120 153 Q 135 174 150 153 Q 165 170 178 152 Q 188 165 195 150 C 195 140, 45 140, 45 150"
          fill="url(#cream-frosting)"
        />

        <path
          d="M 68 108 C 68 100, 172 100, 172 108 L 172 144 C 172 154, 68 154, 68 144 Z"
          fill="url(#cake-top-tier)"
        />
        <path
          d="M 68 108 Q 78 122 88 110 Q 102 126 116 110 Q 130 125 144 110 Q 158 124 172 108 C 172 98, 68 98, 68 108"
          fill="url(#cream-frosting)"
        />

        <circle cx="85" cy="104" r="7" fill="#FF5D7A" />
        <circle cx="83" cy="102" r="2.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="155" cy="104" r="7" fill="#FF5D7A" />
        <circle cx="153" cy="102" r="2.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="120" cy="106" r="6" fill="#88D49E" />
        <circle cx="119" cy="104" r="2" fill="#FFFFFF" opacity="0.8" />

        <rect x="92" y="66" width="7" height="34" rx="3.5" fill="#B39DDB" />
        <rect x="116.5" y="58" width="7" height="42" rx="3.5" fill="#FFAAA6" />
        <rect x="141" y="66" width="7" height="34" rx="3.5" fill="#88D49E" />

        <line x1="95.5" y1="66" x2="95.5" y2="60" stroke="#555" strokeWidth="1.5" />
        <line x1="120" y1="58" x2="120" y2="52" stroke="#555" strokeWidth="1.5" />
        <line x1="144.5" y1="66" x2="144.5" y2="60" stroke="#555" strokeWidth="1.5" />

        {!isBlownOut ? (
          <g className="animate-pulse">
            <path
              d="M 95.5 45 C 92 52, 91 58, 95.5 60 C 100 58, 99 52, 95.5 45 Z"
              fill="url(#flame-grad)"
              className="drop-shadow-md"
            />
            <path
              d="M 120 37 C 116 44, 115 50, 120 52 C 125 50, 124 44, 120 37 Z"
              fill="url(#flame-grad)"
              className="drop-shadow-md"
            />
            <path
              d="M 144.5 45 C 141 52, 140 58, 144.5 60 C 149 58, 148 52, 144.5 45 Z"
              fill="url(#flame-grad)"
              className="drop-shadow-md"
            />
          </g>
        ) : (
          <g opacity="0.6">
            <path d="M 95.5 58 Q 98 50 93 42 Q 97 34 94 28" fill="none" stroke="#BBB" strokeWidth="2" strokeLinecap="round" />
            <path d="M 120 50 Q 124 40 118 32 Q 122 24 119 16" fill="none" stroke="#BBB" strokeWidth="2" strokeLinecap="round" />
            <path d="M 144.5 58 Q 148 50 143 42 Q 147 34 144 28" fill="none" stroke="#BBB" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

// 3D Clay Gift Box with Bow
export const ClayGiftBox: React.FC<{
  isOpen?: boolean;
  onClick?: () => void;
  className?: string;
  size?: number;
}> = ({ isOpen = false, onClick, className = '', size = 160 }) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative cursor-pointer select-none inline-block drop-shadow-2xl ${className}`}
      style={{ width: size, height: size * 1.1 }}
    >
      <svg viewBox="0 0 160 180" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="box-body" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFE0E9" />
            <stop offset="45%" stopColor="#FFA6BD" />
            <stop offset="90%" stopColor="#E96A88" />
            <stop offset="100%" stopColor="#C84566" />
          </radialGradient>
          <radialGradient id="box-lid" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF2F6" />
            <stop offset="45%" stopColor="#FFB8CB" />
            <stop offset="90%" stopColor="#F17A97" />
            <stop offset="100%" stopColor="#CF5372" />
          </radialGradient>
          <radialGradient id="ribbon-gold" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF9D2" />
            <stop offset="40%" stopColor="#FFD452" />
            <stop offset="90%" stopColor="#E2A512" />
            <stop offset="100%" stopColor="#B37C03" />
          </radialGradient>
        </defs>

        {isOpen && (
          <circle cx="80" cy="80" r="70" fill="#FFEDB3" opacity="0.7" className="animate-pulse" />
        )}

        <g transform="translate(0, 20)">
          <rect x="25" y="55" width="110" height="90" rx="16" fill="url(#box-body)" />
          <rect x="68" y="55" width="24" height="90" fill="url(#ribbon-gold)" />
          <rect x="25" y="90" width="110" height="20" fill="url(#ribbon-gold)" />
          <rect x="30" y="60" width="30" height="24" rx="8" fill="#FFFFFF" opacity="0.3" />
        </g>

        <motion.g
          animate={isOpen ? { y: -45, rotate: -14, x: -10 } : { y: 0, rotate: 0, x: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 15 }}
          style={{ originX: '80px', originY: '70px' }}
        >
          <rect x="18" y="56" width="124" height="24" rx="10" fill="url(#box-lid)" />
          <rect x="66" y="56" width="28" height="24" fill="url(#ribbon-gold)" />
          <rect x="24" y="59" width="36" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />

          <ellipse cx="60" cy="42" rx="18" ry="12" transform="rotate(-25 60 42)" fill="url(#ribbon-gold)" />
          <ellipse cx="60" cy="42" rx="8" ry="5" transform="rotate(-25 60 42)" fill="#8D5F00" opacity="0.4" />
          
          <ellipse cx="100" cy="42" rx="18" ry="12" transform="rotate(25 100 42)" fill="url(#ribbon-gold)" />
          <ellipse cx="100" cy="42" rx="8" ry="5" transform="rotate(25 100 42)" fill="#8D5F00" opacity="0.4" />

          <circle cx="80" cy="46" r="10" fill="url(#ribbon-gold)" />
          <circle cx="78" cy="44" r="4" fill="#FFFFFF" opacity="0.7" />
        </motion.g>
      </svg>
    </motion.div>
  );
};
