import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.a
              href="#"
              className="inline-block font-mono text-2xl font-bold tracking-tight mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-[#00FFD1]">&lt;</span>
              <span className="text-white">Ahsan Ali</span>
              <span className="text-[#00FFD1]">/&gt;</span>
            </motion.a>
            <p className="text-white/50 text-sm leading-relaxed max-w-md mb-6">
              Software Engineer & ML Specialist crafting intelligent systems at the intersection of 
              deep learning and scalable backend architectures.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 hover:bg-[#00FFD1]/10 transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                <Github size={18} className="text-white/70" />
              </motion.a>
              <motion.a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 hover:bg-[#00FFD1]/10 transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                <Linkedin size={18} className="text-white/70" />
              </motion.a>
              <motion.a
                href={`mailto:${profileData.email}`}
                className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 hover:bg-[#00FFD1]/10 transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                <Mail size={18} className="text-white/70" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/50 hover:text-[#00FFD1] text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-white/50 hover:text-[#00FFD1] text-sm transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={14} />
                  {profileData.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profileData.phone}`}
                  className="text-white/50 hover:text-[#00FFD1] text-sm transition-colors duration-300 flex items-center gap-2"
                >
                  <Phone size={14} />
                  {profileData.phone}
                </a>
              </li>
              <li>
                <span className="text-white/50 text-sm flex items-center gap-2">
                  <MapPin size={14} />
                  {profileData.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {currentYear} Ahsan Ali. All rights reserved.
          </p>
          <p className="text-white/30 text-xs font-mono">
            Built with <span className="text-[#00FFD1]">React</span> + <span className="text-[#00FF88]">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
