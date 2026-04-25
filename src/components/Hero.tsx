"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import ColorBends from "./ColorBends";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for inertia
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map mouse position to rotation (-15deg to 15deg)
  const rotateX = useTransform(smoothY, [-1, 1], [15, -15]);
  const rotateY = useTransform(smoothX, [-1, 1], [-15, 15]);

  // Map mouse position to translation (-30px to 30px)
  const translateX = useTransform(smoothX, [-1, 1], [-30, 30]);
  const translateY = useTransform(smoothY, [-1, 1], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    // We only care about clientX/clientY relative to window center
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth) * 2 - 1;
    const y = (e.clientY / innerHeight) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden grid-bg"
      style={{ perspective: 1000 }} // Key for 3D effect
    >
      {/* Deepest Layer: Color Bends Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ColorBends
          colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
          rotation={90}
          speed={0.2}
          scale={1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          noise={0.15}
          parallax={0.5}
          iterations={1}
          intensity={1.5}
          bandWidth={6}
          transparent={true}
          autoRotate={0}
        />
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-background/20 z-10" />
      </div>

      {/* Ambient Gradient Orbs (Overlayed on video for extra colored depth) */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Container for spatial elements */}
      <div className="relative z-10 w-full flex flex-col items-center justify-start md:justify-center h-full gap-[2%] pointer-events-none mt-8 md:mt-0">
        
        {/* Top Layer (Text): Relative, scaled down slightly */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative text-center z-30 flex-shrink-0"
        >
          <h1 className="text-[clamp(2.5rem,12vw,8rem)] leading-[1.1] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted/50 select-none drop-shadow-sm px-4">
            Amirdesh LB
          </h1>
          <p className="mt-4 md:mt-6 text-lg sm:text-xl lg:text-3xl text-muted font-medium tracking-wide">
            Full-Stack Developer
          </p>
        </motion.div>

        {/* Foreground (Spatial Layer): Interactive Emoji */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            x: translateX,
            y: translateY,
            translateZ: 100, // Brings it closer in 3D space
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 w-[105vmin] h-[105vmin] md:w-[110vh] md:h-[60vh] max-w-none md:max-w-[600px] max-h-none md:max-h-[600px] -mt-4 mb-4 md:mb-24 drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        >
          {/* Subtle glow behind emoji to separate from text */}
          <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full scale-110" />
          
          <Image
            src="/emoji-face.png"
            alt="Emoji Face"
            fill
            sizes="(max-width: 768px) 105vmin, 600px"
            className="object-contain"
            priority
          />
        </motion.div>

      </div>

      {/* Scroll indicator (Bottom) */}
      <div className="absolute bottom-8 w-full flex justify-center pointer-events-none z-30">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-muted/40 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-muted/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
