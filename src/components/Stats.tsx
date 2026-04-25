"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";

const stats = [
  { label: "Ongoing Projects", value: "0" },
  { label: "Tasks Completed", value: "0" },
  { label: "Happy Clients", value: "0" },
  { label: "Years Experience", value: "0" },
];

export function Stats() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <section className="py-12 md:py-20 h-[200px]" />; // Placeholder to avoid jump
  }

  return (
    <section className="py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-4 sm:p-6 text-center group hover:border-accent/30 transition-colors"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2 group-hover:text-accent transition-colors">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs font-mono text-muted uppercase tracking-wider">
                {stat.label}
              </div>
              {/* Subtle underline decoration */}
              <div className="w-6 h-0.5 bg-accent/20 rounded-full mt-4 mx-auto group-hover:w-12 group-hover:bg-accent transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
