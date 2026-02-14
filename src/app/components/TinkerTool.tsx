import React, { useState, useMemo, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, RotateCcw, Zap, Filter, Info } from 'lucide-react';

const PRESETS = {
  espresso: {
    acidity: 40,
    body: 85,
    roast: 75,
    sweetness: 80,
    complexity: 60,
  },
  filter: {
    acidity: 80,
    body: 35,
    roast: 45,
    sweetness: 65,
    complexity: 90,
  }
};

export function TinkerTool({ method }) {
  const [values, setValues] = useState(PRESETS[method]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  useEffect(() => {
    setValues(PRESETS[method]);
  }, [method]);

  const chartData = useMemo(() => [
    { subject: 'Acidity', A: values.acidity },
    { subject: 'Body', A: values.body },
    { subject: 'Roast', A: values.roast },
    { subject: 'Sweetness', A: values.sweetness },
    { subject: 'Complexity', A: values.complexity },
  ], [values]);

  const handleSliderChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const handleSynthesize = () => {
    setIsSynthesizing(true);
    setTimeout(() => setIsSynthesizing(false), 2000);
  };

  // Mocha palette
  const accentColor = method === 'espresso' ? '#c2916b' : '#966b4d'; 
  const accentClass = method === 'espresso' ? 'text-[#c2916b]' : 'text-[#966b4d]';
  const bgAccentClass = method === 'espresso' ? 'bg-[#c2916b]' : 'bg-[#966b4d]';

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center bg-black p-8 md:p-16 border border-zinc-800 rounded-sm shadow-2xl relative overflow-hidden">
      {/* Decorative Glow */}
      <div 
        className="absolute top-0 right-0 w-80 h-80 blur-[120px] opacity-10 transition-colors duration-700" 
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="space-y-10 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className={`p-3 rounded-sm bg-zinc-900 border border-zinc-800 ${accentClass}`}>
              {method === 'espresso' ? <Zap className="w-6 h-6" /> : <Filter className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="text-2xl font-light tracking-tight uppercase text-white">Extraction Lab</h3>
              <p className="text-[10px] text-zinc-400 font-mono tracking-[0.4em] uppercase font-black mt-1">Status: Active // {method}</p>
            </div>
          </div>
          <button 
            onClick={() => setValues(PRESETS[method])}
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-all font-black"
          >
            <RotateCcw className="w-3 h-3" />
            RECALIBRATE
          </button>
        </div>

        <div className="space-y-8">
          {Object.entries(values).map(([key, val]) => (
            <div key={key} className="space-y-3 group">
              <div className="flex justify-between items-center text-[11px] uppercase tracking-[0.3em] font-mono">
                <span className="text-zinc-400 group-hover:text-white transition-colors font-black">{key}</span>
                <span className={`${accentClass} font-black`}>{val}%</span>
              </div>
              <div className="relative h-6 flex items-center">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={val} 
                  onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
                  className="w-full h-[2px] bg-zinc-900 appearance-none cursor-crosshair outline-none"
                  style={{ accentColor: accentColor }}
                />
                <div 
                  className="absolute left-0 h-[2px] pointer-events-none transition-all duration-300"
                  style={{ width: `${val}%`, backgroundColor: accentColor }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-zinc-800">
          <div className="flex items-center gap-2 mb-6">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Projected Extraction Matrix:</h4>
          </div>
          <div className="flex flex-wrap gap-3">
            {values.roast > 70 && <Tag label="MAILLARD RICHNESS" color={accentColor} />}
            {values.acidity > 60 && <Tag label="CITRIC BRIGHTNESS" color={accentColor} />}
            {values.sweetness > 60 && <Tag label="CARAMELIZED FINISH" color={accentColor} />}
            {values.body > 70 && <Tag label="HIGH VISCOSITY" color={accentColor} />}
            {values.complexity > 70 && <Tag label="VOLATILE FLAVORS" color={accentColor} />}
          </div>
        </div>

        <button 
          onClick={handleSynthesize}
          disabled={isSynthesizing}
          className={`w-full py-6 ${bgAccentClass} text-white text-[10px] uppercase tracking-[0.5em] font-black hover:brightness-110 transition-all transform active:scale-[0.98] flex items-center justify-center gap-4 relative overflow-hidden`}
        >
          {isSynthesizing ? (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
            />
          ) : (
            <>SYNTHESIZE FLAVOR PROFILE</>
          )}
          {isSynthesizing && (
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          )}
        </button>
      </div>

      <div className="h-[450px] md:h-[600px] w-full relative flex items-center justify-center">
        {/* Scientific Grid Detail */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
        />
        
        <div className="w-full h-full p-6 relative">
           <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke="#1a1a1a" />
              <PolarAngleAxis 
                dataKey="subject" 
                tick={{ fill: '#3f3f46', fontSize: 10, letterSpacing: '0.2em', fontWeight: 900 }} 
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Profile"
                dataKey="A"
                stroke={accentColor}
                fill={accentColor}
                fillOpacity={0.4}
                animationDuration={1500}
              />
            </RadarChart>
          </ResponsiveContainer>
          
          {/* HUD Statistics */}
          <div className="absolute top-0 left-0 p-4 border-l border-t border-zinc-900 text-[9px] font-mono text-zinc-700 uppercase leading-loose">
            SCAN_UID: X-992<br />
            BEAM_TEMP: {(values.roast * 2.2).toFixed(1)}°C<br />
            WATER_V: 92.4%
          </div>
          <div className="absolute bottom-0 right-0 p-4 border-r border-b border-zinc-900 text-[9px] font-mono text-zinc-700 uppercase text-right leading-loose">
            YIELD: {(values.body * 0.22).toFixed(2)}%<br />
            TDS: {(values.roast * 0.015).toFixed(2)}%<br />
            INDEX: {((values.acidity + values.sweetness)/2).toFixed(1)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Tag({ label, color }) {
  return (
    <motion.span 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="px-4 py-1.5 bg-zinc-950 border border-zinc-900 text-[9px] uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2 font-black"
    >
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </motion.span>
  );
}
