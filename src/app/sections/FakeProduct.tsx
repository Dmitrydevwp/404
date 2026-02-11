import React from 'react';
import { motion } from 'motion/react';
import { GlitchText } from '../components/ui/GlitchText';

const products = [
  { id: '001', name: '404 Hoodie', price: 'NULL', type: 'APPAREL' },
  { id: '002', name: 'Null T-Shirt', price: 'VOID', type: 'APPAREL' },
  { id: '003', name: 'Missing Poster', price: '0.00', type: 'PRINT' },
  { id: '004', name: 'Void Wallpaper', price: 'FREE', type: 'DIGITAL' },
];

export const FakeProduct = () => {
  return (
    <section className="py-24 px-6 w-full max-w-7xl mx-auto">
      <div className="mb-16 border-b border-white/10 pb-4 flex justify-between items-end">
        <h2 className="text-3xl font-bold uppercase tracking-tight">Artifacts</h2>
        <span className="font-mono text-sm text-muted-foreground">ERR_COLLECTION_EMPTY</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col aspect-[3/4] justify-between overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="font-mono text-xs flex justify-between text-muted-foreground z-10">
              <span>{product.type}</span>
              <span>#{product.id}</span>
            </div>

            <div className="flex-1 flex items-center justify-center my-8 z-10">
               <div className="w-24 h-24 border border-dashed border-white/20 flex items-center justify-center text-xs font-mono text-muted-foreground group-hover:border-white/50 transition-colors">
                 IMG_NOT_FOUND
               </div>
            </div>

            <div className="z-10">
              <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                <GlitchText text={product.name} />
              </h3>
              <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-2">
                <span className="font-mono text-sm text-muted-foreground">{product.price}</span>
                <button className="px-3 py-1 bg-white/10 text-xs font-mono hover:bg-white hover:text-black transition-colors">
                  <span className="group-hover:hidden">VIEW</span>
                  <span className="hidden group-hover:inline">RETRY</span>
                </button>
              </div>
            </div>
            
            <div className="absolute bottom-2 right-2 text-[10px] text-red-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
              CONNECTION_TIMED_OUT
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center font-mono text-xs text-muted-foreground">
        Designed for those who stopped expecting responses.
      </div>
    </section>
  );
};
