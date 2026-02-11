import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const InteractiveSearch = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (query.length > 0) {
      setIsSearching(true);
      setShowResult(false);
      const timer = setTimeout(() => {
        setIsSearching(false);
        setShowResult(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
      setShowResult(false);
    }
  }, [query]);

  return (
    <section className="py-32 w-full flex flex-col items-center justify-center px-6 border-y border-white/5 bg-black/50">
      <div className="w-full max-w-xl">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for answers..."
            className="w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl md:text-3xl font-light focus:outline-none focus:border-white transition-colors placeholder:text-white/20 text-center"
            autoComplete="off"
          />
          <AnimatePresence>
            {isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-xs text-muted-foreground"
              >
                SEARCHING...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="min-h-[100px] flex flex-col items-center justify-center mt-8">
          <AnimatePresence mode="wait">
            {showResult && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2 font-mono glitch-effect" data-text="404">
                  404
                </div>
                <div className="text-xl uppercase tracking-widest text-muted-foreground">Not Found</div>
                <p className="mt-4 font-mono text-xs text-muted-foreground/60">
                  Some things are not meant to be located.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
