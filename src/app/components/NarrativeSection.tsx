import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Activity, Thermometer, BarChart3, Database } from 'lucide-react';

const JOURNEY_STEPS = [
  {
    title: "Direct Genetic Sourcing",
    description: "We analyze the DNA of every micro-lot. Our direct relationships ensure farmers receive 3x the standard market rate, securing the future of high-altitude specialty beans.",
    image: "https://images.unsplash.com/photo-1661669061302-307c750f6faf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFuc3xlbnwxfHx8fDE3NzExMDMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stats: "32% Profit Re-Injection",
    icon: Database,
    accent: "text-[#966b4d]"
  },
  {
    title: "Thermal Roasting Precision",
    description: "Our Loring smart-roasters capture 1,200 data points per second. We hit the exact chemical transition point where acidity transforms into complex sweetness.",
    image: "https://images.unsplash.com/photo-1741994042737-ff46b01b8d51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjByb2FzdGluZyUyMG1hY2hpbmUlMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc3MTEwMzIzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stats: "0.05°C Variance Limit",
    icon: Thermometer,
    accent: "text-[#c2916b]"
  },
  {
    title: "Transparent Value Index",
    description: "No marketing fluff. We open-source our costs. You see the bean price, the logistics, and the roasting energy. Fair pricing, scientifically calculated.",
    image: "https://images.unsplash.com/photo-1610616792491-a2f68dbf4a37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY29mZmVlJTIwc2hvcCUyMGludGVyaW9yfGVufDF8fHx8MTc3MTEwMzIzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stats: "100% Cost Transparency",
    icon: BarChart3,
    accent: "text-[#966b4d]"
  }
];

export function NarrativeSection() {
  return (
    <div className="relative bg-[#0a0a0a]">
      {/* Central Guide Line */}
      <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-zinc-900 hidden md:block z-0" />
      
      {JOURNEY_STEPS.map((step, index) => (
        <Scene key={index} step={step} index={index} />
      ))}
    </div>
  );
}

function Scene({ step, index }) {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Fixed overlap issues by ensuring content fades and translates properly within its own viewport section
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={containerRef} className="h-[100vh] relative flex items-center justify-center">
      <motion.div 
        style={{ opacity, scale, y }}
        className="max-w-7xl mx-auto w-full px-6 grid md:grid-cols-2 gap-16 items-center z-10"
      >
        <div className={`${index % 2 === 0 ? "order-1" : "md:order-2"} relative`}>
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm border border-zinc-800 shadow-2xl group">
            <motion.div 
              style={{ y: imgY }}
              className="absolute inset-0 h-[140%] w-full"
            >
              <ImageWithFallback 
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            
            {/* HUD Overlay */}
            <div className="absolute top-6 left-6 flex flex-col gap-3">
               <div className="flex items-center gap-3 px-4 py-2 bg-black/80 backdrop-blur-xl border border-zinc-700 rounded-sm">
                 <step.icon className={`w-4 h-4 ${step.accent}`} />
                 <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white font-black">{step.stats}</span>
               </div>
            </div>
          </div>
          
          {/* Scientific Decor */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-zinc-800 pointer-events-none" />
          <div className="absolute -top-4 -left-4 w-32 h-32 border-t border-l border-zinc-800 pointer-events-none" />
        </div>

        <div className={index % 2 === 0 ? "order-2 pl-0 md:pl-12" : "md:order-1 pr-0 md:pr-12"}>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[#c2916b] font-mono text-xs font-black tracking-[0.4em] uppercase">Phase_0{index + 1}</span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-700 to-transparent" />
          </div>
          
          <h2 className="text-4xl md:text-7xl font-light mb-8 tracking-tighter text-white leading-[1.1]">
            {step.title}
          </h2>
          
          <p className="text-zinc-300 text-lg md:text-xl leading-relaxed mb-10 font-light max-w-lg">
            {step.description}
          </p>
          
          <div className="flex items-center gap-8 group cursor-pointer">
            <div className="h-[1px] w-12 bg-zinc-700 group-hover:w-24 group-hover:bg-[#c2916b] transition-all duration-500" />
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-300 group-hover:text-white transition-colors">Initialize Archive</span>
          </div>
        </div>
      </motion.div>
      
      {/* Massive Background Identifier */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[30rem] font-black text-white/[0.015] select-none translate-y-8">
          0{index + 1}
        </span>
      </div>
    </div>
  );
}
