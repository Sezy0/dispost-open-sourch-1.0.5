"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";
import { ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  initial?: any;
  animate?: any;
  transition?: any;
  whileInView?: any;
  viewport?: any;
  whileHover?: any;
  delay?: number;
}

/**
 * Motion wrapper that prevents hydration mismatches by only animating after mount
 */
export function MotionWrapper({
  children,
  className,
  initial,
  animate,
  transition,
  whileInView,
  viewport,
  whileHover,
  delay = 0,
}: MotionWrapperProps) {
  const mounted = useMounted();

  // Before hydration, render static content
  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  // After hydration, render with animations
  return (
    <motion.div
      className={className}
      initial={initial}
      animate={animate}
      transition={{ ...transition, delay }}
      whileInView={whileInView}
      viewport={viewport}
      whileHover={whileHover}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger animation wrapper for lists
 */
interface StaggerWrapperProps {
  children: ReactNode[];
  className?: string;
  staggerDelay?: number;
}

export function StaggerWrapper({
  children,
  className,
  staggerDelay = 0.1,
}: StaggerWrapperProps) {
  const mounted = useMounted();

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={className}>
      <AnimatePresence>
        {children.map((child, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * staggerDelay }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {child}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}