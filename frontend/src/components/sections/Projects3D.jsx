import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { ExternalLink, Github, X, Cpu, Code2, Eye, Brain, GripHorizontal } from 'lucide-react';
import { projects } from '../../data/mock';

const categoryIcons = {
  'Computer Vision': Eye,
  'Software Engineering': Code2,
  'NLP': Brain
};

// 3D Perspective Card
const ProjectCard3D = ({ project, index, onClick, dragX }) => {
  const Icon = categoryIcons[project.category] || Cpu;
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  
  // Mouse position for tilt effect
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
      className="flex-shrink-0 w-[380px] md:w-[420px] cursor-pointer select-none"
      style={{ perspective: '1500px' }}
      initial={{ opacity: 0, y: 50 }}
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
          rotateY: isHovered ? mousePos.x * 15 : 0,
          rotateX: isHovered ? -mousePos.y * 10 : 0,
          z: isHovered ? 50 : 0
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {/* Main Card */}
        <div 
          className={`relative p-8 h-full transition-all duration-500 border backdrop-blur-sm ${
            isHovered 
              ? 'bg-[#4F46E5]/15 border-[#4F46E5]/50' 
              : 'bg-[#0D0D12] border-white/5'
          }`}
        >
          {/* Top Glowing Edge */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#4F46E5] to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Floating Icon - 3D layered */}
          <motion.div
            className={`relative w-16 h-16 flex items-center justify-center mb-6 border transition-all duration-300 ${
              isHovered 
                ? 'bg-[#4F46E5]/30 border-[#4F46E5]/50' 
                : 'bg-white/5 border-white/10'
            }`}
            style={{ transform: 'translateZ(40px)' }}
            animate={{ rotateY: isHovered ? 15 : 0 }}
          >
            <Icon size={32} className={isHovered ? 'text-[#D1FAE5]' : 'text-[#4F46E5]'} />
            
            {/* Icon Glow */}
            {isHovered && (
              <div className="absolute inset-0 bg-[#4F46E5]/30 blur-xl -z-10" />
            )}
          </motion.div>

          {/* Category Tag */}
          <motion.span 
            className="inline-block px-3 py-1 bg-white/5 text-white/40 text-xs font-mono uppercase tracking-wider mb-4 border border-white/10"
            style={{ transform: 'translateZ(30px)' }}
          >
            {project.category}
          </motion.span>

          {/* Title */}
          <motion.h3 
            className={`text-2xl font-bold mb-3 transition-colors ${
              isHovered ? 'text-[#D1FAE5]' : 'text-white'
            }`}
            style={{ transform: 'translateZ(35px)' }}
          >
            {project.title}
          </motion.h3>

          {/* Description */}
          <motion.p 
            className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3"
            style={{ transform: 'translateZ(25px)' }}
          >
            {project.description}
          </motion.p>

          {/* Tech Tags */}
          <motion.div 
            className="flex flex-wrap gap-2 mb-6"
            style={{ transform: 'translateZ(20px)' }}
          >
            {project.models.slice(0, 3).map((model, i) => (
              <span 
                key={i} 
                className="px-3 py-1 bg-[#4F46E5]/10 text-[#D1FAE5] text-xs font-mono border border-[#4F46E5]/20"
              >
                {model}
              </span>
            ))}
          </motion.div>

          {/* Metrics Preview */}
          <motion.div 
            className="flex items-center gap-4 pt-4 border-t border-white/5"
            style={{ transform: 'translateZ(15px)' }}
          >
            {project.metrics.slice(0, 2).map((metric, i) => (
              <span key={i} className="text-[#818CF8] text-xs font-mono">
                {metric}
              </span>
            ))}
          </motion.div>

          {/* View Details Indicator */}
          <motion.div
            className="absolute bottom-4 right-4 flex items-center gap-2 text-[#D1FAE5] text-xs font-mono"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
          >
            Explore
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.div>
          </motion.div>

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#4F46E5]/30" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D1FAE5]/30" />
        </div>

        {/* 3D Shadow Layer */}
        <div 
          className="absolute inset-0 bg-[#4F46E5]/10 -z-10"
          style={{ 
            transform: 'translateZ(-30px) scale(0.95)',
            filter: 'blur(20px)'
          }}
        />
      </motion.div>
    </motion.div>
  );
};

// Project Modal with glassmorphism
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
        initial={{ scale: 0.9, opacity: 0, rotateX: -10 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.9, opacity: 0, rotateX: 10 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ perspective: '1500px' }}
      >
        <div className="glass glow-indigo border border-[#4F46E5]/30">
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
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects3D = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragDistance, setDragDistance] = useState(0);

  // Drag to scroll handlers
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
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
    setDragDistance(Math.abs(walk));
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleCardClick = (project) => {
    // Only open modal if not dragging significantly
    if (dragDistance < 10) {
      setSelectedProject(project);
    }
  };

  return (
    <section id="projects" className="relative py-32 bg-[#08080C] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#D1FAE5]/5 rounded-full blur-[100px]" />

      <div className="relative" ref={ref}>
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#4F46E5] font-mono text-sm tracking-wider mb-4">04. PROJECT DIMENSION</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  The <span className="gradient-text-aurora">Brain</span>
                </h2>
                <p className="text-white/50 max-w-xl">
                  A dimensional showcase of ML experiments and software systems. 
                  Drag to explore the neural pathways.
                </p>
              </div>
              
              {/* Drag Hint */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 text-white/30 text-sm font-mono"
              >
                <GripHorizontal size={18} />
                <span>Drag to explore</span>
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Draggable 3D Carousel */}
        <div
          ref={scrollRef}
          className={`flex gap-8 px-6 lg:px-8 pb-8 overflow-x-auto scrollbar-hide ${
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

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex justify-center mt-8"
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

      {/* CSS to hide scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Projects3D;
