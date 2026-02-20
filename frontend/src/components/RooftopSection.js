import React from 'react';
import { motion } from 'framer-motion';

export default function RooftopSection() {
  const handleReservation = () => {
    const element = document.getElementById('menu-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooftop-section" className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-[#0F0F10] to-[#1A120B]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1563138216-8ff2e182ccbd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxyb29mdG9wJTIwYmFyJTIwbmlnaHQlMjBjaXR5JTIwc2t5bGluZSUyMHNpbGhvdWV0dGUlMjBsaWdodHN8ZW58MHx8fHwxNzcxNTczMTk3fDA&ixlib=rb-4.1.0&q=85"
          alt="Rooftop"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/50 to-transparent" />
        
        {/* Animated stars effect */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
              style={{
                top: `${Math.random() * 60}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-[#E0E0E0] mb-6">
            Rooftop Experience
          </h2>
          <p className="text-lg md:text-xl text-[#A89F91] mb-8 leading-relaxed">
            Elevate your evening under the Bangalore stars. Our rooftop offers a perfect blend of ambiance, music, and skyline views.
          </p>
          
          <div className="grid grid-cols-3 gap-8 mb-12">
            <div data-testid="rooftop-feature-skyline">
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">✨</div>
              <p className="text-sm uppercase tracking-widest text-[#A89F91] font-mono">Skyline Views</p>
            </div>
            <div data-testid="rooftop-feature-music">
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">🎵</div>
              <p className="text-sm uppercase tracking-widest text-[#A89F91] font-mono">Live Music</p>
            </div>
            <div data-testid="rooftop-feature-lounge">
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">🥂</div>
              <p className="text-sm uppercase tracking-widest text-[#A89F91] font-mono">Craft Cocktails</p>
            </div>
          </div>

          <button
            data-testid="rooftop-reserve-btn"
            onClick={handleReservation}
            className="bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 glow-gold-hover"
          >
            Reserve Rooftop Table
          </button>
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(26,18,11,0.5)_100%)]" />
    </section>
  );
}
