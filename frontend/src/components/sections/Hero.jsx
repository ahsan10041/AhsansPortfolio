import React, { useRef, useEffect, useMemo, useCallback, Suspense } from 'react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { ArrowDown, Download, ChevronRight, Sparkles } from 'lucide-react';
import { profileData } from '../../data/mock';

// Particle Field Component
const ParticleField = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    };
    
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const particleCount = 80;
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 2 + 1,
      baseRadius: Math.random() * 2 + 1,
      color: Math.random() > 0.7 ? '#D1FAE5' : '#4F46E5',
      alpha: Math.random() * 0.5 + 0.2
    }));

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      particlesRef.current.forEach((particle, i) => {
        // Mouse interaction
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;
        
        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          particle.vx -= (dx / dist) * force * 0.02;
          particle.vy -= (dy / dist) * force * 0.02;
          particle.radius = particle.baseRadius + force * 3;
        } else {
          particle.radius += (particle.baseRadius - particle.radius) * 0.1;
        }
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Boundary check
        if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
        if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
        
        // Damping
        particle.vx *= 0.99;
        particle.vy *= 0.99;
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.alpha;
        ctx.fill();
        
        // Draw connections
        particlesRef.current.slice(i + 1).forEach(other => {
          const dx2 = other.x - particle.x;
          const dy2 = other.y - particle.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          
          if (dist2 < 120) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = particle.color;
            ctx.globalAlpha = (1 - dist2 / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      style={{ pointerEvents: 'none' }}
    />
  );
};

const Hero = () => {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-[#0F0F14] overflow-hidden">
      {/* Particle Field Background */}
      <ParticleField />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30 z-[1]" />
      
      {/* Radial Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-[#4F46E5]/10 via-transparent to-transparent z-[2]" />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-[100px] z-[1]" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#D1FAE5]/5 rounded-full blur-[80px] z-[1]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full pt-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.5 }}
          >
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-full mb-8 backdrop-blur-sm"
            >
              <Sparkles size={14} className="text-[#A7F3D0]" />
              <span className="text-white/70 text-sm font-mono">Available for opportunities</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <motion.span
                className="block text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.6 }}
              >
                {profileData.name}
              </motion.span>
              <motion.span
                className="block gradient-text-aurora text-3xl md:text-4xl lg:text-5xl font-light mt-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.6 }}
              >
                {profileData.title}
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mb-10 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.6 }}
            >
              {profileData.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.6 }}
            >
              <motion.button
                onClick={scrollToProjects}
                className="group flex items-center gap-3 px-8 py-4 bg-[#6366F1] text-white font-medium rounded-xl hover:bg-[#6366F1]/80 shadow-lg shadow-[#6366F1]/25 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.a
                href={profileData.resumePath}
                download="Ahsan_Ali_Resume.pdf"
                className="group flex items-center gap-3 px-8 py-4 bg-white/5 text-white font-medium rounded-xl hover:bg-[#A7F3D0]/10 hover:text-[#A7F3D0] border border-white/20 hover:border-[#A7F3D0]/30 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={18} />
                Download CV
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-12 mt-16 pt-8 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8, duration: 0.6 }}
            >
              {[
                { value: '3+', label: 'ML Projects' },
                { value: '2+', label: 'Years Coding' },
                { value: '80%', label: 'Best Accuracy' }
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-bold text-[#A7F3D0] font-mono text-glow-mint">{stat.value}</p>
                  <p className="text-white/50 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - 3D Spline Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2, ease: 'easeOut' }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="w-[600px] h-[600px] relative">
              {/* Fresnel Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/20 via-transparent to-[#D1FAE5]/10 blur-2xl rounded-full" />
              
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-[#4F46E5] border-t-transparent rounded-full animate-spin" />
                </div>
              }>
                <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
              </Suspense>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
      >
        <motion.button
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-2 text-white/40 hover:text-[#D1FAE5] transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs font-mono uppercase tracking-widest">Explore</span>
          <ArrowDown size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
