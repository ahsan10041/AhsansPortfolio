import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Cpu, Code2, Eye, Brain, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../../data/mock';

const categoryIcons = {
  'Computer Vision': Eye,
  'Software Engineering': Code2,
  'NLP': Brain
};

const ProjectCard = ({ project, index, onClick }) => {
  const Icon = categoryIcons[project.category] || Cpu;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onClick={onClick}
      className="group relative cursor-pointer flex-shrink-0 w-[400px] md:w-[450px]"
    >
      {/* Card */}
      <motion.div
        className="relative h-full p-8 bg-[#0D0D12] border border-white/5 hover:border-[#4F46E5]/40 transition-all duration-500 fresnel-glow"
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4F46E5] via-[#818CF8] to-[#D1FAE5] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Category & Icon */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 flex items-center justify-center bg-[#4F46E5]/10 border border-[#4F46E5]/30 group-hover:bg-[#4F46E5]/20 group-hover:border-[#4F46E5]/50 transition-all duration-300">
            <Icon size={28} className="text-[#4F46E5] group-hover:text-[#D1FAE5] transition-colors" />
          </div>
          <span className="text-white/40 text-xs font-mono uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-white text-2xl font-semibold mb-3 group-hover:text-[#D1FAE5] transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.models.slice(0, 3).map((model, i) => (
            <span 
              key={i} 
              className="px-3 py-1 bg-[#4F46E5]/10 text-[#D1FAE5] text-xs font-mono border border-[#4F46E5]/20"
            >
              {model}
            </span>
          ))}
        </div>

        {/* Metrics Preview */}
        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
          {project.metrics.slice(0, 2).map((metric, i) => (
            <span key={i} className="text-[#818CF8] text-xs font-mono">
              {metric}
            </span>
          ))}
        </div>

        {/* View Details Prompt */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[#D1FAE5] text-xs font-mono flex items-center gap-1">
            View Details
            <ChevronRight size={14} />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const Icon = categoryIcons[project.category] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08080C]/95 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass glow-indigo"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-[#D1FAE5] hover:bg-white/5 transition-all z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-8 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 flex items-center justify-center bg-[#4F46E5]/20 border border-[#4F46E5]/40">
              <Icon size={32} className="text-[#D1FAE5]" />
            </div>
            <div>
              <span className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="text-white text-2xl font-bold mt-1">{project.title}</h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Problem Statement */}
          <div>
            <h4 className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider mb-3">Problem Statement</h4>
            <p className="text-white/80 leading-relaxed">{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <h4 className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider mb-3">Solution</h4>
            <p className="text-white/80 leading-relaxed">{project.solution}</p>
          </div>

          {/* Models & Tech */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider mb-3">ML Models</h4>
              <div className="flex flex-wrap gap-2">
                {project.models.map((model, i) => (
                  <span key={i} className="px-3 py-1.5 bg-[#4F46E5]/15 text-[#D1FAE5] text-sm font-mono border border-[#4F46E5]/30">
                    {model}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white/5 text-white/70 text-sm border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div>
            <h4 className="text-[#4F46E5] text-xs font-mono uppercase tracking-wider mb-3">Key Metrics</h4>
            <div className="flex flex-wrap gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="px-4 py-2 bg-[#D1FAE5]/10 border border-[#D1FAE5]/20">
                  <span className="text-[#D1FAE5] font-mono font-medium">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 pt-0">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#4F46E5] text-white font-medium hover:bg-[#4F46E5]/20 border border-[#4F46E5] transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Github size={18} />
            View on GitHub
            <ExternalLink size={16} />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const scrollContainerRef = useRef(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 480;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="projects" className="relative py-32 bg-[#08080C] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#4F46E5]/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="relative" ref={ref}>
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">02. PROJECT SHOWCASE</p>
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  The <span className="gradient-text-aurora">Brain</span>
                </h2>
                <p className="text-white/50 max-w-xl">
                  An interconnected web of ML experiments and software systems. 
                  Scroll horizontally to explore the neural pathways.
                </p>
              </div>
              
              {/* Navigation Arrows */}
              <div className="hidden md:flex items-center gap-3">
                <motion.button
                  onClick={() => scroll('left')}
                  className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-[#4F46E5]/50 hover:bg-[#4F46E5]/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft size={20} className="text-white/70" />
                </motion.button>
                <motion.button
                  onClick={() => scroll('right')}
                  className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-[#4F46E5]/50 hover:bg-[#4F46E5]/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight size={20} className="text-white/70" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="horizontal-scroll px-6 lg:px-8 pb-4 gap-6"
        >
          {/* Left Spacer */}
          <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)]" />
          
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
          
          {/* Right Spacer */}
          <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)]" />
        </div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex justify-center mt-8 md:hidden"
        >
          <span className="text-white/30 text-xs font-mono flex items-center gap-2">
            <ChevronLeft size={14} />
            Swipe to explore
            <ChevronRight size={14} />
          </span>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
