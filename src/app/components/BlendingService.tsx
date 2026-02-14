import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Settings, Info, Plus, Minus, Beaker, Zap, Filter } from 'lucide-react';

const EXPERT_RECIPES = {
  espresso: [
    { 
      title: "Velvet Reactor", 
      notes: "Heavy body, molasses sweetness, toasted almond finish.",
      beans: "Brazil Mogiana + Sumatra Gayo",
      price: "$26.00",
      intensity: "High"
    },
    { 
      title: "Golden Hour", 
      notes: "Balanced syrupy body, caramel, orange zest acidity.",
      beans: "Guatemala Huehuetenango + Costa Rica Tarrazu",
      price: "$24.00",
      intensity: "Medium"
    }
  ],
  filter: [
    { 
      title: "Prism Clarity", 
      notes: "Tea-like body, jasmine florals, white peach acidity.",
      beans: "Ethiopia Yirgacheffe (Washed)",
      price: "$28.00",
      intensity: "Ethereal"
    },
    { 
      title: "Neon Horizon", 
      notes: "Vibrant berry notes, sparkling acidity, honey finish.",
      beans: "Kenya Nyeri + Colombia Pink Bourbon",
      price: "$25.00",
      intensity: "Vibrant"
    }
  ]
};

const BEAN_BANK = {
  espresso: [
    { id: 1, name: 'Brazilian Santos', percentage: 60, origin: 'Mogiana' },
    { id: 2, name: 'Indian Monsooned', percentage: 20, origin: 'Malabar' },
    { id: 3, name: 'Dark Roast Blend', percentage: 20, origin: 'Lab Select' },
  ],
  filter: [
    { id: 1, name: 'Ethiopian Heirloom', percentage: 50, origin: 'Guji' },
    { id: 2, name: 'Panama Geisha', percentage: 20, origin: 'Boquete' },
    { id: 3, name: 'Kenyan SL28', percentage: 30, origin: 'Nyeri' },
  ]
};

