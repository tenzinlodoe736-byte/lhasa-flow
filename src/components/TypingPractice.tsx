import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Timer, Zap, Target } from 'lucide-react';
import { getStructuredLesson } from '../services/gemini';
import { cn } from '../lib/utils';

const MODULES = [
  { id: 'Home Row', label: 'Home Row', desc: 'Base root letters' },
  { id: 'Vowels', label: 'Vowel Markers', desc: 'Superscripts & Subscripts' },
  { id: 'Suffixes', label: 'Suffixes', desc: 'Complex syllable ending' },
  { id: 'Phrases', label: 'Daily Phrases', desc: 'Common conversation' },
  { id: 'Philosphy', label: 'Philosophy', desc: 'Deep spiritual passages' },
];

export function TypingPractice() {
  const [text, setText] = useState<string>("བཀྲ་ཤིས་བདེ་ལེགས། ཁྱེད་རང་ལ་འཚམས་འདྲི་ཞུ་གི་ཡོད།");
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [activeModule, setActiveModule] = useState('Home Row');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const reset = async (moduleName = activeModule) => {
    setIsLoading(true);
    try {
      const content = await getStructuredLesson(moduleName);
      setText(content.join("   "));
      setUserInput("");
      setStartTime(null);
      setWpm(0);
      setAccuracy(100);
      setActiveModule(moduleName);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (!startTime && value.length > 0) setStartTime(Date.now());
    setUserInput(value);
  };

  useEffect(() => {
    if (startTime && userInput.length > 0) {
      const timeInMinutes = (Date.now() - startTime) / 60000;
      const wordsTyped = userInput.split(/\s+/).length;
      setWpm(Math.round(wordsTyped / timeInMinutes) || 0);

      let errors = 0;
      for (let i = 0; i < userInput.length; i++) {
        if (userInput[i] !== text[i]) errors++;
      }
      setAccuracy(Math.round(((userInput.length - errors) / userInput.length) * 100) || 100);
    }
  }, [userInput, startTime, text]);

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Typing Lab</h2>
          <p className="text-slate-500 max-w-lg">
            Complete the curriculum to master Tibetan digital calligraphy.
          </p>
        </div>
        <div className="flex gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          {MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => reset(m.id)}
              className={cn(
                "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                activeModule === m.id 
                  ? "bg-brand text-white shadow-lg shadow-brand/20" 
                  : "text-slate-500 hover:text-slate-300"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Speed', value: wpm, unit: 'wpm', color: 'text-indigo-400', icon: <Zap className="w-4 h-4" /> },
          { label: 'Accuracy', value: accuracy, unit: '%', color: 'text-emerald-400', icon: <Target className="w-4 h-4" /> },
          { label: 'Progress', value: userInput.split(/\s+/).length - 1, unit: 'words', color: 'text-amber-400', icon: <Timer className="w-4 h-4" /> },
        ].map((stat, i) => (
          <div key={i} className="sleek-card p-6 flex flex-col gap-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">
                {stat.label}
              </span>
              <div className={cn("p-1.5 bg-slate-950 rounded-lg", stat.color.replace('text', 'text-opacity-20 bg-opacity-10'))}>
                {React.cloneElement(stat.icon as React.ReactElement, { className: cn("w-3.5 h-3.5", stat.color) })}
              </div>
            </div>
            <div className="flex items-baseline gap-1">
               <span className={cn("text-3xl font-mono font-bold tracking-tighter", stat.color)}>
                {stat.value}
              </span>
              <span className="text-xs text-slate-600 font-medium uppercase">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sleek-card p-10 min-h-[400px] flex flex-col relative overflow-hidden bg-slate-900 border-slate-800">
        {isLoading && (
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm z-20 flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-brand animate-spin" />
          </div>
        )}

        <div className="flex-1 tibetan-text text-4xl select-none mb-8 relative leading-[2.8] tracking-wide">
          {text.split("").map((char, i) => {
            let color = "text-slate-600";
            let decoration = "";
            if (i < userInput.length) {
              if (userInput[i] === char) {
                color = "text-slate-100";
              } else {
                color = "text-rose-500 bg-rose-500/10";
              }
            } else if (i === userInput.length) {
              decoration = "border-b-2 border-brand";
            }
            
            return (
              <span key={i} className={cn("transition-all duration-150 rounded-sm", color, decoration)}>
                {char}
              </span>
            );
          })}
        </div>

        <textarea
          ref={inputRef}
          className="absolute inset-0 opacity-0 cursor-default"
          autoFocus
          value={userInput}
          onChange={handleInput}
          spellCheck={false}
          autoComplete="off"
        />

        <div className="mt-8 p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 text-sm font-light italic text-slate-500 flex justify-between items-center">
          <span>{userInput.length >= text.length ? "Performance analyzed." : "Awaiting input stream..."}</span>
          <button 
            onClick={() => reset()}
            className="flex items-center gap-2 text-[10px] font-bold text-slate-400 hover:text-brand transition-colors uppercase tracking-widest"
          >
            <RefreshCw className="w-3 h-3" />
            Restart session
          </button>
        </div>
      </div>
    </div>
  );
}

