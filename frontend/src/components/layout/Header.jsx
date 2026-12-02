import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Download, ChevronDown } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';
import { profileData } from '../../data/portfolio';

const navItems = [
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const resumeMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isResumeMenuOpen) return undefined;
    const handlePointerDown = (e) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(e.target)) {
        setIsResumeMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsResumeMenuOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isResumeMenuOpen]);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#08080C]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Animated Logo */}
            <motion.a
              href="#"
              className="w-16 h-10"
              whileHover={{ scale: 1.05 }}
            >
              <AnimatedLogo />
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white/60 hover:text-[#D1FAE5] text-sm font-medium tracking-wide transition-colors duration-300"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 1.5 }}
                  whileHover={{ y: -2 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            {/* Social Links & CTA */}
            <div className="hidden md:flex items-center gap-4">
              <motion.a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#D1FAE5] transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#D1FAE5] transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.1 }}
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.div
                ref={resumeMenuRef}
                className="relative ml-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2 }}
              >
                <motion.button
                  type="button"
                  onClick={() => setIsResumeMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={isResumeMenuOpen}
                  className="px-5 py-2 bg-[#4F46E5] text-white font-medium text-sm hover:bg-[#4F46E5]/20 hover:text-[#D1FAE5] border border-[#4F46E5] transition-all duration-300 flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download size={16} />
                  Resume
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isResumeMenuOpen ? 'rotate-180' : ''}`} />
                </motion.button>
                <AnimatePresence>
                  {isResumeMenuOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-72 bg-[#1A1A24] border border-white/10 shadow-xl shadow-black/40 overflow-hidden"
                    >
                      {profileData.resumes.map((resume) => (
                        <a
                          key={resume.path}
                          role="menuitem"
                          href={resume.path}
                          download={resume.fileName}
                          onClick={() => setIsResumeMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:text-[#D1FAE5] hover:bg-white/5 transition-colors"
                        >
                          <Download size={14} className="text-[#A7F3D0]" />
                          {resume.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white/80 hover:text-[#D1FAE5] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#08080C]/98 backdrop-blur-lg md:hidden pt-24"
          >
            <nav className="flex flex-col items-center gap-6 p-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white/80 hover:text-[#D1FAE5] text-xl font-medium tracking-wide transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.div
                className="mt-4 flex flex-col items-stretch gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {profileData.resumes.map((resume) => (
                  <a
                    key={resume.path}
                    href={resume.path}
                    download={resume.fileName}
                    className="px-6 py-3 bg-[#4F46E5] text-white font-medium flex items-center justify-center gap-2"
                  >
                    <Download size={18} />
                    {resume.label}
                  </a>
                ))}
              </motion.div>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/10">
                <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#D1FAE5]">
                  <Github size={24} />
                </a>
                <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#D1FAE5]">
                  <Linkedin size={24} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
