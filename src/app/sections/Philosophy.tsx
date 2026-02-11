import React from 'react';
import { motion } from 'motion/react';

export const Philosophy = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-[#050505] relative overflow-hidden px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-black/50 opacity-90">
          Absence is a form of design.
        </h2>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-left font-mono text-sm text-muted-foreground">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border-l border-white/20 pl-4"
          >
            <h3 className="text-white mb-2">SILENCE</h3>
            <p>Silence is not empty. It is a response. It is the loudest answer in the room.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="border-l border-white/20 pl-4"
          >
            <h3 className="text-white mb-2">FAILURE</h3>
            <p>Failure is information. It is data point zero. The start of understanding.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="border-l border-white/20 pl-4"
          >
            <h3 className="text-white mb-2">VOID</h3>
            <p>The void is not nothing. It is the space where creation hasn't happened yet.</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
