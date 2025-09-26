"use client";

import { useMounted } from "@/hooks/useMounted";
import { ReactNode } from "react";

interface PageLoaderProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Page loader component that prevents hydration flash
 * Shows fallback content during SSR/initial render, then shows actual content after hydration
 */
export function PageLoader({ children, fallback }: PageLoaderProps) {
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div className="bg-background text-foreground flex min-h-[100dvh] flex-col items-center justify-center">
        {fallback || (
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
            <p className="text-muted-foreground text-sm">Loading DisPost...</p>
          </div>
        )}
      </div>
    );
  }

  return <>{children}</>;
}

/**
 * Minimal page loader that just prevents animation flash
 */
export function MinimalPageLoader({ children }: { children: ReactNode }) {
  const mounted = useMounted();

  if (!mounted) {
    // Return static version without animations
    return <div className="opacity-0 animate-pulse">{children}</div>;
  }

  return <>{children}</>;
}