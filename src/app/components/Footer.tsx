import React from 'react';
import { FlaskConical, Github, Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-zinc-900 pt-40 pb-20 px-6 relative overflow-hidden">
      {/* Decorative Glow with Mocha */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#966b4d]/5 blur-[180px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-12">
              <FlaskConical className="w-10 h-10 text-[#c2916b]" />
              <div className="flex flex-col">
                <span className="text-3xl font-light tracking-[0.3em] uppercase text-white leading-none">Mocha<span className="font-black">Labs</span></span>
                <span className="text-[10px] font-mono tracking-[0.5em] text-zinc-500 uppercase mt-2 font-black">Decentralised Coffee Collective // STATION_772</span>
              </div>
            </div>
            <p className="text-zinc-400 max-w-sm mb-14 text-lg leading-relaxed font-light">
              A decentralized collective of roasters and data scientists. Redefining extraction through radical transparency and digital precision.
            </p>
            <div className="flex gap-6">
              <SocialLink icon={Instagram} />
              <SocialLink icon={Twitter} />
              <SocialLink icon={Github} />
              <SocialLink icon={Mail} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-[#c2916b] font-black mb-12">SYSTEM_MAP</h4>
            <ul className="space-y-8 text-sm text-zinc-400 font-mono">
              <li><FooterLink label="VARIABLE_LAB" href="#tinker-tool" /></li>
              <li><FooterLink label="GENETIC_BLENDING" href="#blending" /></li>
              <li><FooterLink label="THE_VAULT" href="#blind-tasting" /></li>
              <li><FooterLink label="WHITEPAPERS" /></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-[#c2916b] font-black mb-12">OPERATIONS</h4>
            <ul className="space-y-8 text-sm text-zinc-500 font-mono">
              <li><FooterLink label="LOGISTICS" /></li>
              <li><FooterLink label="EXCHANGES" /></li>
              <li><FooterLink label="COLLECTIVE" /></li>
              <li><FooterLink label="TERMINAL" /></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-white font-black mb-12">NEURAL_FEED</h4>
            <p className="text-xs text-zinc-700 mb-8 font-mono uppercase tracking-[0.3em] font-black leading-relaxed">Receive extraction logs & sensory data streams</p>
            <div className="flex flex-col gap-6">
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="STATION@EMAIL.COM"
                  className="w-full bg-[#050505] border border-zinc-900 p-5 text-xs font-mono focus:border-[#966b4d] outline-none transition-all duration-500 text-white placeholder:text-zinc-800 rounded-sm"
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-[0.3em] font-black text-[#966b4d] hover:text-white transition-colors">
                  SECURE
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse" />
                <span className="text-[9px] font-mono text-zinc-800 uppercase tracking-[0.5em] font-black">ENCRYPTION: AES-256 ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-20 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-800 font-mono font-black">© 2026 MOCHA_LABS_SYSTEMS // ALL_RIGHTS_RESERVED</span>
            <div className="flex gap-10 text-[10px] uppercase tracking-[0.4em] text-zinc-900 font-mono font-black">
              <a href="#" className="hover:text-zinc-600 transition-colors">PRIVACY_PROTOCOL</a>
              <a href="#" className="hover:text-zinc-600 transition-colors">LEGAL_OVERRIDE</a>
            </div>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-5 text-[10px] uppercase tracking-[0.5em] font-black text-zinc-700 hover:text-white transition-all duration-500 group"
          >
            RETURN_TO_ZERO
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500 text-[#966b4d]" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon }) {
  return (
    <a href="#" className="p-4 border border-zinc-900 hover:border-[#966b4d] hover:bg-[#966b4d]/5 transition-all duration-500 group rounded-sm shadow-xl">
      <Icon className="w-5 h-5 text-zinc-700 group-hover:text-white transition-colors duration-500" />
    </a>
  );
}

function FooterLink({ label, href = "#" }) {
  return (
    <a href={href} className="group flex items-center gap-3 hover:text-white transition-all duration-500">
       <span className="w-0 h-[1px] bg-[#966b4d] transition-all duration-500 group-hover:w-5" />
       {label}
    </a>
  );
}