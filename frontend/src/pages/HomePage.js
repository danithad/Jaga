import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import RooftopSection from '@/components/RooftopSection';
import PartyHallSection from '@/components/PartyHallSection';
import CulturalSection from '@/components/CulturalSection';
import InstagramSection from '@/components/InstagramSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    let lenis;
    
    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        prevent: (node) => {
          // Prevent Lenis from intercepting clicks on buttons, inputs, and interactive elements
          return node.tagName === 'BUTTON' || 
                 node.tagName === 'INPUT' || 
                 node.tagName === 'SELECT' || 
                 node.tagName === 'TEXTAREA' ||
                 node.hasAttribute('data-lenis-prevent') ||
                 node.closest('button') !== null ||
                 node.closest('[role="button"]') !== null ||
                 node.closest('input') !== null ||
                 node.closest('select') !== null;
        },
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <HeroSection />
      <MenuSection />
      <RooftopSection />
      <PartyHallSection />
      <CulturalSection />
      <InstagramSection />
      <Footer />
    </div>
  );
}
