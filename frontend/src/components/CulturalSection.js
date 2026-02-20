import React from 'react';
import { motion } from 'framer-motion';

export default function CulturalSection() {
  return (
    <section className="relative min-h-screen bg-[#1A120B] py-24 md:py-32 overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1706790608211-4c03fd4f4d33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxvbGQlMjBwYXBlciUyMHRleHR1cmUlMjB2aW50YWdlJTIwZ3J1bmdlfGVufDB8fHx8MTc3MTU3MzE5M3ww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-[#E0E0E0] mb-6">
            Stories Start Here
          </h2>
          <p className="text-lg md:text-xl text-[#A89F91] max-w-2xl mx-auto leading-relaxed italic">
            "Illi time slow aagutte"
          </p>
        </motion.div>

        {/* Cultural Props Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Old TV Sets',
              desc: 'Vintage static. Warm filament glow.',
              emoji: '📺',
              kanglish: 'Hoda TV'
            },
            {
              title: 'Filter Coffee',
              desc: 'Steel tumbler. Perfect decoction.',
              emoji: '☕',
              kanglish: 'Kaapi ready ide'
            },
            {
              title: 'Auto Meter',
              desc: 'Bangalore memories. Every ride a story.',
              emoji: '🛺',
              kanglish: 'Auto-na!'
            },
            {
              title: 'Kannada Papers',
              desc: 'Morning ritual. News with chai.',
              emoji: '📰',
              kanglish: 'Hosa sambachara'
            },
            {
              title: 'Vintage Radio',
              desc: 'Faded tunes. Static memories.',
              emoji: '📻',
              kanglish: 'Hagide haaDu'
            },
            {
              title: 'Beer Posters',
              desc: 'Retro ads. Cool evenings.',
              emoji: '🍺',
              kanglish: 'Drink time!'
            },
          ].map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#0F0F10]/50 border border-white/5 backdrop-blur-md rounded-sm p-8 hover:border-[#D4AF37]/30 transition-all group"
              data-testid={`cultural-prop-${index}`}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {prop.emoji}
              </div>
              <h3 className="text-2xl font-semibold text-[#E0E0E0] mb-2">{prop.title}</h3>
              <p className="text-[#A89F91] text-sm mb-3">{prop.desc}</p>
              <p className="text-[#D4AF37] text-xs italic font-mono">"{prop.kanglish}"</p>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <blockquote className="text-2xl md:text-4xl font-serif text-[#D4AF37] italic mb-4">
            "Before everything became fast,<br />evenings had a rhythm."
          </blockquote>
          <p className="text-[#A89F91] text-sm">— Idu namma Bengaluru</p>
        </motion.div>

        {/* Environmental Text */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#2A1F1D]/30 border-l-4 border-[#D4AF37] p-6 rounded-sm">
            <p className="text-[#E0E0E0] text-lg font-mono">
              "Slow evenings, strong drinks"
            </p>
          </div>
          <div className="bg-[#2A1F1D]/30 border-l-4 border-[#8B2635] p-6 rounded-sm">
            <p className="text-[#E0E0E0] text-lg font-mono">
              "Nimma Jāga ide"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
