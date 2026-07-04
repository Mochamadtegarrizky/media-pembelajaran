import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export default function PageHeader({ title, subtitle, emoji, onBack, showStats = true }) {
  const navigate = useNavigate();
  const { coins, stars } = useApp();

  const handleBack = () => {
    if (onBack) onBack();
    else navigate('/home');
  };

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass sticky top-0 z-40 shadow-lg"
      style={{ paddingLeft: 'max(1rem, env(safe-area-inset-left))', paddingRight: 'max(1rem, env(safe-area-inset-right))' }}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 py-2.5 sm:py-3">
        {/* Back button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleBack}
          className="flex items-center gap-1.5 bg-indigo-100 hover:bg-indigo-200 active:bg-indigo-300 text-indigo-700 font-bold px-3 py-2 rounded-xl transition-colors flex-shrink-0"
          style={{ minHeight: 44 }}
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline text-sm">Kembali</span>
        </motion.button>

        {/* Title */}
        <div className="flex-1 text-center min-w-0 px-2">
          <h1 className="text-base sm:text-lg md:text-xl font-bold gradient-text flex items-center justify-center gap-1.5 truncate">
            {emoji && <span>{emoji}</span>}
            {title}
          </h1>
          {subtitle && (
            <p className="text-[10px] sm:text-xs text-gray-500 hidden xs:block truncate">{subtitle}</p>
          )}
        </div>

        {/* Stats */}
        {showStats && (
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <div className="flex items-center gap-1 bg-yellow-100 px-2 sm:px-3 py-1.5 rounded-xl">
              <span className="text-base sm:text-lg leading-none">🪙</span>
              <span className="font-bold text-yellow-700 text-xs sm:text-sm">{coins}</span>
            </div>
            <div className="flex items-center gap-1 bg-indigo-100 px-2 sm:px-3 py-1.5 rounded-xl">
              <span className="text-base sm:text-lg leading-none">⭐</span>
              <span className="font-bold text-indigo-700 text-xs sm:text-sm">{stars}</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
