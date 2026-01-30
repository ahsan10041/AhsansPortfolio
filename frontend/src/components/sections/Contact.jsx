import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Check, Loader2 } from 'lucide-react';
import { profileData } from '../../data/mock';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate form submission (MOCK)
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: profileData.email, href: `mailto:${profileData.email}` },
    { icon: Phone, label: 'Phone', value: profileData.phone, href: `tel:${profileData.phone}` },
    { icon: MapPin, label: 'Location', value: profileData.location, href: null }
  ];

  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00FFD1]/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#00FFD1] font-mono text-sm tracking-wider mb-4">05. CONNECT</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build <span className="text-[#00FFD1]">Together</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Have a project in mind or want to discuss opportunities? 
            I'm always open to connecting with fellow developers and innovators.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="group flex items-start gap-4 p-5 bg-white/[0.02] border border-white/5 hover:border-[#00FFD1]/30 hover:bg-[#00FFD1]/[0.02] transition-all duration-300"
                  >
                    <div className="w-12 h-12 flex items-center justify-center bg-[#00FFD1]/10 border border-[#00FFD1]/20 group-hover:bg-[#00FFD1]/20 transition-colors">
                      <item.icon size={20} className="text-[#00FFD1]" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-white group-hover:text-[#00FFD1] transition-colors">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4 p-5 bg-white/[0.02] border border-white/5">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#00FFD1]/10 border border-[#00FFD1]/20">
                      <item.icon size={20} className="text-[#00FFD1]" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-white">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="pt-6 border-t border-white/5"
            >
              <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-4">Social</p>
              <div className="flex gap-3">
                <motion.a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 hover:bg-[#00FFD1]/10 transition-all duration-300"
                  whileHover={{ y: -2 }}
                >
                  <Github size={20} className="text-white/70" />
                </motion.a>
                <motion.a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 hover:bg-[#00FFD1]/10 transition-all duration-300"
                  whileHover={{ y: -2 }}
                >
                  <Linkedin size={20} className="text-white/70" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-xs font-mono uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-[#00FFD1]/50 focus:bg-[#00FFD1]/[0.02] focus:outline-none transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-xs font-mono uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-[#00FFD1]/50 focus:bg-[#00FFD1]/[0.02] focus:outline-none transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-xs font-mono uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-[#00FFD1]/50 focus:bg-[#00FFD1]/[0.02] focus:outline-none transition-all duration-300"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-white/40 text-xs font-mono uppercase tracking-wider mb-2">Message</label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-[#00FFD1]/50 focus:bg-[#00FFD1]/[0.02] focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or idea..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#00FFD1] text-black font-medium hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] border border-[#00FFD1] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {status === 'idle' && (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    Sending...
                    <Loader2 size={18} className="animate-spin" />
                  </>
                )}
                {status === 'success' && (
                  <>
                    Message Sent!
                    <Check size={18} />
                  </>
                )}
              </motion.button>

              {/* Note about mock */}
              <p className="text-center text-white/30 text-xs font-mono">
                * Form submission is currently mocked for demo purposes
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
