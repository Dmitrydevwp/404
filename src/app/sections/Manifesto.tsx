import React from 'react';
import { motion } from 'motion/react';

export const Manifesto = () => {
  return (
    <section className="min-h-[60vh] w-full flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-5xl mx-auto space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase leading-none"
        >
          Stop Searching.
        </motion.h2>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase leading-none text-muted-foreground/50"
        >
          Start Existing.
        </motion.h2>
      </div>
    </section>
  );
};
