import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen, MapPin } from 'lucide-react';
import { education, awards } from '../../data/portfolio';

// Clean 3D Education Card - No overlapping
const EducationCard = ({ edu, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <motion.div
        className={`relative p-8 bg-[#1A1A24] border rounded-2xl transition-all duration-500 ${
          isHovered 
            ? 'border-[#6366F1]/50 shadow-xl shadow-[#6366F1]/10' 
            : 'border-white/10'
        }`}
        animate={{ y: isHovered ? -4 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Top Accent */}
        <div className={`absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-[#6366F1] to-[#A7F3D0] transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />

        {/* Header Row */}
        <div className="flex items-start justify-between mb-6">
          <motion.div
            className={`w-14 h-14 flex items-center justify-center rounded-xl border transition-all duration-300 ${
              isHovered 
                ? 'bg-[#6366F1]/20 border-[#6366F1]/40' 
                : 'bg-white/5 border-white/10'
            }`}
            animate={{ rotate: isHovered ? 5 : 0 }}
          >
            <GraduationCap size={28} className={isHovered ? 'text-[#A7F3D0]' : 'text-[#6366F1]'} />
          </motion.div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full">
            <Calendar size={14} className="text-white/50" />
            <span className="text-white/60 text-sm font-mono">{edu.period}</span>
          </div>
        </div>

        {/* Degree */}
        <h3 className="text-white text-2xl font-bold mb-2 group-hover:text-[#A7F3D0] transition-colors">
          {edu.degree}
        </h3>

        {/* Institution */}
        <div className="flex items-center gap-2 text-white/70 mb-2">
          <MapPin size={16} className="text-[#6366F1]" />
          <span className="font-medium">{edu.institution}</span>
        </div>

        {edu.grade && (
          <p className="text-[#A5B4FC] text-sm font-mono mb-4">{edu.grade}</p>
        )}

        {/* Scholarship Badge */}
        {edu.scholarship && (
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#A7F3D0]/10 border border-[#A7F3D0]/30 rounded-lg text-[#A7F3D0] text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.2 + 0.3 }}
          >
            <Award size={16} />
            {edu.scholarship}
          </motion.div>
        )}

        {/* Courses */}
        {edu.courses && (
          <div className="pt-6 border-t border-white/5">
            <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
              <BookOpen size={12} />
              Key Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {edu.courses.map((course, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: index * 0.2 + 0.4 + i * 0.05 }}
                  className="px-3 py-1.5 bg-white/5 text-white/70 text-xs rounded-lg border border-white/5 hover:border-[#6366F1]/30 transition-colors"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

// Achievement Card
const AchievementCard = ({ award, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.4 + index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="p-5 bg-[#1A1A24] border border-white/10 rounded-xl hover:border-[#A7F3D0]/30 transition-all duration-300"
        animate={{ x: isHovered ? 4 : 0 }}
      >
        <div className="flex items-start gap-4">
          <div className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors duration-300 ${
            isHovered ? 'bg-[#A7F3D0]/20' : 'bg-[#A7F3D0]/10'
          }`}>
            <Award size={18} className="text-[#A7F3D0]" />
          </div>
          <div>
            <h4 className="text-white font-medium mb-1">{award.title}</h4>
            <p className="text-white/50 text-sm">{award.description}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Education3D = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="relative py-28 bg-[#0F0F14] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6366F1]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#A7F3D0]/5 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#6366F1] font-mono text-sm tracking-wider mb-4">03. ACADEMIC JOURNEY</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education <span className="gradient-text-aurora">Path</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Computer science degrees from Sapienza University of Rome and the University of Debrecen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Cards - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {education.map((edu, index) => (
              <EducationCard
                key={index}
                edu={edu}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          {/* Achievements Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <Award size={20} className="text-[#A7F3D0]" />
                Achievements
              </h3>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <AchievementCard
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
