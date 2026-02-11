import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlitchText } from '../components/ui/GlitchText';

export const FinalSection = () => {
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center relative px-6">
      <AnimatePresence>
        {!isAccepted ? (
          <motion.div 
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center gap-12"
          >
            <h2 className="text-[12vw] leading-none font-bold tracking-tighter mix-blend-difference text-center">
              <GlitchText text="STAY LOST" />
            </h2>
            
            <button 
              onClick={() => setIsAccepted(true)}
              className="group px-8 py-3 border border-white/30 text-white font-mono text-sm tracking-widest hover:bg-white hover:text-black transition-all uppercase relative overflow-hidden"
            >
              <span className="relative z-10">Accept 404</span>
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black z-[100] flex items-center justify-center"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-mono text-xs text-white/50"
            >
              Connection closed.
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