export function BlendingService({ method }) {
  const [mode, setMode] = useState('expert'); 

  // Mocha palette
  const accentColor = method === 'espresso' ? '#c2916b' : '#966b4d';
  const activeBg = method === 'espresso' ? 'bg-[#c2916b]' : 'bg-[#966b4d]';

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-center mb-16">
        <div className="flex p-1.5 bg-zinc-950 border border-zinc-800 rounded-sm">
          <button 
            onClick={() => setMode('expert')}
            className={`px-12 py-3.5 text-[10px] uppercase tracking-[0.4em] transition-all duration-500 font-black rounded-sm ${
              mode === 'expert' ? `${activeBg} text-white shadow-2xl` : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            EXPERT CURATION
          </button>
          <button 
            onClick={() => setMode('manual')}
            className={`px-12 py-3.5 text-[10px] uppercase tracking-[0.4em] transition-all duration-500 font-black rounded-sm ${
              mode === 'manual' ? `${activeBg} text-white shadow-2xl` : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            MANUAL ASSEMBLY
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'expert' ? (
          <motion.div 
            key={`${method}-expert`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-10"
          >
            {EXPERT_RECIPES[method].map((recipe, idx) => (
              <ExpertCard 
                key={idx}
                recipe={recipe}
                method={method}
                accentBg={activeBg}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key={`${method}-manual`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <ManualMixer method={method} accentColor={accentColor} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExpertCard({ recipe, method, accentBg }) {
  return (
    <div className="group relative bg-black border border-zinc-800 p-12 hover:border-zinc-500 transition-all duration-500 shadow-2xl overflow-hidden">
      <div className={`absolute top-0 right-0 w-48 h-48 ${accentBg} opacity-[0.03] rounded-bl-full translate-x-12 -translate-y-12 transition-all group-hover:opacity-[0.07]`} />
      
      <div className="flex items-start justify-between mb-10">
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.4em] font-black">{recipe.intensity} INTENSITY</span>
          <h3 className="text-4xl font-light text-white tracking-tighter">{recipe.title}</h3>
        </div>
        <div className={`p-4 rounded-sm bg-zinc-900 border border-zinc-800`}>
          {method === 'espresso' ? <Zap className="w-6 h-6 text-[#c2916b]" /> : <Filter className="w-6 h-6 text-[#966b4d]" />}
        </div>
      </div>

      <div className="space-y-8 mb-12">
        <div className="p-4 bg-zinc-950 border-l-2 border-[#c2916b] italic">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-3 font-black not-italic">SENSORY_LOG:</span>
          <p className="text-zinc-200 text-base leading-relaxed">"{recipe.notes}"</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
           <div>
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 block mb-2 font-black">GENETIC_BASE</span>
              <p className="text-zinc-400 text-xs font-mono">{recipe.beans}</p>
           </div>
           <div>
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 block mb-2 font-black">METHODOLOGY</span>
              <p className="text-zinc-400 text-xs font-mono uppercase">{method} Extraction</p>
           </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-10 border-t border-zinc-900">
        <span className="text-3xl font-light text-white tracking-tighter">{recipe.price}</span>
        <button className={`px-10 py-4 rounded-sm border border-zinc-800 hover:border-white text-[10px] uppercase tracking-[0.3em] font-black transition-all group-hover:bg-white group-hover:text-black shadow-xl`}>
          INITIALIZE_TRANSAMISSION
        </button>
      </div>
    </div>
  );
}

function ManualMixer({ method, accentColor }) {
  const [beans, setBeans] = useState(BEAN_BANK[method]);

  useEffect(() => {
    setBeans(BEAN_BANK[method]);
  }, [method]);

  const updatePercentage = (id, change) => {
    setBeans(prev => {
      const newBeans = prev.map(bean => {
        if (bean.id === id) {
          return { ...bean, percentage: Math.max(0, Math.min(100, bean.percentage + change)) };
        }
        return bean;
      });
      return newBeans;
    });
  };

  const total = beans.reduce((acc, b) => acc + b.percentage, 0);

  return (
    <div className="bg-[#0d0d0d] border border-zinc-900 p-8 md:p-16 shadow-2xl relative">
      <div className="grid md:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="flex items-center gap-6">
            <div className={`p-4 rounded-sm bg-white/5 border border-zinc-800`}>
              <Beaker className="w-8 h-8 text-white" style={{ color: accentColor }} />
            </div>
            <div>
              <h3 className="text-2xl font-light tracking-tight uppercase text-white">Genetic Assembler</h3>
              <p className="text-[10px] text-zinc-600 font-mono tracking-[0.4em] font-black mt-1">PROTOCOL: MANUAL_OVERRIDE // {method}</p>
            </div>
          </div>
          
          <div className="space-y-12">
            {beans.map((bean) => (
              <div key={bean.id} className="space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-black block mb-2">{bean.origin} // SPECIMEN</span>
                    <h4 className="text-xl font-light text-zinc-200">{bean.name}</h4>
                  </div>
                  <div className="flex items-center gap-8">
                    <button 
                      onClick={() => updatePercentage(bean.id, -5)} 
                      className="w-10 h-10 flex items-center justify-center border border-zinc-800 text-zinc-600 hover:text-white hover:border-zinc-500 transition-all rounded-sm bg-zinc-950"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-3xl font-mono w-20 text-center text-white font-light">{bean.percentage}%</span>
                    <button 
                      onClick={() => updatePercentage(bean.id, 5)} 
                      className="w-10 h-10 flex items-center justify-center border border-zinc-800 text-zinc-600 hover:text-white hover:border-zinc-500 transition-all rounded-sm bg-zinc-950"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-[2px] bg-zinc-900 w-full relative">
                  <motion.div 
                    initial={false}
                    animate={{ width: `${bean.percentage}%`, backgroundColor: accentColor }}
                    className="absolute inset-y-0 left-0 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center items-center p-12 bg-zinc-950/30 border border-zinc-900 rounded-sm backdrop-blur-xl relative">
          {/* Decorative Corner Details */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-zinc-800" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-zinc-800" />
          
          <div className="relative w-64 h-64 mb-16">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="transparent"
                stroke="#1a1a1a"
                strokeWidth="2"
              />
              <motion.circle
                cx="128"
                cy="128"
                r="120"
                fill="transparent"
                stroke={accentColor}
                strokeWidth="2"
                strokeDasharray={2 * Math.PI * 120}
                animate={{ strokeDashoffset: 2 * Math.PI * 120 * (1 - total / 100) }}
                strokeLinecap="square"
                transition={{ duration: 1, ease: "circOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span 
                key={total}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-6xl font-light tracking-tighter ${total === 100 ? 'text-white' : 'text-zinc-700'}`}
              >
                {total}%
              </motion.span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-mono mt-4 font-black">SATURATION</span>
            </div>
          </div>
          
          <div className="w-full space-y-6">
            <div className="flex justify-between items-center px-2">
              <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.4em] font-black">STABILITY_CHECK</span>
              <span className={`text-[9px] font-mono uppercase tracking-[0.4em] font-black ${total === 100 ? 'text-emerald-500' : 'text-amber-700'}`}>
                {total === 100 ? 'SYSTEM_LOCKED' : 'CALIBRATING...'}
              </span>
            </div>
            <button 
              disabled={total !== 100}
              className={`w-full py-6 text-[10px] uppercase tracking-[0.5em] font-black transition-all duration-700 transform ${
                total === 100 
                  ? `text-white hover:brightness-110 shadow-2xl scale-[1.02]` 
                  : 'bg-zinc-900 text-zinc-800 cursor-not-allowed border border-zinc-800'
              }`}
              style={{ backgroundColor: total === 100 ? accentColor : '' }}
            >
              FINALIZE ASSEMBLY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
