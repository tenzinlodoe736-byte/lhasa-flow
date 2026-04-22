import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookMarked, BrainCircuit, Trophy, ChevronRight, Play } from 'lucide-react';
import { cn } from '../lib/utils';

const MODULES = [
  {
    title: "Vowel Placement",
    desc: "Master the upper and lower vowel markers in Tibetan script.",
    level: "Beginner",
    icon: <BookMarked className="w-6 h-6 text-tibetan-red" />,
    color: "bg-red-50"
  },
  {
    title: "Suffix Logic",
    desc: "Understand how suffixes change the pronunciation of root letters.",
    level: "Intermediate",
    icon: <BrainCircuit className="w-6 h-6 text-tibetan-blue" />,
    color: "bg-blue-50"
  },
  {
    title: "Classical Grammar",
    desc: "Deep dive into the 30 root letters and their grammatical rules.",
    level: "Advanced",
    icon: <Trophy className="w-6 h-6 text-tibetan-gold" />,
    color: "bg-amber-50"
  }
];

export function PracticeHub() {
  const [activeModule, setActiveModule] = useState(0);

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Practice Hub</h2>
        <p className="text-slate-500">
          Cognitive acquisition modules.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-12">
        {MODULES.map((mod, i) => (
          <button
            key={i}
            onClick={() => setActiveModule(i)}
            className={cn(
              "group p-8 sleek-card text-left transition-all relative overflow-hidden bg-slate-900 border-slate-800",
              activeModule === i ? "border-brand ring-4 ring-brand/5 shadow-brand/10 shadow-2xl" : "hover:border-slate-700"
            )}
          >
            <div className={cn("inline-flex p-4 rounded-2xl mb-6 bg-slate-950 border border-slate-800")}>
              {mod.icon}
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">
              {mod.level}
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
              {mod.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed font-light">
              {mod.desc}
            </p>
            <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand opacity-0 group-hover:opacity-100 transition-opacity">
              Connect Session <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-12 items-center bg-slate-900 border border-slate-800 rounded-[40px] p-16 text-white overflow-hidden relative shadow-2xl shadow-black/50">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-brand)_0%,_transparent_70%)] blur-3xl translate-x-1/2 -translate-y-1/4" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex gap-2 items-center px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-indigo-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Neural Link: Active Sync
          </div>
          <h3 className="text-6xl font-bold leading-tight mb-8 tracking-tighter">
            Calibrate your <span className="text-brand italic">Phonetic Matrix</span>.
          </h3>
          <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-lg font-light">
            Tibetan immersion requires multi-sensory tonal calibration. Engage with the Daily Ritual to optimize sub-harmonic recognition.
          </p>
          <button className="flex items-center gap-4 bg-brand hover:bg-indigo-500 text-white p-2 pr-10 rounded-full transition-all group shadow-xl shadow-brand/20">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand shadow-lg group-hover:scale-110 transition-transform">
               <Play className="w-6 h-6 fill-current" />
            </div>
            <span className="font-bold text-xs uppercase tracking-widest">Access Neural Audio</span>
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4">
           {[1, 2, 3, 4].map((n) => (
             <div key={n} className="aspect-square sleek-card bg-slate-950/80 border-slate-800 p-8 flex flex-col justify-end group cursor-pointer hover:border-brand transition-colors">
                <p className="text-4xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform origin-left">0{n}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-slate-400">Sequence {n}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

