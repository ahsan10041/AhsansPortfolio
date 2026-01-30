import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Cpu, Code2, Eye, Brain, Layers, ChevronRight } from 'lucide-react';
import { projects } from '../../data/mock';

const categoryIcons = {
  'Computer Vision': Eye,
  'Software Engineering': Code2,
  'NLP': Brain
};

const ProjectNode = ({ project, index, onClick, isActive }) => {
  const Icon = categoryIcons[project.category] || Cpu;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      onClick={onClick}
      className={`group relative cursor-pointer ${
        isActive ? 'z-20' : 'z-10'
      }`}
    >
      {/* Connection Lines - Visual Neural Network Effect */}
      <div className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00FFD1]/30 to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#00FFD1]/30 to-transparent" />
      </div>

      {/* Card */}
      <motion.div
        className={`relative p-6 bg-black border transition-all duration-500 ${
          isActive 
            ? 'border-[#00FFD1] bg-[#00FFD1]/5 glow-border' 
            : 'border-white/10 hover:border-[#00FFD1]/50 hover:bg-white/[0.02]'
        }`}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Status Badge */}
        {project.status && (
          <span className="absolute top-4 right-4 px-2 py-1 bg-[#00FF88]/10 text-[#00FF88] text-xs font-mono">
            {project.status}
          </span>
        )}

        {/* Icon */}
        <div className={`w-12 h-12 flex items-center justify-center mb-4 border transition-colors ${
          isActive 
            ? 'bg-[#00FFD1]/20 border-[#00FFD1]/50' 
            : 'bg-white/5 border-white/10 group-hover:border-[#00FFD1]/30'
        }`}>
          <Icon size={24} className={`${
            isActive ? 'text-[#00FFD1]' : 'text-white/60 group-hover:text-[#00FFD1]'
          } transition-colors`} />
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#00FFD1] transition-colors">
          {project.shortTitle}
        </h3>

        {/* Category */}
        <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-3">
          {project.category}
        </p>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.models.slice(0, 2).map((model, i) => (
            <span 
              key={i} 
              className="px-2 py-1 bg-[#00FFD1]/10 text-[#00FFD1] text-xs font-mono"
            >
              {model}
            </span>
          ))}
        </div>

        {/* Expand Indicator */}
        <div className="flex items-center text-white/40 text-xs group-hover:text-[#00FFD1] transition-colors">
          <span>View Details</span>
          <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FFD1]/30 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FFD1]/30 opacity-0 group-hover:opacity-100 transition-opacity" />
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0a0a0f] border border-[#00FFD1]/30 glow-border"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-[#00FFD1] hover:bg-white/5 transition-all z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-8 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 flex items-center justify-center bg-[#00FFD1]/10 border border-[#00FFD1]/30">
              <Icon size={28} className="text-[#00FFD1]" />
            </div>
            <div>
              <span className="text-[#00FFD1] text-xs font-mono uppercase tracking-wider">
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
            <h4 className="text-white/50 text-xs font-mono uppercase tracking-wider mb-3">Problem</h4>
            <p className="text-white/70 leading-relaxed">{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <h4 className="text-white/50 text-xs font-mono uppercase tracking-wider mb-3">Solution</h4>
            <p className="text-white/70 leading-relaxed">{project.solution}</p>
          </div>

          {/* Models & Tech */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-white/50 text-xs font-mono uppercase tracking-wider mb-3">ML Models</h4>
              <div className="flex flex-wrap gap-2">
                {project.models.map((model, i) => (
                  <span key={i} className="px-3 py-1.5 bg-[#00FFD1]/10 text-[#00FFD1] text-sm font-mono">
                    {model}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white/50 text-xs font-mono uppercase tracking-wider mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white/5 text-white/70 text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div>
            <h4 className="text-white/50 text-xs font-mono uppercase tracking-wider mb-3">Key Metrics</h4>
            <div className="flex flex-wrap gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="px-4 py-2 bg-[#00FF88]/10 border border-[#00FF88]/20">
                  <span className="text-[#00FF88] font-mono font-medium">{metric}</span>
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
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00FFD1] text-black font-medium hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] border border-[#00FFD1] transition-all duration-300"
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
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-32 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00FFD1]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#00FFD1] font-mono text-sm tracking-wider mb-4">02. THE NEURAL NETWORK</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Project <span className="text-[#00FFD1]">Brain</span>
          </h2>
          <p className="text-white/50 max-w-2xl">
            An interconnected web of ML experiments, software systems, and innovative solutions. 
            Click any node to explore the full neural pathway.
          </p>
        </motion.div>

        {/* Project Grid - Neural Network Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectNode
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
              isActive={selectedProject?.id === project.id}
            />
          ))}
        </div>

        {/* Network Connection Lines - Decorative */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.5 } : {}}
          className="absolute inset-0 pointer-events-none"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="rgba(0,255,209,0.2)" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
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
