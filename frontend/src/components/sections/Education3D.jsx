import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { education, awards } from '../../data/mock';

// 3D Floating Glass Tile Component
const GlassTile3D = ({ edu, index, isActive, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      className="relative cursor-pointer"
      style={{ 
        perspective: '1500px',
        transformStyle: 'preserve-3d'
      }}
      initial={{ opacity: 0, y: 100, rotateX: -30 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        rotateX: 0,
        z: isActive ? 50 : 0,
        scale: isActive ? 1.05 : 1
      }}
      transition={{ 
        delay: index * 0.2, 
        duration: 0.8,
        type: 'spring',
        stiffness: 100
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={`relative p-8 backdrop-blur-xl border transition-all duration-500 ${
          isActive 
            ? 'bg-[#4F46E5]/20 border-[#4F46E5]/50 shadow-2xl shadow-[#4F46E5]/20' 
            : 'bg-white/[0.03] border-white/10 hover:border-[#4F46E5]/30'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -5 : 0,
        }}
      >
        {/* Glowing Edge Effect */}
        <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${
          isActive ? 'opacity-100' : 'group-hover:opacity-50'
        }`}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4F46E5] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D1FAE5] to-transparent" />
        </div>

        {/* Icon */}
        <motion.div
          className={`w-16 h-16 flex items-center justify-center mb-6 border transition-all duration-300 ${
            isActive 
              ? 'bg-[#4F46E5]/30 border-[#4F46E5]/50' 
              : 'bg-white/5 border-white/10'
          }`}
          style={{ transform: 'translateZ(30px)' }}
          animate={{ rotateY: isHovered ? 10 : 0 }}
        >
          <GraduationCap size={32} className={isActive ? 'text-[#D1FAE5]' : 'text-[#4F46E5]'} />
        </motion.div>

        {/* Degree */}
        <motion.h3 
          className="text-white text-2xl font-bold mb-2"
          style={{ transform: 'translateZ(20px)' }}
        >
          {edu.degree}
        </motion.h3>

        {/* Institution */}
        <motion.p 
          className="text-[#D1FAE5] text-lg font-medium mb-4"
          style={{ transform: 'translateZ(15px)' }}
        >
          {edu.institution}
        </motion.p>

        {/* Period */}
        <motion.div 
          className="flex items-center gap-2 text-white/50 text-sm mb-4"
          style={{ transform: 'translateZ(10px)' }}
        >
          <Calendar size={14} />
          {edu.period}
        </motion.div>

        {/* Scholarship Badge */}
        {edu.scholarship && (
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#D1FAE5]/10 border border-[#D1FAE5]/30 text-[#D1FAE5] text-sm font-mono"
            style={{ transform: 'translateZ(25px)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 + 0.5 }}
          >
            <Award size={14} />
            {edu.scholarship}
          </motion.div>
        )}

        {/* Courses - Shown on active */}
        <AnimatePresence>
          {isActive && edu.courses && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 pt-6 border-t border-white/10"
            >
              <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                <BookOpen size={12} />
                Key Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.courses.map((course, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="px-2 py-1 bg-white/5 text-white/70 text-xs border border-white/10"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Depth Layers */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/5 to-transparent pointer-events-none"
          style={{ transform: 'translateZ(-20px)' }}
        />
      </motion.div>
    </motion.div>
  );
};

// 3D Achievement Card
const AchievementCard3D = ({ award, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, rotateY: 20 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="p-5 bg-white/[0.02] border border-white/5 hover:border-[#D1FAE5]/30 transition-all duration-300"
        animate={{
          rotateY: isHovered ? -8 : 0,
          rotateX: isHovered ? 5 : 0,
          z: isHovered ? 30 : 0
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex items-start gap-4">
          <motion.div
            className="w-10 h-10 flex items-center justify-center bg-[#D1FAE5]/10 border border-[#D1FAE5]/20"
            animate={{ rotateY: isHovered ? 15 : 0 }}
            style={{ transform: 'translateZ(15px)' }}
          >
            <Award size={18} className="text-[#D1FAE5]" />
          </motion.div>
          <div style={{ transform: 'translateZ(10px)' }}>
            <h4 className="text-white font-medium mb-1">{award.title}</h4>
            <p className="text-white/50 text-sm">{award.description}</p>
          </div>
        </div>
        
        {/* Glow on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-[#D1FAE5]/5 blur-xl -z-10" />
        )}
      </motion.div>
    </motion.div>
  );
};

const Education3D = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % education.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + education.length) % education.length);

  return (
    <section id="education" className="relative py-32 bg-[#08080C] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#D1FAE5]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">03. ACADEMIC JOURNEY</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education <span className="gradient-text-aurora">Dimension</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            A dimensional journey through academic excellence and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* 3D Education Cards - Takes 2 columns */}
          <div className="lg:col-span-2">
            {/* Navigation */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                {education.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 transition-all duration-300 ${
                      index === activeIndex 
                        ? 'bg-[#4F46E5] scale-125' 
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={prevSlide}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-[#4F46E5]/50 hover:bg-[#4F46E5]/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft size={18} className="text-white/70" />
                </motion.button>
                <motion.button
                  onClick={nextSlide}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-[#4F46E5]/50 hover:bg-[#4F46E5]/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight size={18} className="text-white/70" />
                </motion.button>
              </div>
            </div>

            {/* 3D Cards Stack */}
            <div className="relative" style={{ perspective: '2000px', minHeight: '400px' }}>
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    x: (index - activeIndex) * 40,
                    z: index === activeIndex ? 0 : -100 - Math.abs(index - activeIndex) * 50,
                    rotateY: (index - activeIndex) * -10,
                    opacity: Math.abs(index - activeIndex) > 1 ? 0 : 1 - Math.abs(index - activeIndex) * 0.3,
                    scale: index === activeIndex ? 1 : 0.9
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    pointerEvents: index === activeIndex ? 'auto' : 'none'
                  }}
                >
                  <GlassTile3D
                    edu={edu}
                    index={index}
                    isActive={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <Award size={20} className="text-[#D1FAE5]" />
                Achievements
              </h3>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <AchievementCard3D
                    key={index}
                    award={award}
                    index={index}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education3D;
