import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap } from 'lucide-react';
import { skills, skillCategories } from '../../data/mock';

// Animated Skill Pill - Fun but not over-animated
const SkillPill = ({ skill, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const category = skillCategories.find(c => c.id === skill.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <motion.div
        className="relative px-4 py-3 bg-[#1E1E2A] border border-white/10 rounded-xl cursor-default transition-colors duration-300 hover:border-[#6366F1]/40 hover:bg-[#6366F1]/5"
        animate={{ scale: isHovered ? 1.02 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: category?.color }}
            />
            <span className="text-white font-medium text-sm">{skill.name}</span>
          </div>
          
          {/* Level indicator */}
          <div className="flex items-center gap-2">
            <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: category?.color }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 0.8, delay: index * 0.03 + 0.2 }}
              />
            </div>
            <span 
              className="text-xs font-mono min-w-[32px] text-right transition-colors"
              style={{ color: isHovered ? category?.color : 'rgba(255,255,255,0.5)' }}
            >
              {skill.level}%
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Radar Chart - The "cool map" visualization
const SkillRadar = ({ isInView }) => {
  const categories = skillCategories.map(cat => {
    const catSkills = skills.filter(s => s.category === cat.id);
    const avgLevel = catSkills.length > 0 
      ? catSkills.reduce((acc, s) => acc + s.level, 0) / catSkills.length 
      : 0;
    return { ...cat, level: avgLevel };
  });

  const centerX = 160;
  const centerY = 160;
  const maxRadius = 110;

  const getCoordinates = (index, level) => {
    const angle = (index * 2 * Math.PI) / categories.length - Math.PI / 2;
    const radius = (level / 100) * maxRadius;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  const polygonPoints = categories
    .map((cat, i) => {
      const coords = getCoordinates(i, cat.level);
      return `${coords.x},${coords.y}`;
    })
    .join(' ');

  return (
    <div className="relative w-[320px] h-[320px]">
      <svg viewBox="0 0 320 320" className="w-full h-full">
        {/* Grid circles with labels */}
        {[25, 50, 75, 100].map((level, i) => (
          <g key={i}>
            <circle
              cx={centerX}
              cy={centerY}
              r={(level / 100) * maxRadius}
              fill="none"
              stroke="rgba(99, 102, 241, 0.1)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {level === 100 && (
              <text
                x={centerX + 5}
                y={centerY - maxRadius - 5}
                fill="rgba(255,255,255,0.3)"
                fontSize="10"
                fontFamily="monospace"
              >
                {level}%
              </text>
            )}
          </g>
        ))}

        {/* Axis lines */}
        {categories.map((cat, i) => {
          const coords = getCoordinates(i, 100);
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={coords.x}
              y2={coords.y}
              stroke="rgba(99, 102, 241, 0.15)"
              strokeWidth="1"
            />
          );
        })}

        {/* Animated skill polygon */}
        <motion.polygon
          points={polygonPoints}
          fill="rgba(99, 102, 241, 0.15)"
          stroke="#6366F1"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: 'center' }}
        />

        {/* Animated outer glow polygon */}
        <motion.polygon
          points={polygonPoints}
          fill="none"
          stroke="#6366F1"
          strokeWidth="4"
          opacity="0.2"
          filter="blur(8px)"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 0.3, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ transformOrigin: 'center' }}
        />

        {/* Data points with pulse effect */}
        {categories.map((cat, i) => {
          const coords = getCoordinates(i, cat.level);
          return (
            <g key={i}>
              {/* Pulse ring */}
              <motion.circle
                cx={coords.x}
                cy={coords.y}
                r="12"
                fill="none"
                stroke={cat.color}
                strokeWidth="1"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { 
                  opacity: [0, 0.5, 0], 
                  scale: [0.5, 1.5, 2] 
                } : {}}
                transition={{ 
                  duration: 2, 
                  delay: 1 + i * 0.15, 
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              />
              {/* Main point */}
              <motion.circle
                cx={coords.x}
                cy={coords.y}
                r="6"
                fill={cat.color}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
              />
              {/* Inner glow */}
              <motion.circle
                cx={coords.x}
                cy={coords.y}
                r="3"
                fill="white"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 0.6 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
              />
            </g>
          );
        })}
      </svg>

      {/* Category Labels */}
      {categories.map((cat, i) => {
        const coords = getCoordinates(i, 130);
        return (
          <motion.div
            key={i}
            className="absolute text-xs font-medium whitespace-nowrap"
            style={{
              left: coords.x,
              top: coords.y,
              transform: 'translate(-50%, -50%)',
              color: cat.color
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
          >
            {cat.name}
          </motion.div>
        );
      })}

      {/* Center Stats */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.2 }}
      >
        <div className="text-center">
          <p className="text-3xl font-bold text-[#A7F3D0] font-mono">87%</p>
          <p className="text-white/40 text-xs">Average</p>
        </div>
      </motion.div>
    </div>
  );
};

const SkillsHero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredSkills = activeCategory 
    ? skills.filter(s => s.category === activeCategory)
    : skills;

  return (
    <section id="skills" className="relative py-28 bg-[#0F0F14] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6366F1]/5 rounded-full blur-[120px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#6366F1] font-mono text-sm tracking-wider mb-4">02. SKILL MATRIX</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="gradient-text-aurora">Arsenal</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            A visual map of expertise across machine learning, 
            backend development, and data engineering.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
              activeCategory === null 
                ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/25' 
                : 'bg-[#1E1E2A] text-white/60 hover:text-white border border-white/10 hover:border-[#6366F1]/30'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeCategory === cat.id 
                  ? 'text-black shadow-lg' 
                  : 'bg-[#1E1E2A] text-white/60 hover:text-white border border-white/10 hover:border-[#6366F1]/30'
              }`}
              style={activeCategory === cat.id ? { 
                backgroundColor: cat.color,
                boxShadow: `0 10px 25px ${cat.color}40`
              } : {}}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow behind radar */}
              <div className="absolute inset-0 bg-[#6366F1]/10 rounded-full blur-3xl scale-75" />
              <SkillRadar isInView={isInView} />
            </div>
          </motion.div>

          {/* Skill Pills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredSkills.map((skill, index) => (
              <SkillPill
                key={skill.name}
                skill={skill}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>

        {/* Category Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-14 pt-8 border-t border-white/5"
        >
          {skillCategories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: cat.color }} 
              />
              <span className="text-white/50 text-sm">{cat.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsHero;
