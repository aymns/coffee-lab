import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Beaker, Zap, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.15]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background with Mocha Tint */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1545341122-64b73393fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNoJTIwY29mZmVlJTIwY3JlbWElMjBlc3ByZXNzbyUyMG1hY3JvfGVufDF8fHx8MTc3MTEwMzYzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Rich Espresso Crema"
          className="w-full h-full object-cover opacity-50 grayscale-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/30 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[#966b4d]/10 mix-blend-overlay" />
      </motion.div>

      {/* Lab Simulation Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random()
            }}
            animate={{ 
              y: [null, "-40px", "40px"],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[1px] h-12 bg-gradient-to-b from-transparent via-[#966b4d] to-transparent"
          />
        ))}
      </div>

      <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10 flex justify-center"
        >
          <div className="flex items-center gap-5 px-6 py-2.5 border border-[#966b4d]/40 rounded-sm bg-black/80 backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#966b4d] animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-white font-mono font-black">LAB_PROTOCOL // ACTIVE</span>
            </div>
          </div>
        </motion.div>

        {/* Added H1 element with required styling */}
        <h1 style={{
          backgroundColor: 'green',
          color: 'red',
          textAlign: 'center',
          margin: '0 auto'
        }}>
          Hello world
        </h1>

        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="text-7xl md:text-[9rem] font-light tracking-tighter text-white leading-[0.8] uppercase"
        >
          Molecular <br />
          <span className="italic font-serif text-[#c2916b] relative inline-block mt-4">
            Roastery
            <motion.span 
              initial={{ width: 0 }}
              animate={{ width: '110%' }}
              transition={{ duration: 1.5, delay: 1 }}
              className="absolute -bottom-2 -left-2 h-1 bg-gradient-to-r from-[#966b4d] to-transparent opacity-60"
            />
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mt-14 text-zinc-300 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light"
        >
          Explore the biological frontier of {` `}
          <span className="text-[#c2916b] font-black font-mono">Espresso</span> {` `}
          and {` `}
          <span className="text-[#966b4d] font-black font-mono">Filter</span> {` `}
          extraction via digital synthesis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-col md:flex-row items-center justify-center gap-10"
        >
          <button className="group relative px-14 py-6 bg-white text-black text-[11px] uppercase tracking-[0.5em] font-black hover:scale-105 transition-all duration-500 overflow-hidden">
            <span className="relative z-10">INITIALIZE_SYSTEM</span>
            <div className="absolute inset-0 bg-[#966b4d] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
          
          <button className="group px-14 py-6 border border-zinc-800 text-zinc-400 text-[11px] uppercase tracking-[0.5em] font-black hover:border-[#966b4d] hover:text-white transition-all duration-500">
            SECURE_ARCHIVES
          </button>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 text-zinc-600"
      >
        <div className="flex items-center gap-6">
          <div className="h-[1px] w-12 bg-zinc-900" />
          <span className="text-[10px] uppercase tracking-[0.6em] font-mono font-black">SCAN_BELOW</span>
          <div className="h-[1px] w-12 bg-zinc-900" />
        </div>
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-6 h-6 text-[#966b4d]/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}