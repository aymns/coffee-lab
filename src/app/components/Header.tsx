import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, User, Menu, X, FlaskConical, Circle } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Variable Lab', href: '#tinker-tool' },
    { name: 'Genetic Blending', href: '#blending' },
    { name: 'The Vault', href: '#blind-tasting' },
    { name: 'Whitepapers', href: '#' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 border-b ${
        isScrolled 
          ? 'bg-black/98 backdrop-blur-3xl border-zinc-800 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.9)]' 
          : 'bg-transparent border-transparent py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-5 group cursor-pointer">
          <div className="relative">
             <FlaskConical className="w-8 h-8 text-white group-hover:text-[#c2916b] transition-colors duration-500" />
             <motion.div 
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1"
             >
                <Circle className="w-2 h-2 fill-[#c2916b] text-[#c2916b] blur-[1px]" />
             </motion.div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-light tracking-[0.3em] uppercase text-white leading-none">Coffee<span className="font-black text-[#c2916b]">Lab</span></span>
            <span className="text-[8px] font-mono tracking-[0.5em] text-zinc-500 uppercase mt-1.5 font-black">Molecular Roastery // V.4.2</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-14">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[11px] uppercase tracking-[0.4em] text-zinc-400 hover:text-white transition-all font-black relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#c2916b] transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <button className="hidden xl:flex items-center gap-3 px-5 py-2.5 border border-zinc-700 rounded-sm text-[9px] uppercase tracking-[0.3em] text-zinc-300 hover:text-white hover:border-zinc-500 transition-all font-black">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
            SYSTEM_ONLINE
          </button>
          
          <div className="h-6 w-[1px] bg-zinc-800 hidden sm:block" />

          <div className="flex items-center gap-6">
            <button className="text-zinc-400 hover:text-[#c2916b] transition-colors duration-500">
              <User className="w-5 h-5" />
            </button>
            <button className="text-zinc-400 hover:text-[#c2916b] transition-colors duration-500 relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 w-4.5 h-4.5 bg-[#966b4d] text-white text-[9px] flex items-center justify-center rounded-sm font-black shadow-2xl">0</span>
            </button>
            <button 
              className="lg:hidden text-zinc-500"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-[#050505] z-[60] flex flex-col p-12"
          >
            <div className="flex justify-between items-center mb-24">
              <span className="text-2xl font-light tracking-[0.4em] uppercase text-white">SYSTEM_MENU</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-10 h-10 text-zinc-600 hover:text-white transition-all" />
              </button>
            </div>
            <nav className="flex flex-col gap-12">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-4xl uppercase tracking-[0.3em] text-zinc-700 hover:text-[#966b4d] transition-all font-light"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-auto pt-12 border-t border-zinc-900 flex justify-between items-center">
              <span className="text-[10px] font-mono text-zinc-700 uppercase tracking-[0.5em] font-black">STATION_ID: CL-772</span>
              <div className="flex gap-8">
                 <User className="w-6 h-6 text-zinc-700" />
                 <ShoppingCart className="w-6 h-6 text-zinc-700" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
