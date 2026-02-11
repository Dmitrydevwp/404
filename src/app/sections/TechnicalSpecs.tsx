import React from 'react';
import { motion } from 'motion/react';

const specs = [
  { label: 'Status', value: '404' },
  { label: 'Protocol', value: 'HTTP/2' },
  { label: 'Response', value: 'Empty' },
  { label: 'Latency', value: 'Immediate' },
  { label: 'Recovery', value: 'Optional' },
  { label: 'Meaning', value: 'Undefined' },
];

export const TechnicalSpecs = () => {
  return (
    <section className="py-24 px-6 w-full bg-[#080808]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-12 uppercase tracking-tight">Technical Specifications</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {specs.map((spec, index) => (
            <motion.div 
              key={spec.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#0c0c0c] p-6 flex justify-between items-center group hover:bg-[#111] transition-colors"
            >
              <span className="font-mono text-sm text-muted-foreground uppercase">{spec.label}</span>
              <span className="font-mono text-base text-white group-hover:text-primary transition-colors">{spec.value}</span>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 p-4 border border-dashed border-white/20 font-mono text-xs text-muted-foreground bg-black/50">
          <p className="mb-2">{'//'} NOTE:</p>
          <p>This system operates on the principle of negation. All values are final.</p>
        </div>
      </div>
    </section>
  );
};
