import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      const computedCursor = window.getComputedStyle(target).cursor;
      setIsPointer(computedCursor === 'pointer' || target.tagName === 'BUTTON' || target.tagName === 'A');
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <>
      <style>{`
        body, a, button, input { cursor: none !important; }
      `}</style>
      <motion.div
        className="fixed top-0 left-0 z-[100] pointer-events-none mix-blend-difference"
        animate={{
          x: mousePosition.x - (isPointer ? 16 : 8),
          y: mousePosition.y - (isPointer ? 16 : 8),
          scale: isPointer ? 2 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="w-4 h-4 bg-white border border-white opacity-80" />
      </motion.div>
    </>
  );
};
