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
          duration: 1.2,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.3
        }
      }
    }
  };

  const slashVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 0.8,
          ease: 'easeOut'
        },
        opacity: {
          duration: 0.2
        }
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 1.6,
        duration: 0.5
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
            d="M8 44 C14 30, 20 12, 26 8 C32 12, 38 30, 44 44
               M50 44 C56 30, 62 12, 68 8 C74 12, 80 30, 86 44
               M5 32 L90 26"
            stroke="#6366F1"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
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
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#A5B4FC" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
          <linearGradient id="slashGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A7F3D0" />
            <stop offset="50%" stopColor="#A5B4FC" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
          <filter id="logoGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* First A - Cursive Style */}
        <motion.path
          d="M8 44 C14 30, 20 12, 26 8 C32 12, 38 30, 44 44"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
        />
        
        {/* Second A - Cursive Style */}
        <motion.path
          d="M50 44 C56 30, 62 12, 68 8 C74 12, 80 30, 86 44"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        />
        
        {/* Single Inclined Slash Through Both A's - Fashion Style */}
        <motion.path
          d="M5 34 L90 24"
          stroke="url(#slashGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#logoGlow)"
          variants={slashVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        />
      </svg>
    </motion.div>
  );
};

export default AnimatedLogo;
