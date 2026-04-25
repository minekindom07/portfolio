"use client";

import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 border-t border-border/50">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span>Designed & Built by</span>
              <span className="text-foreground font-medium">Amirdesh LB</span>
            </div>

           
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
