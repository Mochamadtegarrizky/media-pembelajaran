import React, { useCallback } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-300/50 hover:shadow-indigo-400/70',
  secondary: 'bg-gradient-to-r from-cyan-400 to-cyan-600 text-white shadow-lg shadow-cyan-300/50 hover:shadow-cyan-400/70',
  accent: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg shadow-yellow-300/50 hover:shadow-yellow-400/70',
  success: 'bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg shadow-green-300/50 hover:shadow-green-400/70',
  danger: 'bg-gradient-to-r from-red-400 to-red-600 text-white shadow-lg shadow-red-300/50 hover:shadow-red-400/70',
  ghost: 'bg-white/80 text-indigo-700 border-2 border-indigo-200 shadow-md hover:bg-indigo-50',
  outline: 'bg-transparent text-indigo-600 border-2 border-indigo-400 hover:bg-indigo-50',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-2xl',
  xl: 'px-10 py-5 text-xl rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  icon,
  ...props
}) {
  const handleClick = useCallback((e) => {
    if (disabled) return;
    // Ripple effect
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple-circle');
    const existing = btn.querySelector('.ripple-circle');
    if (existing) existing.remove();
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
    onClick && onClick(e);
  }, [disabled, onClick]);

  return (
    <motion.button
      type={type}
      whileHover={disabled ? {} : { scale: 1.05, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      onClick={handleClick}
      disabled={disabled}
      className={`
        btn-ripple
        font-bold font-poppins
        transition-all duration-200
        cursor-pointer
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </motion.button>
  );
}
