import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/mock';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#"
              className="font-mono text-xl font-bold tracking-tight"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-[#00FFD1]">&lt;</span>
              <span className="text-white">AA</span>
              <span className="text-[#00FFD1]">/&gt;</span>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white/60 hover:text-[#00FFD1] text-sm font-medium tracking-wide transition-colors duration-300"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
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
                className="text-white/60 hover:text-[#00FFD1] transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#00FFD1] transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                href={`mailto:${profileData.email}`}
                className="ml-2 px-5 py-2 bg-[#00FFD1] text-black font-medium text-sm hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] border border-[#00FFD1] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white/80 hover:text-[#00FFD1] transition-colors"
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
            className="fixed inset-0 z-40 bg-black/98 backdrop-blur-lg md:hidden pt-24"
          >
            <nav className="flex flex-col items-center gap-6 p-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white/80 hover:text-[#00FFD1] text-xl font-medium tracking-wide transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/10">
                <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#00FFD1]">
                  <Github size={24} />
                </a>
                <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#00FFD1]">
                  <Linkedin size={24} />
                </a>
                <a href={`mailto:${profileData.email}`} className="text-white/60 hover:text-[#00FFD1]">
                  <Mail size={24} />
                </a>
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
