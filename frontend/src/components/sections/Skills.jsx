import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills, skillCategories } from '../../data/mock';

const SkillBar = ({ skill, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const category = skillCategories.find(c => c.id === skill.category);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-medium">{skill.name}</span>
          <span 
            className="px-2 py-0.5 text-xs font-mono opacity-60"
            style={{ backgroundColor: `${category?.color}15`, color: category?.color }}
          >
            {category?.name}
          </span>
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0.5 }}
          className="text-xs font-mono"
          style={{ color: category?.color }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="relative h-2 bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.05 + 0.2, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0"
          style={{ backgroundColor: category?.color }}
        />
        {/* Glow effect on hover */}
        <motion.div
          animate={{ opacity: isHovered ? 0.5 : 0 }}
          className="absolute inset-0"
          style={{ 
            background: `linear-gradient(90deg, ${category?.color}00, ${category?.color}50)`,
            width: `${skill.level}%`
          }}
        />
      </div>
    </motion.div>
  );
};

const SkillRadar = ({ isInView }) => {
  const categories = skillCategories.map(cat => {
    const catSkills = skills.filter(s => s.category === cat.id);
    const avgLevel = catSkills.length > 0 
      ? catSkills.reduce((acc, s) => acc + s.level, 0) / catSkills.length 
      : 0;
    return { ...cat, level: avgLevel };
  });

  const centerX = 150;
  const centerY = 150;
  const maxRadius = 100;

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
    <div className="relative w-[300px] h-[300px]">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        {/* Grid circles */}
        {[20, 40, 60, 80, 100].map((level, i) => (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r={(level / 100) * maxRadius}
            fill="none"
            stroke="rgba(79, 70, 229, 0.1)"
            strokeWidth="1"
          />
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
              stroke="rgba(79, 70, 229, 0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Skill polygon */}
        <motion.polygon
          points={polygonPoints}
          fill="rgba(79, 70, 229, 0.15)"
          stroke="#4F46E5"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ transformOrigin: 'center' }}
        />

        {/* Data points */}
        {categories.map((cat, i) => {
          const coords = getCoordinates(i, cat.level);
          return (
            <motion.circle
              key={i}
              cx={coords.x}
              cy={coords.y}
              r="5"
              fill={cat.color}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
            />
          );
        })}
      </svg>

      {/* Labels */}
      {categories.map((cat, i) => {
        const coords = getCoordinates(i, 125);
        return (
          <motion.div
            key={i}
            className="absolute text-xs font-mono whitespace-nowrap"
            style={{
              left: coords.x,
              top: coords.y,
              transform: 'translate(-50%, -50%)',
              color: cat.color
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
          >
            {cat.name}
          </motion.div>
        );
      })}
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-32 bg-[#08080C] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#4F46E5]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#D1FAE5]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">04. SKILL MATRIX</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="gradient-text-aurora">Arsenal</span>
          </h2>
          <p className="text-white/50 max-w-xl">
            A data-driven visualization of my skill distribution across machine learning, 
            backend development, and data engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Skill Bars */}
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          {/* Radar Chart */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, rotate: -180 }}
              animate={isInView ? { opacity: 1, rotate: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <SkillRadar isInView={isInView} />
              
              {/* Center Label */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              >
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#D1FAE5] font-mono text-glow-mint">87%</p>
                  <p className="text-white/40 text-xs">Avg. Proficiency</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Category Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 mt-16 pt-8 border-t border-white/5"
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

export default Skills;
