import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text3D, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function TVStatic() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      // Animate static noise
      meshRef.current.material.emissiveIntensity = 0.5 + Math.random() * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -0.1]}>
      <planeGeometry args={[3.2, 2.4]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#888888"
        emissiveIntensity={0.6}
        roughness={0.8}
      />
    </mesh>
  );
}

function VintageTV() {
  const tvRef = useRef();
  
  useFrame((state) => {
    if (tvRef.current) {
      tvRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={tvRef} position={[0, 0, 0]}>
      {/* TV Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4, 3, 0.5]} />
        <meshStandardMaterial color="#2A1F1D" roughness={0.8} metalness={0.2} />
      </mesh>
      
      {/* TV Screen */}
      <TVStatic />
      
      {/* TV Stand */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 1, 8]} />
        <meshStandardMaterial color="#2A1F1D" roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function HeroSection() {
  const [showCTAs, setShowCTAs] = useState(true);

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0F0F10]">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <spotLight
            position={[5, 5, 5]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            castShadow
            color="#D4AF37"
          />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8B2635" />
          
          <VintageTV />
          
          {/* Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
            <planeGeometry args={[20, 20]} />
            <meshStandardMaterial color="#1A120B" roughness={0.9} />
          </mesh>
        </Canvas>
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
            JAGA
          </h1>
          <p className="text-lg md:text-2xl font-mono tracking-widest uppercase text-[#A89F91]">
            Drink. Dine. Stay.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        {showCTAs && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full"
          >
            <button
              data-testid="hero-reserve-table-btn"
              onClick={() => handleScroll('menu-section')}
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
              Rooftop
            </button>
            <button
              data-testid="hero-stay-btn"
              onClick={() => handleScroll('stay-section')}
              className="bg-[#8B2635] text-[#F5E6D3] hover:bg-[#4A0404] rounded-none uppercase font-mono tracking-widest text-xs px-6 py-4 transition-all duration-300"
            >
              Stay With Us
            </button>
          </motion.div>
        )}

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
