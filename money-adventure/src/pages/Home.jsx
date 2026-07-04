import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Mascot from '../components/mascot/Mascot';
import { useApp } from '../store/AppContext';

const menuItems = [
  { path: '/informasi', emoji: 'ℹ️', label: 'Informasi', desc: 'Tentang aplikasi', color: 'from-blue-400 to-indigo-600', delay: 0 },
  { path: '/materi',    emoji: '📚', label: 'Materi',    desc: 'Belajar bareng',  color: 'from-cyan-400 to-teal-500',   delay: 0.1 },
  { path: '/game',      emoji: '🎮', label: 'Game',      desc: 'Main seru',       color: 'from-yellow-400 to-orange-500',delay: 0.2 },
  { path: '/kuis',      emoji: '📝', label: 'Kuis',      desc: 'Uji kemampuan',   color: 'from-green-400 to-emerald-600',delay: 0.3 },
  { path: '/pembahasan',emoji: '💡', label: 'Pembahasan',desc: 'Review jawaban',  color: 'from-pink-400 to-rose-600',   delay: 0.4 },
];

const Cloud = ({ style }) => (
  <div style={style} className="absolute opacity-80">
    <svg viewBox="0 0 200 80" width="160">
      <ellipse cx="80" cy="55" rx="60" ry="30" fill="white" opacity="0.9" />
      <ellipse cx="120" cy="55" rx="55" ry="28" fill="white" opacity="0.9" />
      <ellipse cx="100" cy="40" rx="50" ry="35" fill="white" />
    </svg>
  </div>
);

const FloatingCoin = ({ style, size = 40 }) => (
  <motion.div
    style={style}
    animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    className="absolute pointer-events-none"
  >
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <defs>
        <radialGradient id={`cg-${size}`} cx="35%" cy="30%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="70%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#cg-${size})`} />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#F59E0B" strokeWidth="3" />
      <text x="50" y="65" textAnchor="middle" fill="#92400E" fontSize="38" fontWeight="bold">$</text>
    </svg>
  </motion.div>
);

