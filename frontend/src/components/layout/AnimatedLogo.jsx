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
          duration: 1.5,
          ease: 'easeInOut'
        },
        opacity: {
          duration: 0.3
        }
      }
    }
  };

  const crossbarVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 0.6,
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
        delay: 1.8,
        duration: 0.6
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
            d="M10 44 L25 8 L40 44 M16 30 L34 30
               M52 44 L67 8 L82 44 M58 30 L76 30"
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
          <filter id="logoGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* First A - Left stroke */}
        <motion.path
          d="M10 44 L25 8"
          stroke="url(#logoGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
        />
        
        {/* First A - Right stroke */}
        <motion.path
          d="M25 8 L40 44"
          stroke="url(#logoGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
        />
        
        {/* First A - Crossbar */}
        <motion.path
          d="M16 30 L34 30"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#logoGlow)"
          variants={crossbarVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        />
        
        {/* Second A - Left stroke */}
        <motion.path
          d="M52 44 L67 8"
          stroke="url(#logoGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        />
        
        {/* Second A - Right stroke */}
        <motion.path
          d="M67 8 L82 44"
          stroke="url(#logoGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#logoGlow)"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        />
        
        {/* Second A - Crossbar */}
        <motion.path
          d="M58 30 L76 30"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#logoGlow)"
          variants={crossbarVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.4 }}
        />

        {/* Small decorative dot between letters */}
        <motion.circle
          cx="46"
          cy="44"
          r="2"
          fill="url(#logoGradient)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.3 }}
        />
      </svg>
    </motion.div>
  );
};

export default AnimatedLogo;
