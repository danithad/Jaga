import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0F0F10]">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Vintage TV Static Effect */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="w-full h-full bg-cover bg-center animate-pulse"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1641192611638-e8b2cb090978?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdHYlMjBzdGF0aWMlMjBub2lzZSUyMHRleHR1cmUlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDB8fHx8MTc3MTU3MzE5MHww&ixlib=rb-4.1.0&q=85')`,
              mixBlendMode: 'overlay',
            }}
          />
        </div>
        
        {/* Radial Gradient Lights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(212,175,55,0.15)_0%,_transparent_70%)] animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(139,38,53,0.1)_0%,_transparent_70%)]" />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-7xl md:text-9xl font-bold text-gradient-gold mb-4">
            Jāga
          </h1>
          <p className="text-lg md:text-2xl font-mono tracking-widest uppercase text-[#A89F91]">
            Drink. Dine. Stay.
          </p>
          <p className="text-base md:text-lg text-[#A89F91] mt-4">
            Namaskara, Banni inside banni
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full"
        >
          <button
            data-testid="hero-reserve-table-btn"
            onClick={() => window.location.href = '/reservations'}
            className="bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-xs px-6 py-4 transition-all duration-300 glow-gold-hover"
          >
            Reserve Table
          </button>
          <button
            data-testid="hero-party-hall-btn"
            onClick={() => handleScroll('party-hall-section')}
            className="border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-none uppercase font-mono tracking-widest text-xs px-6 py-4 transition-all duration-300"
          >
            Party Hall
          </button>
          <button
            data-testid="hero-rooftop-btn"
            onClick={() => handleScroll('rooftop-section')}
            className="border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-none uppercase font-mono tracking-widest text-xs px-6 py-4 transition-all duration-300"
          >
            Mele Hogona?
          </button>
          <button
            data-testid="hero-stay-btn"
            onClick={() => window.location.href = '/stay'}
            className="bg-[#8B2635] text-[#F5E6D3] hover:bg-[#4A0404] rounded-none uppercase font-mono tracking-widest text-xs px-6 py-4 transition-all duration-300"
          >
            Stay With Us
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,15,16,0.8)_100%)]" />
    </section>
  );
}