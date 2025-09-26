"use client";

import { useEffect } from 'react';

/**
 * Performance optimizer component for smooth page loading
 */
export function PerformanceOptimizer() {
  useEffect(() => {
    // Optimize initial render performance
    const optimizeRender = () => {
      // Add loaded class to body for CSS transitions
      document.body.classList.add('page-loaded');
      
      // Preload critical resources
      const criticalImages = [
        '/next.svg',
        '/vercel.svg',
        '/file.svg',
        '/globe.svg',
        '/window.svg'
      ];
      
      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
      
      // Optimize scroll behavior
      if ('scrollBehavior' in document.documentElement.style) {
        document.documentElement.style.scrollBehavior = 'smooth';
      }
      
      // Modern browsers support IntersectionObserver natively
      // Next.js 15 already includes necessary polyfills
    };

    // Run optimization after a brief delay to ensure DOM is ready
    const timer = setTimeout(optimizeRender, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return null; // This component doesn't render anything
}