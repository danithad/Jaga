import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function AnimatedStars() {
  const starsRef = useRef();
  
  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return <Stars ref={starsRef} radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />;
}

function Skyline() {
  const groupRef = useRef();
  
  const buildings = [
    { x: -8, y: 2, height: 4, width: 1.5 },
    { x: -5, y: 1.5, height: 3, width: 1.2 },
    { x: -2, y: 3, height: 6, width: 1.8 },
    { x: 1, y: 1, height: 2, width: 1 },
    { x: 4, y: 2.5, height: 5, width: 1.5 },
    { x: 7, y: 1.5, height: 3, width: 1.3 },
  ];

  return (
    <group ref={groupRef} position={[0, -5, -15]}>
      {buildings.map((building, index) => (
        <mesh key={index} position={[building.x, building.y, 0]}>
          <boxGeometry args={[building.width, building.height, 1]} />
          <meshBasicMaterial color="#1A120B" />
        </mesh>
      ))}
    </group>
  );
}

export default function RooftopSection() {
  const handleReservation = () => {
    const element = document.getElementById('menu-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooftop-section" className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-[#0F0F10] to-[#1A120B]">
      {/* 3D Canvas - Skyline */}
      <div className="absolute inset-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />
          <ambientLight intensity={0.2} />
          <AnimatedStars />
          <Skyline />
          
          {/* String lights effect */}
          <pointLight position={[-4, 2, 5]} intensity={0.5} color="#D4AF37" />
          <pointLight position={[0, 3, 5]} intensity={0.5} color="#D4AF37" />
          <pointLight position={[4, 2, 5]} intensity={0.5} color="#D4AF37" />
        </Canvas>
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
