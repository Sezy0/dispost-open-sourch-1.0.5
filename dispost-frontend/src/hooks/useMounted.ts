import { useEffect, useState } from 'react';

/**
 * Custom hook to detect if the component has been mounted (hydrated).
 * Useful for preventing hydration mismatches with animations and dynamic content.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}