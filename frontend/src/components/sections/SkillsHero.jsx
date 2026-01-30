import React, { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { skills, skillCategories } from '../../data/mock';

// 3D Skill Orb Component
const SkillOrb = ({ skill, index, totalSkills }) => {
  const [isHovered, setIsHovered] = useState(false);
  const category = skillCategories.find(c => c.id === skill.category);
  
  // Calculate position on a 3D sphere
  const phi = Math.acos(-1 + (2 * index) / totalSkills);
  const theta = Math.sqrt(totalSkills * Math.PI) * phi;
  
  const x = Math.cos(theta) * Math.sin(phi) * 150;
  const y = Math.sin(theta) * Math.sin(phi) * 120;
  const z = Math.cos(phi) * 80;
  
  const scale = (z + 100) / 180; // Depth-based scaling
  const opacity = 0.4 + scale * 0.6;

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        zIndex: Math.round(z + 100)
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: isHovered ? 1 : opacity, 
        scale: isHovered ? 1.2 : scale 
      }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`relative px-4 py-2 backdrop-blur-md border transition-all duration-300 ${
          isHovered 
            ? 'bg-[#4F46E5]/30 border-[#4F46E5]/60 shadow-lg shadow-[#4F46E5]/20' 
            : 'bg-white/5 border-white/10'
        }`}
        style={{
          transform: `perspective(1000px) rotateX(${-y/10}deg) rotateY(${x/10}deg)`,
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: category?.color }}
          />
          <span className={`text-sm font-medium whitespace-nowrap transition-colors ${
            isHovered ? 'text-white' : 'text-white/80'
          }`}>
            {skill.name}
          </span>
          <span 
            className={`text-xs font-mono transition-opacity ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ color: category?.color }}
          >
            {skill.level}%
          </span>
        </div>
        
        {/* Glow effect */}
        {isHovered && (
          <div 
            className="absolute inset-0 -z-10 blur-xl opacity-50"
            style={{ backgroundColor: category?.color }}
          />
        )}
      </div>
    </motion.div>
  );
};

// Animated Skill Bars with 3D depth
const SkillBar3D = ({ skill, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const category = skillCategories.find(c => c.id === skill.category);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50, rotateY: -15 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="relative p-3 bg-white/[0.02] border border-white/5 hover:border-[#4F46E5]/30 transition-all duration-300"
        animate={{
          rotateX: isHovered ? 5 : 0,
          rotateY: isHovered ? -5 : 0,
          z: isHovered ? 20 : 0
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: category?.color }}
            />
            <span className="text-white text-sm font-medium">{skill.name}</span>
          </div>
          <span 
            className="text-xs font-mono"
            style={{ color: category?.color }}
          >
            {skill.level}%
          </span>
        </div>
        
        {/* 3D Progress Bar */}
        <div className="relative h-1.5 bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : {}}
            transition={{ duration: 1, delay: index * 0.05 + 0.2, ease: 'easeOut' }}
            className="absolute inset-y-0 left-0"
            style={{ 
              backgroundColor: category?.color,
              boxShadow: isHovered ? `0 0 20px ${category?.color}` : 'none'
            }}
          />
        </div>
        
        {/* 3D Shadow Layer */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ transform: 'translateZ(-10px)' }}
        />
      </motion.div>
    </motion.div>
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
    <section id="skills" className="relative py-24 bg-[#08080C] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4F46E5]/5 rounded-full blur-[150px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">02. SKILL MATRIX</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="gradient-text-aurora">Arsenal</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            A dimensional visualization of expertise across machine learning, 
            backend development, and data engineering.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
              activeCategory === null 
                ? 'bg-[#4F46E5] text-white' 
                : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id 
                  ? 'text-black' 
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
              }`}
              style={activeCategory === cat.id ? { backgroundColor: cat.color } : {}}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* 3D Skill Orbs Cloud */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="relative h-[400px] hidden lg:block"
          >
            {filteredSkills.map((skill, index) => (
              <SkillOrb
                key={skill.name}
                skill={skill}
                index={index}
                totalSkills={filteredSkills.length}
              />
            ))}
            
            {/* Center Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#4F46E5]/20 rounded-full blur-3xl" />
          </motion.div>

          {/* 3D Skill Bars */}
          <div className="space-y-3" style={{ perspective: '1000px' }}>
            {filteredSkills.slice(0, 10).map((skill, index) => (
              <SkillBar3D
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
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 mt-12 pt-8 border-t border-white/5"
        >
          {skillCategories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2">
              <div className="w-3 h-3" style={{ backgroundColor: cat.color }} />
              <span className="text-white/50 text-sm">{cat.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsHero;
