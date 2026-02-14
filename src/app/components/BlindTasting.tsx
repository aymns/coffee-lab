import React from 'react';
import { motion } from 'motion/react';
import { EyeOff, ShoppingBag, Lock, ShieldAlert } from 'lucide-react';

const BLINDINGS = [
  { 
    id: 'X-771', 
    type: 'Experimental Fermentation', 
    intensity: 'Extreme', 
    score: '91.5',
    notes: 'REDACTED',
    description: 'A profile that challenges the biological limits of perception. High thermal variability during roasting.' 
  },
  { 
    id: 'X-442', 
    type: 'Anaerobic Microlot', 
    intensity: 'Complex', 
    score: '89.0',
    notes: 'REDACTED',
    description: 'Sourced from a secret high-altitude plot. Identity hidden to prevent expectation bias.' 
  },
  { 
    id: 'X-901', 
    type: 'Carbonic Maceration', 
    intensity: 'Wild', 
    score: '92.2',
    notes: 'REDACTED',
    description: 'The pinnacle of our laboratory efforts. Pure molecular expression of terroir.' 
  },
];

export function BlindTasting() {
  return (
    <div className="grid md:grid-cols-3 gap-12">
      {BLINDINGS.map((product) => (
        <motion.div 
          key={product.id}
          whileHover={{ y: -15 }}
          className="group relative bg-[#080808] border border-zinc-900 rounded-sm overflow-hidden transition-all duration-700 hover:border-[#966b4d]/40 hover:shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
        >
          {/* Mystery Visual */}
          <div className="aspect-[4/5] bg-zinc-950 relative overflow-hidden flex items-center justify-center">
            {/* Pulsing Core */}
            <div className="absolute w-48 h-48 border border-zinc-900 rounded-full group-hover:scale-150 transition-transform duration-1000 opacity-20" />
            <div className="absolute w-36 h-36 border border-zinc-800 rounded-full group-hover:scale-125 transition-transform duration-1000 opacity-10" />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-[85%] h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent opacity-40" />
              <div className="w-[1px] h-[85%] bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-40 absolute" />
            </motion.div>

            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="p-5 rounded-sm bg-black border border-zinc-800 group-hover:border-[#966b4d] transition-colors duration-700 shadow-2xl">
                <Lock className="w-10 h-10 text-zinc-800 group-hover:text-[#966b4d] transition-colors duration-700" />
              </div>
              <span className="text-[10px] font-mono tracking-[0.6em] text-zinc-700 uppercase font-black">SPECIMEN // {product.id}</span>
            </div>
            
            {/* Scientific Texture */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

            {/* Score Label */}
            <div className="absolute top-8 right-8 flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-700 font-black mb-1.5">CUPPING_SCORE</span>
              <span className="text-2xl font-mono text-[#966b4d] font-black tracking-tighter shadow-sm">{product.score}</span>
            </div>
          </div>

          <div className="p-10 border-t border-zinc-800 bg-black">
            <div className="flex justify-between items-start mb-8">
              <div>
                 <span className="text-[11px] uppercase tracking-[0.3em] text-[#c2916b] mb-3 block font-black">{product.type}</span>
                 <h4 className="text-2xl font-light text-white tracking-tight uppercase">Protocol {product.id}</h4>
              </div>
              <ShieldAlert className="w-5 h-5 text-zinc-700" />
            </div>
            
            <p className="text-base text-zinc-300 leading-relaxed mb-10 h-18 overflow-hidden line-clamp-3 font-light">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-10">
              <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black">METADATA:</span>
              <div className="h-6 flex-1 bg-zinc-950 border border-zinc-900 rounded-sm relative overflow-hidden">
                <motion.div 
                  animate={{ x: ['100%', '-100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 flex items-center whitespace-nowrap"
                >
                  <span className="text-[9px] font-mono text-zinc-700 uppercase tracking-widest px-4">DECRYPTING_BIO_SIGNATURE // REDACTED // DECRYPTING_BIO_SIGNATURE // REDACTED</span>
                </motion.div>
              </div>
            </div>

            <button className="w-full py-5 bg-zinc-950 border border-zinc-900 rounded-sm flex items-center justify-center gap-5 text-[11px] uppercase tracking-[0.5em] font-black hover:bg-white hover:text-black hover:border-white transition-all duration-500 shadow-xl group/btn">
              <ShoppingBag className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
              SECURE_SAMPLE // $32.00
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