export default function Home() {
  const navigate = useNavigate();
  const { coins, stars, materiReadCount, totalMateri } = useApp();

  return (
    <div
      className="min-h-screen min-h-dvh relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #BFDBFE 0%, #DBEAFE 40%, #EFF6FF 70%, #F0FDF4 100%)' }}
    >
      {/* ===== ANIMATED BACKGROUND ===== */}
      <motion.div
        className="absolute top-6 sm:top-10"
        style={{ left: '-200px' }}
        animate={{ x: ['0px', 'calc(100vw + 200px)'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <Cloud style={{}} />
      </motion.div>
      <motion.div
        className="absolute top-16 sm:top-24"
        style={{ left: '-200px' }}
        animate={{ x: ['0px', 'calc(100vw + 200px)'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear', delay: -16 }}
      >
        <Cloud style={{ opacity: 0.6, transform: 'scale(0.7)' }} />
      </motion.div>

      {/* Floating coins — fewer on mobile */}
      <FloatingCoin style={{ top: '12%', right: '5%' }}  size={40} />
      <FloatingCoin style={{ top: '35%', left: '3%' }}   size={28} />
      <FloatingCoin style={{ top: '62%', right: '8%' }}  size={34} />
      <FloatingCoin style={{ top: '72%', left: '10%' }}  size={24} />
      {/* Extra coins on tablet+ */}
      <FloatingCoin style={{ top: '80%', right: '22%' }} size={28} />

      {/* Ground / Hills */}
      <div className="absolute bottom-0 left-0 right-0 home-ground" style={{ height: '12rem' }}>
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <ellipse cx="500"  cy="220" rx="700" ry="180" fill="#86EFAC" opacity="0.5" />
          <ellipse cx="1100" cy="250" rx="600" ry="170" fill="#4ADE80" opacity="0.4" />
          <rect x="0" y="160" width="1440" height="40" fill="#22C55E" />
          <path d="M0,160 Q120,130 240,160 Q360,130 480,160 Q600,130 720,160 Q840,130 960,160 Q1080,130 1200,160 Q1320,130 1440,160 V200 H0Z" fill="#16A34A" />
        </svg>

        {/* Trees — fewer on mobile (controlled by viewport) */}
        {[80, 200, 350, 900, 1100, 1300].map((x, i) => (
          <div key={i} className="absolute bottom-8" style={{ left: x, transform: 'translateX(-50%)' }}>
            <svg viewBox="0 0 60 80" width={36 + (i % 3) * 8} height={52 + (i % 3) * 8}>
              <rect x="25" y="50" width="10" height="30" fill="#92400E" />
              <polygon points="30,5 5,55 55,55" fill="#15803D" />
              <polygon points="30,20 8,60 52,60" fill="#16A34A" />
            </svg>
          </div>
        ))}

        {/* House */}
        <div className="absolute bottom-8 right-16 sm:right-24">
          <svg viewBox="0 0 100 80" width="60" height="60">
            <rect x="10" y="40" width="80" height="40" fill="#FDE68A" />
            <polygon points="50,5 5,40 95,40" fill="#EF4444" />
            <rect x="35" y="55" width="15" height="25" fill="#92400E" />
            <rect x="60" y="50" width="15" height="15" fill="#BAE6FD" />
          </svg>
        </div>
      </div>

      {/* ===== HERO SECTION ===== */}
      <div className="relative z-10 flex flex-col items-center px-4 sm:px-6 pt-6 sm:pt-8 pb-52 sm:pb-56">
        
        {/* Stats bar */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-md flex gap-2 sm:gap-3 justify-center sm:justify-end mb-4 flex-wrap"
        >
          {[
            { icon: '🪙', value: coins, color: 'text-amber-700' },
            { icon: '⭐', value: stars, color: 'text-indigo-700' },
            { icon: '📚', value: `${materiReadCount}/${totalMateri}`, color: 'text-cyan-700' },
          ].map(stat => (
            <div key={stat.icon} className="glass flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl shadow-md">
              <span className="text-base sm:text-xl">{stat.icon}</span>
              <span className={`font-bold text-sm sm:text-base ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </motion.div>

        {/* Mascot + Title */}
        <div className="flex flex-col items-center gap-2 mb-5 sm:mb-6">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
          >
            <Mascot mood="wave" size={90} className="drop-shadow-2xl sm:w-[110px] sm:h-[110px]" />
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-fluid-5xl font-black gradient-text drop-shadow-lg leading-tight">
              💰 MONEY
            </h1>
            <h1 className="text-fluid-5xl font-black gradient-text drop-shadow-lg leading-tight">
              ADVENTURE
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-600 font-semibold mt-1 text-fluid-sm"
            >
              ✨ Belajar Mengenal Uang ✨
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-500 text-fluid-xs mt-1 max-w-xs mx-auto"
            >
              Belajar menjadi menyenangkan melalui permainan interaktif
            </motion.p>
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/materi')}
            className="animate-pulse-glow"
          >
            ▶ Mulai Belajar
          </Button>
        </motion.div>

        {/* Menu Cards */}
        <div className="w-full max-w-2xl lg:max-w-4xl">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-center font-bold text-gray-700 mb-3 sm:mb-4 text-fluid-base"
          >
            🎯 Menu Pembelajaran
          </motion.h2>

          {/* Responsive grid: 2 cols on mobile, 3 on sm, 5 on lg */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {menuItems.map((item) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + item.delay, type: 'spring', stiffness: 250 }}
                whileHover={{ y: -6, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(item.path)}
                className="cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${item.color} rounded-2xl p-3 sm:p-4 shadow-xl text-center text-white h-full`}>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: item.delay }}
                    className="text-3xl sm:text-4xl mb-1.5 sm:mb-2"
                  >
                    {item.emoji}
                  </motion.div>
                  <p className="font-bold text-sm sm:text-base">{item.label}</p>
                  <p className="text-[10px] sm:text-xs text-white/80 mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
