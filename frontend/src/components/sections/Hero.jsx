import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { ArrowDown, Download, ChevronRight } from 'lucide-react';
import { profileData } from '../../data/mock';

const Hero = () => {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full pt-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="z-10"
          >
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 mb-8"
            >
              <span className="w-2 h-2 bg-[#00FFD1] rounded-full animate-pulse" />
              <span className="text-white/70 text-sm font-mono">Available for opportunities</span>
            </motion.div>

            {/* Main Heading with Glitch Effect */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <motion.span
                className="block text-white glitch cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {profileData.name}
              </motion.span>
              <motion.span
                className="block text-[#00FFD1] text-3xl md:text-4xl lg:text-5xl font-light mt-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {profileData.title}
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mb-10 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              {profileData.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <motion.button
                onClick={scrollToProjects}
                className="group flex items-center gap-3 px-8 py-4 bg-[#00FFD1] text-black font-medium hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] border border-[#00FFD1] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.a
                href="#contact"
                className="group flex items-center gap-3 px-8 py-4 bg-white/5 text-white font-medium hover:bg-white hover:text-black border border-white/20 hover:border-white transition-all duration-300"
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
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              {[
                { value: '6+', label: 'ML Projects' },
                { value: '2+', label: 'Years Coding' },
                { value: '80%', label: 'Best Accuracy' }
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-bold text-[#00FFD1] font-mono">{stat.value}</p>
                  <p className="text-white/50 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - 3D Spline Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="relative hidden lg:block"
          >
            <div className="w-[700px] h-[700px] relative overflow-visible">
              {/* Glow Effect Behind Spline */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00FFD1]/10 via-transparent to-[#00D4FF]/10 blur-3xl" />
              
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-[#00FFD1] border-t-transparent rounded-full animate-spin" />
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.button
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-2 text-white/40 hover:text-[#00FFD1] transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
