import React from 'react';
import { motion } from 'motion/react';

interface LogoProps {
  variant?: 'full' | 'wordmark' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Logo({ variant = 'full', size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-12',
    xl: 'h-16'
  };

  const iconSizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  const LogoIcon = ({ className: iconClassName = '' }: { className?: string }) => (
    <motion.div 
      className={`relative bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg ${iconSizeClasses[size]} ${iconClassName}`}
      whileHover={{ 
        scale: 1.05,
        rotate: 5,
        boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.3)"
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Luxury background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-xl blur-md" />
      
      {/* Checkmark with animation */}
      <motion.svg 
        className="w-1/2 h-1/2 text-white relative z-10" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
      >
        <motion.path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={3} 
          d="M5 13l4 4L19 7"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
        />
      </motion.svg>
      
      {/* Animated progress dot */}
      <motion.div 
        className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full border-2 border-white shadow-lg"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Sparkle effects */}
      <motion.div
        className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full"
        animate={{ 
          opacity: [0, 1, 0],
          scale: [0, 1, 0]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          delay: 0.5
        }}
      />
      <motion.div
        className="absolute bottom-1 right-1 w-1 h-1 bg-white rounded-full"
        animate={{ 
          opacity: [0, 1, 0],
          scale: [0, 1, 0]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          delay: 1
        }}
      />
    </motion.div>
  );

  const LogoText = ({ className: textClassName = '' }: { className?: string }) => (
    <motion.span 
      className={`font-bold bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 bg-clip-text text-transparent ${textSizeClasses[size]} ${textClassName}`}
      whileHover={{ 
        scale: 1.05,
        backgroundImage: 'linear-gradient(to right, rgb(59, 130, 246), rgb(6, 182, 212), rgb(59, 130, 246))'
      }}
      transition={{ duration: 0.3 }}
    >
      Taskly
    </motion.span>
  );

  if (variant === 'icon') {
    return <LogoIcon className={className} />;
  }

  if (variant === 'wordmark') {
    return <LogoText className={className} />;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon />
      <LogoText />
    </div>
  );
}