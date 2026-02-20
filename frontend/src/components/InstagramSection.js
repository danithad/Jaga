import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { Instagram } from 'lucide-react';

export default function InstagramSection() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchInstagramFeed();
  }, []);

  const fetchInstagramFeed = async () => {
    try {
      const response = await api.get('/instagram/feed');
      setPosts(response.data.posts || []);
    } catch (error) {
      console.error('Error fetching Instagram feed:', error);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#1A120B] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Instagram className="w-12 h-12 text-[#D4AF37]" />
            <h2 className="text-5xl md:text-7xl font-bold text-[#E0E0E0]">
              @jaga.blr
            </h2>
          </div>
          <p className="text-lg md:text-xl text-[#A89F91] max-w-2xl mx-auto leading-relaxed">
            Follow our journey. Share your moments.
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
              data-testid={`instagram-post-${index}`}
            >
              {/* TV Frame Effect */}
              <div className="absolute inset-0 border-8 border-[#2A1F1D] z-10 pointer-events-none" />
              
              {/* Image */}
              <img
                src={post.image_url}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 z-20">
                <p className="text-white text-sm mb-2 text-center line-clamp-2">{post.caption}</p>
                <p className="text-[#D4AF37] text-xs">❤️ {post.likes} likes</p>
              </div>

              {/* Static/Noise Effect */}
              <div className="absolute inset-0 bg-white/5 mix-blend-overlay pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://www.instagram.com/jaga.blr"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="instagram-follow-btn"
            className="inline-block border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300"
          >
            Follow Us on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
