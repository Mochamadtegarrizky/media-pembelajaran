import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, max = 100, label, color = 'primary', className = '' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    primary: 'from-indigo-400 to-indigo-600',
    secondary: 'from-cyan-400 to-cyan-600',
    success: 'from-green-400 to-green-600',
    accent: 'from-yellow-400 to-amber-500',
    danger: 'from-red-400 to-red-600',
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between mb-1 text-sm font-semibold text-gray-600">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colors[color]} shadow-md`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
