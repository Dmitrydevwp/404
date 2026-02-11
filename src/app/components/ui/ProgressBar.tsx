import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  // Transform the progress to never reach 100% (max 95%)
  const limitedProgress = useTransform(scrollYProgress, [0, 1], [0, 0.95]);
  
  const scaleX = useSpring(limitedProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 mix-blend-difference"
      style={{ scaleX }}
    />
  );
};
