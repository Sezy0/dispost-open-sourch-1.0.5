import { useEffect, useState } from 'react';
import { useMounted } from './useMounted';

/**
 * Hook to safely handle animations while respecting user preferences
 * and preventing hydration mismatches
 */
export function useSafeAnimation() {
  const mounted = useMounted();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mounted]);

  /**
   * Get animation variants that respect user preferences
   */
  const getAnimationVariants = (defaultVariants: any, reducedVariants?: any) => {
    if (!mounted) {
      return {
        initial: {},
        animate: {},
        transition: { duration: 0 }
      };
    }

    if (prefersReducedMotion) {
      return reducedVariants || {
        initial: {},
        animate: {},
        transition: { duration: 0 }
      };
    }

    return defaultVariants;
  };

  /**
   * Check if animations should be enabled
   */
  const shouldAnimate = mounted && !prefersReducedMotion;

  return {
    mounted,
    shouldAnimate,
    prefersReducedMotion,
    getAnimationVariants,
  };
}