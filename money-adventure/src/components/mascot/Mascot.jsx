import React from 'react';
import { motion } from 'framer-motion';

// SVG Mascot: a cute child character holding money
export default function Mascot({ mood = 'normal', size = 120, animate: shouldAnimate = true, className = '' }) {
  const expressions = {
    normal: {
      eyeLeft: 'M30,26 Q33,22 36,26',
      eyeRight: 'M54,26 Q57,22 60,26',
      mouth: 'M35,38 Q45,45 55,38',
      eyeColor: '#4F46E5',
    },
    happy: {
      eyeLeft: 'M29,27 Q33,21 37,27',
      eyeRight: 'M53,27 Q57,21 61,27',
      mouth: 'M32,36 Q45,48 58,36',
      eyeColor: '#22C55E',
    },
    sad: {
      eyeLeft: 'M30,24 Q33,28 36,24',
      eyeRight: 'M54,24 Q57,28 60,24',
      mouth: 'M35,42 Q45,35 55,42',
      eyeColor: '#EF4444',
    },
    wave: {
      eyeLeft: 'M29,27 Q33,21 37,27',
      eyeRight: 'M53,27 Q57,21 61,27',
      mouth: 'M32,36 Q45,48 58,36',
      eyeColor: '#06B6D4',
    },
    jump: {
      eyeLeft: 'M29,27 Q33,21 37,27',
      eyeRight: 'M53,27 Q57,21 61,27',
      mouth: 'M30,35 Q45,50 60,35',
      eyeColor: '#FACC15',
    },
  };

  const expr = expressions[mood] || expressions.normal;

  const animProps = shouldAnimate ? {
    animate: mood === 'wave'
      ? { rotate: [0, -10, 10, -10, 0] }
      : mood === 'jump'
      ? { y: [0, -20, 0, -10, 0] }
      : mood === 'sad'
      ? { x: [-4, 4, -4, 4, 0] }
      : { y: [0, -8, 0] },
    transition: mood === 'wave' || mood === 'sad'
      ? { duration: 0.5, repeat: Infinity, repeatType: 'loop' }
      : { duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
  } : {};

  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ width: size, height: 'auto' }}
      {...animProps}
    >
      <svg viewBox="0 0 90 130" fill="none" xmlns="http://www.w3.org/2000/svg" width={size}>
        {/* Body */}
        <rect x="22" y="65" width="46" height="48" rx="12" fill="#4F46E5" />
        {/* Shirt stripe */}
        <rect x="22" y="75" width="46" height="8" fill="#818CF8" opacity="0.5" />
        
        {/* Left arm (waving if wave mood) */}
        <motion.g
          animate={mood === 'wave' ? { rotate: [0, -30, 0, -30, 0] } : {}}
          transition={mood === 'wave' ? { duration: 0.8, repeat: Infinity } : {}}
          style={{ transformOrigin: '22px 72px' }}
        >
          <rect x="6" y="65" width="18" height="12" rx="6" fill="#FBBF24" />
          {/* Coin in left hand */}
          <circle cx="10" cy="71" r="6" fill="#FACC15" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="10" y="75" textAnchor="middle" fill="#92400E" fontSize="7" fontWeight="bold">$</text>
        </motion.g>

        {/* Right arm */}
        <rect x="64" y="65" width="18" height="12" rx="6" fill="#FBBF24" />

        {/* Legs */}
        <rect x="28" y="108" width="14" height="22" rx="7" fill="#312E81" />
        <rect x="48" y="108" width="14" height="22" rx="7" fill="#312E81" />
        {/* Shoes */}
        <ellipse cx="35" cy="130" rx="10" ry="5" fill="#1E1B4B" />
        <ellipse cx="55" cy="130" rx="10" ry="5" fill="#1E1B4B" />

        {/* Neck */}
        <rect x="37" y="57" width="16" height="12" rx="4" fill="#FBBF24" />

        {/* Head */}
        <circle cx="45" cy="38" r="28" fill="#FBBF24" />
        {/* Hair */}
        <ellipse cx="45" cy="13" rx="22" ry="10" fill="#1C1917" />
        <ellipse cx="24" cy="25" rx="8" ry="10" fill="#1C1917" />
        <ellipse cx="66" cy="25" rx="8" ry="10" fill="#1C1917" />
        <ellipse cx="45" cy="14" rx="18" ry="7" fill="#292524" />
        
        {/* Ears */}
        <ellipse cx="17" cy="38" rx="6" ry="7" fill="#FBBF24" />
        <ellipse cx="73" cy="38" rx="6" ry="7" fill="#FBBF24" />

        {/* Eyes */}
        <circle cx="33" cy="34" r="7" fill="white" />
        <circle cx="57" cy="34" r="7" fill="white" />
        <circle cx="34" cy="35" r="4" fill={expr.eyeColor} />
        <circle cx="58" cy="35" r="4" fill={expr.eyeColor} />
        <circle cx="35" cy="34" r="1.5" fill="white" />
        <circle cx="59" cy="34" r="1.5" fill="white" />

        {/* Eyebrows */}
        <path d={expr.eyeLeft} stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d={expr.eyeRight} stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Mouth */}
        <path d={expr.mouth} stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Cheeks */}
        <circle cx="23" cy="42" r="5" fill="#FCA5A5" opacity="0.5" />
        <circle cx="67" cy="42" r="5" fill="#FCA5A5" opacity="0.5" />

        {/* Nose */}
        <ellipse cx="45" cy="38" rx="3" ry="2" fill="#F59E0B" opacity="0.6" />
      </svg>
    </motion.div>
  );
}
