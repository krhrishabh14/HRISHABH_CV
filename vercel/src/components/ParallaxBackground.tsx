import React, { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';

export const ParallaxBackground: React.FC = () => {
  const { scrollY } = useScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24, mass: 0.5 });

  const xGlow1 = useTransform(smoothX, (v) => v * 1.2);
  const xGlow2 = useTransform(smoothX, (v) => v * -1.0);
  const xGlow3 = useTransform(smoothX, (v) => v * 0.7);
  const y1 = useTransform(scrollY, [0, 2000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -350]);
  const y3 = useTransform(scrollY, [0, 2000], [0, -120]);
  const rotate1 = useTransform(scrollY, [0, 2000], [0, 30]);
  const opacityGrid = useTransform(scrollY, [0, 1000], [0.18, 0.1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 20);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 20);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#f8f5fa] dark:bg-gradient-to-br dark:from-[#412653] dark:via-[#412653] dark:to-[#3f567f] transition-colors duration-300">
      {/* Subtle ambient decorative glows (Coral Red & Orchid Pink accents) */}
      <motion.div
        style={{ y: y1, x: xGlow1 }}
        className="absolute -top-40 -left-40 w-[620px] h-[620px] rounded-full bg-[#d174d2]/[0.12] dark:bg-[#d174d2]/[0.14] blur-[140px]"
      />
      <motion.div
        style={{ y: y2, x: xGlow2 }}
        className="absolute top-1/3 -right-40 w-[560px] h-[560px] rounded-full bg-[#e0563f]/[0.08] dark:bg-[#e0563f]/[0.10] blur-[140px]"
      />
      <motion.div
        style={{ y: y3, x: xGlow3 }}
        className="absolute bottom-0 left-1/4 w-[520px] h-[520px] rounded-full bg-[#3f567f]/[0.10] dark:bg-[#3f567f]/[0.28] blur-[120px]"
      />

      {/* Architectural subtle golden grid lines on canvas */}
      <motion.div
        style={{ opacity: opacityGrid }}
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(63,86,127,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(63,86,127,0.16)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(209,116,210,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(209,116,210,0.14)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />

      {/* Floating minimal gold particles */}
      <div className="absolute inset-0 opacity-40 dark:opacity-50">
        <motion.div
          style={{ y: y1, rotate: rotate1 }}
          className="absolute top-24 left-[15%] w-1.5 h-1.5 rounded-full bg-[#d174d2] dark:bg-[#e0563f]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-72 right-[25%] w-1.5 h-1.5 rounded-full bg-[#e0563f] dark:bg-[#d174d2]"
        />
        <motion.div
          style={{ y: y3 }}
          className="absolute top-[45%] left-[8%] w-2 h-2 rounded-full bg-[#d174d2]/60 dark:bg-[#e0563f]/70 blur-[0.5px]"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute top-[65%] right-[15%] w-1.5 h-1.5 rounded-full bg-[#d174d2]/70 dark:bg-[#d174d2]/80"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[85%] left-[30%] w-1.5 h-1.5 rounded-full bg-[#e0563f] dark:bg-[#e0563f]"
        />
      </div>

      {/* Subtle top edge champagne border highlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d174d2]/40 dark:via-[#d174d2]/50 to-transparent" />
    </div>
  );
};
