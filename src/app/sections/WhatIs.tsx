import React from 'react';
import { motion } from 'motion/react';

export const WhatIs = () => {
  return (
    <section className="min-h-[80vh] w-full flex items-center justify-center py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <p className="text-3xl md:text-5xl font-light leading-tight">
            <span className="font-bold text-primary">404</span> is not an error. It is a boundary. A reminder that not everything responds. Not everything returns.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-sm md:text-base text-muted-foreground border-t border-border pt-8">
            <div className="space-y-2">
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span>STATUS</span>
                <span>NOT FOUND</span>
              </div>
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span>INPUT</span>
                <span>NOT REQUIRED</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span>OUTCOME</span>
                <span>NOT EXPECTED</span>
              </div>
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span>FUTURE</span>
                <span>NOT PROMISED</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
