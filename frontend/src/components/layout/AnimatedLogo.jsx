import React from 'react';
import { motion } from 'framer-motion';

const AnimatedLogo = ({ className = '' }) => {
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 2,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.5
        }
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 1.5,
        duration: 0.8
      }
    }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial="hidden"
      animate="visible"
    >
      {/* Glow Layer */}
      <motion.div
        variants={glowVariants}
        className="absolute inset-0 blur-md"
      >
        <svg
          viewBox="0 0 100 50"
          className="w-full h-full"
          fill="none"
        >
          <path
            d="M10 45 L25 10 L40 45 M17 32 L33 32
               M50 45 L65 10 L80 45 M57 32 L73 32"
            stroke="#4F46E5"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
      </motion.div>

      {/* Main Logo */}
      <svg
        viewBox="0 0 100 50"
        className="w-full h-full relative z-10"
        fill="none"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
          <filter id="logoGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* First A - Cursive Style */}
        <motion.path
          d="M8 45 C12 35, 18 15, 25 10 C32 15, 38 35, 42 45"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
        />
        <motion.path
          d="M15 32 L35 32"
          stroke="url(#logoGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        />
        
        {/* Second A - Cursive Style */}
        <motion.path
          d="M48 45 C52 35, 58 15, 65 10 C72 15, 78 35, 82 45"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        />
        <motion.path
          d="M55 32 L75 32"
          stroke="url(#logoGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        />

        {/* Connecting Flourish */}
        <motion.path
          d="M42 42 C44 38, 46 38, 48 42"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        />
      </svg>
    </motion.div>
  );
};

export default AnimatedLogo;
