import React, { useEffect } from 'react';
import { Hero } from './sections/Hero';
import { WhatIs } from './sections/WhatIs';
import { Philosophy } from './sections/Philosophy';
import { FakeProduct } from './sections/FakeProduct';
import { InteractiveSearch } from './sections/InteractiveSearch';
import { SystemLog } from './sections/SystemLog';
import { TechnicalSpecs } from './sections/TechnicalSpecs';
import { Manifesto } from './sections/Manifesto';
import { FinalSection } from './sections/FinalSection';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollGlitchController } from './components/ui/ScrollGlitchController';
import { ProgressBar } from './components/ui/ProgressBar';

export default function App() {
  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen w-full relative selection:bg-white selection:text-black">
      <CustomCursor />
      <NoiseOverlay />
      <ProgressBar />
      <ScrollGlitchController />
      
      <main className="flex flex-col w-full relative z-10">
        <Hero />
        <WhatIs />
        <Philosophy />
        <FakeProduct />
        <InteractiveSearch />
        <SystemLog />
        <TechnicalSpecs />
        <Manifesto />
        <FinalSection />
      </main>
      
      <footer className="w-full py-8 text-center border-t border-white/5 font-mono text-[10px] text-muted-foreground/30 relative">
        <p>404™ — NOT FOUND BRAND © {new Date().getFullYear()}</p>
        <p className="mt-2">DESIGNED FOR ABSENCE</p>
        <button 
          onClick={() => window.location.reload()}
          className="absolute bottom-2 right-2 opacity-0 hover:opacity-100 transition-opacity text-[8px] uppercase tracking-widest text-red-500"
        >
          Retry Connection
        </button>
      </footer>
    </div>
  );
}
