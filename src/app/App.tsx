import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Coffee, FlaskConical, Beaker, Settings2, ShieldCheck, ArrowRight, ShoppingCart, User, Menu, X, Filter, Zap } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NarrativeSection } from './components/NarrativeSection';
import { TinkerTool } from './components/TinkerTool';
import { BlendingService } from './components/BlendingService';
import { BlindTasting } from './components/BlindTasting';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedBrew, setSelectedBrew] = useState<'espresso' | 'filter'>('filter');

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#966b4d]/40 selection:text-white bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:32px_32px]">
      <Header />
      
      <main>
        <Hero />
        
        {/* Quick Brew Selector - Fixed to top after hero */}
        <section className="py-12 border-b border-zinc-800 bg-black/95 sticky top-[72px] z-40 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#c2916b] font-mono font-bold">Extraction Protocol</span>
              <h2 className="text-xl font-light tracking-tight text-white">Calibrate System for Brew Method</h2>
            </div>
            <div className="flex bg-[#0a0a0a] p-1 rounded-sm border border-zinc-800">
              <button 
                onClick={() => setSelectedBrew('espresso')}
                className={`flex items-center gap-3 px-8 py-3 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 rounded-sm ${
                  selectedBrew === 'espresso' 
                    ? 'bg-[#966b4d] text-white font-black shadow-[0_0_20px_rgba(150,107,77,0.3)]' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Zap className="w-4 h-4" />
                Espresso (High Pressure)
              </button>
              <button 
                onClick={() => setSelectedBrew('filter')}
                className={`flex items-center gap-3 px-8 py-3 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 rounded-sm ${
                  selectedBrew === 'filter' 
                    ? 'bg-[#c2916b] text-white font-black shadow-[0_0_20px_rgba(194,145,107,0.3)]' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filter (Percolation)
              </button>
            </div>
          </div>
        </section>

        <NarrativeSection />
        
        <section id="tinker-tool" className="py-32 px-4 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <span className="text-xs uppercase tracking-[0.4em] text-[#966b4d] font-mono font-bold">Precision Lab</span>
              <h2 className="text-4xl md:text-6xl font-light mt-4 tracking-tighter">Molecular Customization</h2>
              <p className="text-zinc-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
                Tinker with the chemical variables. As an expert, you control the extraction curves for the {selectedBrew} profile.
              </p>
            </div>
            <TinkerTool method={selectedBrew} />
          </div>
        </section>

        <section id="blending" className="py-32 px-4 border-y border-zinc-900 relative overflow-hidden bg-black">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#966b4d]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-20 text-center">
              <span className="text-xs uppercase tracking-[0.4em] text-[#c2916b] font-mono font-bold">Genetic Fusion</span>
              <h2 className="text-4xl md:text-6xl font-light mt-4 tracking-tighter">The Blending Chamber</h2>
              <p className="text-zinc-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
                Synthesis of rare micro-lots optimized for {selectedBrew === 'espresso' ? 'viscous body' : 'clarity of terroir'}.
              </p>
            </div>
            <BlendingService method={selectedBrew} />
          </div>
        </section>

        <section id="blind-tasting" className="py-32 px-4 bg-[#050505]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <span className="text-xs uppercase tracking-[0.4em] text-zinc-600 font-mono">Sensory Decoupling</span>
              <h2 className="text-4xl md:text-6xl font-light mt-4 italic tracking-tighter text-zinc-300">Classified Vault</h2>
              <p className="text-zinc-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
                Zero branding. Zero expectations. Just the pure biological response to the roast.
              </p>
            </div>
            <BlindTasting />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
