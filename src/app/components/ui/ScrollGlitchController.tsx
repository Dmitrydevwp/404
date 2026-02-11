import React, { useEffect, useState } from 'react';
import { useScroll, useVelocity, useTransform, useSpring, motion } from 'motion/react';

export const ScrollGlitchController = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    return smoothVelocity.on("change", (latest) => {
      if (Math.abs(latest) > 2000) {
        setIsGlitching(true);
        // Reset after a short delay
        const timer = setTimeout(() => setIsGlitching(false), 200);
        return () => clearTimeout(timer);
      } else {
        setIsGlitching(false);
      }
    });
  }, [smoothVelocity]);

  if (!isGlitching) return null;

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none mix-blend-exclusion bg-white/5">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl font-bold opacity-10 blur-sm">
         404
       </div>
       <div className="w-full h-full bg-noise opacity-20"></div>
    </div>
  );
};
