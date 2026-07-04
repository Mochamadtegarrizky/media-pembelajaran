import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  glass = true,
  hover = true,
  float = false,
  floatDelay = 0,
  onClick,
  gradient,
  ...props
}) {
  const floatStyle = float
    ? { animation: `float 3s ease-in-out infinite`, animationDelay: `${floatDelay}s` }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover && !float ? { y: -6, scale: 1.02 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={floatStyle}
      onClick={onClick}
      className={`
        rounded-2xl
        ${glass ? 'glass' : 'bg-white'}
        ${hover ? 'cursor-pointer' : ''}
        ${gradient || ''}
        shadow-xl
        transition-shadow duration-200
        ${hover ? 'hover:shadow-2xl' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
