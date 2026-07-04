import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Mascot from '../components/mascot/Mascot';

const CoinSVG = ({ size = 60 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size}>
    <defs>
      <radialGradient id="coinGrad" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="60%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#D97706" />
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="50" rx="48" ry="48" fill="url(#coinGrad)" />
    <ellipse cx="50" cy="50" rx="38" ry="38" fill="none" stroke="#F59E0B" strokeWidth="3" />
    <text x="50" y="65" textAnchor="middle" fill="#92400E" fontSize="40" fontWeight="bold">$</text>
  </svg>
);

export default function SplashScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 300);
    const t2 = setTimeout(() => setStep(2), 2800);
    const t3 = setTimeout(() => navigate('/home', { replace: true }), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [navigate]);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 40%, #06B6D4 100%)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Animated background circles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 40 + i * 25,
            height: 40 + i * 25,
            background: 'rgba(255,255,255,0.05)',
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <AnimatePresence mode="wait">
        {step >= 1 && step < 2 && (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="flex flex-col items-center gap-4 sm:gap-6 text-center px-6 sm:px-8 w-full max-w-sm mx-auto"
          >
            {/* Spinning coin */}
            <div className="relative flex items-center justify-center" style={{ height: 100 }}>
              <motion.div
                animate={{ rotateY: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                style={{ perspective: 400 }}
              >
                <CoinSVG size={80} />
              </motion.div>
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="absolute"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2 + i * 0.5, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
                  style={{ width: 120, height: 120, top: -20, left: -20 }}
                >
                  <div
                    className="absolute"
                    style={{
                      top: `${i === 0 ? 0 : i === 1 ? 50 : 100}%`,
                      left: `${i === 0 ? 50 : i === 1 ? 100 : 0}%`,
                      transform: 'translate(-50%,-50%)',
                    }}
                  >
                    <CoinSVG size={20} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Logo text */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-fluid-5xl font-black text-white drop-shadow-xl">
                💰 Money
              </h1>
              <h1 className="text-fluid-5xl font-black text-yellow-300 drop-shadow-xl">
                Adventure
              </h1>
              <p className="text-white/80 text-fluid-base mt-2 font-semibold">
                Belajar Mengenal Uang
              </p>
            </motion.div>

            {/* Mascot — hidden on landscape mobile */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="splash-mascot"
            >
              <Mascot mood="wave" size={90} />
            </motion.div>

            {/* Loading dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-white"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
