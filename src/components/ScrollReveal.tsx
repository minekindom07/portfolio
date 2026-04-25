"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

const directionOffset = {
  up: { y: 100, x: 0 },
  down: { y: -80, x: 0 }, // Reduced offset so it glides smoothly rather than drops heavily
  left: { x: 100, y: 0 },
  right: { x: -100, y: 0 },
};

export function ScrollReveal({
  children,
  delay = 0,
  direction = "down", // Forced default downward slide
  className = "",
}: ScrollRevealProps) {
  const offset = directionOffset[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{
        duration: 2.5, // Much slower and longer
        delay,
        ease: [0.05, 1, 0.22, 1], // Ultra slow down curve at the end
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
