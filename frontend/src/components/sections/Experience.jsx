import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experience } from '../../data/mock';

const ExperienceCard = ({ exp, index, isLast }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex items-start gap-8 group"
    >
      {/* Timeline Line */}
      <div className="hidden md:flex flex-col items-center">
        <div className="relative">
          {/* Node */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
            className="w-4 h-4 bg-black border-2 border-[#00FFD1] z-10 relative"
          >
            <div className="absolute inset-0 bg-[#00FFD1] animate-ping opacity-20" />
          </motion.div>
        </div>
        {/* Connecting Line */}
        {!isLast && (
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            className="w-px bg-gradient-to-b from-[#00FFD1]/50 to-transparent min-h-[120px]"
          />
        )}
      </div>

      {/* Card Content */}
      <motion.div
        className="flex-1 p-6 bg-white/[0.02] border border-white/5 hover:border-[#00FFD1]/30 hover:bg-[#00FFD1]/[0.02] transition-all duration-500 mb-8"
        whileHover={{ x: 8, scale: 1.01 }}
      >
        {/* Period Badge */}
        <div className="flex items-center gap-2 text-[#00FFD1] text-xs font-mono mb-4">
          <Calendar size={12} />
          {exp.period}
        </div>

        {/* Role */}
        <h3 className="text-white text-xl font-semibold mb-2 group-hover:text-[#00FFD1] transition-colors">
          {exp.role}
        </h3>

        {/* Company & Location */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="text-white/70 font-medium flex items-center gap-2">
            <Briefcase size={14} className="text-[#00FFD1]" />
            {exp.company}
          </span>
          <span className="text-white/50 text-sm flex items-center gap-1">
            <MapPin size={12} />
            {exp.location}
          </span>
        </div>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          {exp.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-4">
          {exp.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-white/50 text-sm">
              <ChevronRight size={14} className="text-[#00FFD1] mt-0.5 flex-shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((tech, i) => (
            <span
              key={i}
              className="px-2 py-1 bg-white/5 text-white/60 text-xs border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Decorative Corner */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#00FFD1]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>
    </motion.div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const streamOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="experience" className="relative py-32 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      {/* Data Stream Effect */}
      <motion.div
        style={{ opacity: streamOpacity }}
        className="absolute left-[calc(50%-400px)] md:left-[calc(7%+7px)] top-0 bottom-0 w-px"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FFD1]/20 to-transparent" />
        <motion.div
          className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#00FFD1] to-transparent"
          animate={{ y: ['0%', '300%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{ opacity: 0.3 }}
        />
      </motion.div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8" ref={containerRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#00FFD1] font-mono text-sm tracking-wider mb-4">03. DATA STREAM</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience <span className="text-[#00FFD1]">Timeline</span>
          </h2>
          <p className="text-white/50 max-w-xl">
            A continuous flow of learning, building, and growing through diverse roles 
            and challenging environments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {experience.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={index}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
