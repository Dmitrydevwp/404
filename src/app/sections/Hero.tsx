import React from 'react';
import { motion } from 'motion/react';
import { GlitchText } from '../components/ui/GlitchText';

export const Hero = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="flex flex-col items-center text-center z-10"
      >
        <h1 className="text-[15vw] leading-none font-bold tracking-tighter mb-4 mix-blend-difference select-none">
          <GlitchText text="404" />
        </h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="space-y-6"
        >
          <h2 className="text-xl md:text-3xl font-light tracking-[0.2em] uppercase text-muted-foreground">
            Nothing found. Everything intentional.
          </h2>
          
          <div className="text-sm md:text-base font-mono text-muted-foreground/80 max-w-md mx-auto">
            <p>You were looking for something. You didn’t find it.</p>
            <p>That was the point.</p>
            <span className="inline-block w-2 h-4 bg-primary ml-1 cursor-blink align-middle"></span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 px-8 py-3 border border-primary/30 text-primary font-mono text-sm tracking-widest hover:bg-primary hover:text-background transition-colors uppercase"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
            Enter the Void
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 font-mono text-xs text-muted-foreground/30">
          SYSTEM_READY
        </div>
        <div className="absolute bottom-10 right-10 font-mono text-xs text-muted-foreground/30">
          V.4.0.4
        </div>
      </div>
    </section>
  );
};
