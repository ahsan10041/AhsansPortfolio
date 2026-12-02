import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Cpu, Code2, Eye, Brain, GripHorizontal, Microscope, ScanFace, Activity, Cloud } from 'lucide-react';
import { projects } from '../../data/portfolio';

const categoryIcons = {
  'Research': Microscope,
  'Biometrics': ScanFace,
  'HCI': Activity,
  'Cloud Computing': Cloud,
  'Computer Vision': Eye,
  'Software Engineering': Code2,
  'NLP': Brain
};

// 3D Project Card with rounded borders
const ProjectCard3D = ({ project, index, onClick }) => {
  const Icon = categoryIcons[project.category] || Cpu;
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="flex-shrink-0 w-[360px] md:w-[400px] cursor-pointer select-none"
      style={{ perspective: '1200px' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        className="relative h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isHovered ? mousePos.x * 8 : 0,
          rotateX: isHovered ? -mousePos.y * 5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Main Card */}
        <div 
          className={`relative p-7 h-full rounded-2xl border backdrop-blur-sm transition-all duration-400 ${
            isHovered 
              ? 'bg-[#1E1E2A] border-[#6366F1]/50 shadow-xl shadow-[#6366F1]/10' 
              : 'bg-[#1A1A24] border-white/10'
          }`}
        >
          {/* Top Accent Line */}
          <div className={`absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r from-[#6366F1] to-[#A7F3D0] transition-opacity duration-400 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
          
          {/* Header with Icon and Category */}
          <div className="flex items-center justify-between mb-5">
            <div className={`w-12 h-12 flex items-center justify-center rounded-xl border transition-all duration-300 ${
              isHovered 
                ? 'bg-[#6366F1]/20 border-[#6366F1]/40' 
                : 'bg-white/5 border-white/10'
            }`}>
              <Icon size={24} className={isHovered ? 'text-[#A7F3D0]' : 'text-[#6366F1]'} />
            </div>
            <span className="px-3 py-1.5 bg-white/5 rounded-full text-white/50 text-xs font-mono">
              {project.category}
            </span>
          </div>

          {/* Title */}
          <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
            isHovered ? 'text-[#A7F3D0]' : 'text-white'
          }`}>
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-white/60 text-sm leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.models.slice(0, 3).map((model, i) => (
              <span 
                key={i} 
                className="px-3 py-1.5 bg-[#6366F1]/10 text-[#A7F3D0] text-xs font-mono rounded-lg border border-[#6366F1]/20"
              >
                {model}
              </span>
            ))}
          </div>

          {/* Metrics */}
          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            {project.metrics.slice(0, 2).map((metric, i) => (
              <span key={i} className="text-[#A5B4FC] text-xs font-mono">
                {metric}
              </span>
            ))}
          </div>

          {/* Explore Indicator */}
          <motion.div
            className="absolute bottom-5 right-5 flex items-center gap-2 text-[#A7F3D0] text-xs font-medium"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
          >
            Explore
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              →
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Project Modal
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const Icon = categoryIcons[project.category] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0F14]/95 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1A1A24] border border-[#6366F1]/30 rounded-2xl shadow-2xl shadow-[#6366F1]/20"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-[#A7F3D0] hover:bg-white/5 rounded-lg transition-all z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-8 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 flex items-center justify-center bg-[#6366F1]/20 border border-[#6366F1]/40 rounded-xl">
              <Icon size={28} className="text-[#A7F3D0]" />
            </div>
            <div>
              <span className="text-[#6366F1] text-xs font-mono uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="text-white text-2xl font-bold mt-1">{project.title}</h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-7">
          {/* Problem Statement */}
          <div>
            <h4 className="text-[#6366F1] text-xs font-mono uppercase tracking-wider mb-3">Problem Statement</h4>
            <p className="text-white/80 leading-relaxed">{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <h4 className="text-[#6366F1] text-xs font-mono uppercase tracking-wider mb-3">Solution</h4>
            <p className="text-white/80 leading-relaxed">{project.solution}</p>
          </div>

          {/* Models & Tech */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#6366F1] text-xs font-mono uppercase tracking-wider mb-3">Methods</h4>
              <div className="flex flex-wrap gap-2">
                {project.models.map((model, i) => (
                  <span key={i} className="px-3 py-1.5 bg-[#6366F1]/15 text-[#A7F3D0] text-sm font-mono rounded-lg border border-[#6366F1]/30">
                    {model}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[#6366F1] text-xs font-mono uppercase tracking-wider mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white/5 text-white/70 text-sm rounded-lg border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div>
            <h4 className="text-[#6366F1] text-xs font-mono uppercase tracking-wider mb-3">Highlights</h4>
            <div className="flex flex-wrap gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="px-4 py-2.5 bg-[#A7F3D0]/10 border border-[#A7F3D0]/20 rounded-lg">
                  <span className="text-[#A7F3D0] font-mono font-medium">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {project.github && (
          <div className="p-8 pt-0">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6366F1] text-white font-medium rounded-xl hover:bg-[#6366F1]/80 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Github size={18} />
              GitHub Profile
              <ExternalLink size={16} />
            </motion.a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const Projects3D = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const scrollRef = useRef(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragDistance, setDragDistance] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    setDragDistance(0);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
    setDragDistance(Math.abs(walk));
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleCardClick = (project) => {
    if (dragDistance < 10) {
      setSelectedProject(project);
    }
  };

  return (
    <section id="projects" className="relative py-28 bg-[#0F0F14] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#6366F1]/5 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#A7F3D0]/5 rounded-full blur-[100px]" />

      <div className="relative" ref={ref}>
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#6366F1] font-mono text-sm tracking-wider mb-4">04. PROJECT SHOWCASE</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  The <span className="gradient-text-aurora">Brain</span>
                </h2>
                <p className="text-white/50 max-w-xl">
                  Research, machine learning systems, and software projects.
                  Drag the cards and click one for details.
                </p>
              </div>
              
              {/* Drag Hint */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 text-white/40 text-sm"
              >
                <GripHorizontal size={18} />
                <span>Drag to explore</span>
                <motion.span
                  animate={{ x: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Draggable Carousel */}
        <div
          ref={scrollRef}
          className={`flex gap-6 px-6 lg:px-8 pb-6 overflow-x-auto ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
        >
          {/* Left Spacer */}
          <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] min-w-[20px]" />
          
          {projects.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              onClick={() => handleCardClick(project)}
            />
          ))}
          
          {/* Right Spacer */}
          <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] min-w-[20px]" />
        </div>

        {/* Progress Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-6"
        >
          <div className="flex items-center gap-2">
            {projects.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-white/20"
              />
            ))}
          </div>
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

      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Projects3D;
