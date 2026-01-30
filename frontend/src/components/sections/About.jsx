import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { profileData, education, awards } from '../../data/mock';

const About = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="relative py-32 bg-[#08080C] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4F46E5]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D1FAE5]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-20"
        >
          <motion.p variants={itemVariants} className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">
            01. ABOUT ME
          </motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
            Building the Future with
            <span className="block gradient-text-aurora">Code & Intelligence</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Bio Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-white/70 text-lg leading-relaxed">
                I'm <span className="text-[#D1FAE5] font-medium">{profileData.name}</span>, a passionate 
                Computer Science graduate student at <span className="text-white">Sapienza University of Rome</span>. 
                My journey in tech is driven by a deep curiosity for building intelligent systems that solve 
                real-world problems.
              </p>
              <p className="text-white/60 leading-relaxed">
                With expertise spanning from deep learning architectures to scalable backend systems, 
                I thrive at the intersection of machine learning and software engineering. My work focuses 
                on computer vision, transfer learning, and building robust AI pipelines.
              </p>
              <p className="text-white/60 leading-relaxed">
                I'm highly driven, analytical, and motivated to simplify complex systems while delivering 
                reliable, scalable solutions. Comfortable learning new stacks quickly and choosing tools 
                based on problem constraints rather than trends.
              </p>
            </motion.div>

            {/* Quick Info */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 mt-8"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-[#4F46E5]/10 border border-[#4F46E5]/30">
                <MapPin size={16} className="text-[#D1FAE5]" />
                <span className="text-white/70 text-sm">{profileData.location}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#4F46E5]/10 border border-[#4F46E5]/30">
                <GraduationCap size={16} className="text-[#D1FAE5]" />
                <span className="text-white/70 text-sm">MSc Computer Science</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Education & Awards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            {/* Education */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <GraduationCap size={20} className="text-[#4F46E5]" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="group p-5 bg-white/[0.02] border border-white/5 hover:border-[#4F46E5]/30 hover:bg-[#4F46E5]/[0.02] transition-all duration-300"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-white font-medium group-hover:text-[#D1FAE5] transition-colors">
                        {edu.degree}
                      </h4>
                      <span className="text-white/40 text-xs font-mono flex items-center gap-1">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{edu.institution}</p>
                    {edu.scholarship && (
                      <span className="inline-block px-2 py-1 bg-[#D1FAE5]/10 text-[#D1FAE5] text-xs font-mono">
                        {edu.scholarship}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <Award size={20} className="text-[#4F46E5]" />
                Achievements
              </h3>
              <div className="grid gap-3">
                {awards.map((award, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white/[0.02] border border-white/5 hover:border-[#4F46E5]/30 transition-all duration-300"
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-2 h-2 mt-2 bg-[#4F46E5] rounded-full flex-shrink-0" />
                    <div>
                      <h4 className="text-white text-sm font-medium">{award.title}</h4>
                      <p className="text-white/50 text-xs mt-1">{award.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
