import React, { useState } from 'react';
import { Languages, ArrowRight, Copy, Share2, Sparkles, Volume2, History } from 'lucide-react';
import { translateText } from '../services/gemini';
import { TranslationResult } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const LANGUAGES = [
  'English', 'Tibetan', 'Hindi', 'Nepali', 'Chinese', 'Dzongkha', 'Ladakhi', 
  'Spanish', 'French', 'German', 'Japanese', 'Korean', 'Russian', 
  'Arabic', 'Portuguese', 'Italian', 'Bengali', 'Vietnamese', 'Thai'
];

export function TranslatorView() {
  const [sourceText, setSourceText] = useState('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Tibetan');
  const [history, setHistory] = useState<{ source: string, target: string, time: string }[]>([]);

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setIsTranslating(true);
    try {
      const res = await translateText(sourceText, targetLang, sourceLang);
      setResult(res);
      setHistory(prev => [{ source: sourceText, target: res.translatedText, time: new Date().toLocaleTimeString() }, ...prev.slice(0, 4)]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLangs = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (result) {
      setSourceText(result.translatedText);
      setResult(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Instant Translate</h2>
        <p className="text-slate-500">
          Cross-cultural neural bridging. Select target repository for contextual mapping.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-9 space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex-1 sleek-card p-2 flex gap-1 bg-slate-900 border-slate-800">
              <select 
                value={sourceLang} 
                onChange={(e) => setSourceLang(e.target.value)}
                className="flex-1 bg-brand/5 border border-brand/20 text-brand rounded-xl px-4 py-2 font-bold text-[10px] uppercase tracking-widest outline-none focus:ring-1 focus:ring-brand"
              >
                {LANGUAGES.map(l => <option key={l} value={l} className="bg-slate-900">{l}</option>)}
              </select>
              
              <button 
                onClick={swapLangs}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-800 transition-colors"
              >
                <Languages className="w-5 h-5 text-slate-500" />
              </button>

              <select 
                value={targetLang} 
                onChange={(e) => setTargetLang(e.target.value)}
                className="flex-1 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 rounded-xl px-4 py-2 font-bold text-[10px] uppercase tracking-widest outline-none focus:ring-1 focus:ring-emerald-500"
              >
                {LANGUAGES.map(l => <option key={l} value={l} className="bg-slate-900">{l}</option>)}
              </select>
            </div>
            
            <button 
              onClick={handleTranslate}
              disabled={isTranslating}
              className="btn-sleek-primary h-[54px] flex items-center gap-3 px-8 group shrink-0"
            >
              {isTranslating ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              )}
              SYNTHESIZE
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 h-[500px]">
             {/* Source Area */}
             <div className="flex flex-col gap-4">
              <div className="flex-1 sleek-card p-10 flex flex-col relative bg-slate-900/50">
                <textarea
                  className="flex-1 bg-transparent border-none focus:ring-0 text-3xl text-white placeholder:text-slate-800 resize-none font-light"
                  placeholder="Input sequence..."
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                />
                <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-800 text-slate-600">
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {sourceText.length} Nuclei
                  </span>
                  <button onClick={() => setSourceText('')} className="text-[10px] font-bold uppercase hover:text-brand transition-colors">Wipe Buffer</button>
                </div>
              </div>
            </div>

            {/* Target Area */}
            <div className="flex flex-col gap-4">
              <div className="flex-1 sleek-card p-10 bg-slate-950 text-white flex flex-col relative overflow-hidden border-slate-800">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div 
                      key={result.translatedText}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1 flex flex-col relative z-10"
                    >
                      <p className={cn(
                        "flex-1 text-3xl leading-relaxed font-light text-slate-100",
                        targetLang === 'Tibetan' && "tibetan-text text-4xl"
                      )}>
                        {result.translatedText}
                      </p>
                      
                      <div className="mt-8 p-6 bg-brand/5 rounded-2xl border border-brand/10">
                         <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Linguistic Context</p>
                         <p className="text-sm opacity-60 italic">{result.explanation}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-slate-800 italic border-2 border-dashed border-slate-900 rounded-3xl uppercase text-[10px] font-black tracking-widest">
                      {isTranslating ? "Mapping Semantic Vectors..." : "Await Input Sequence"}
                    </div>
                  )}
                </AnimatePresence>

                {result && (
                  <div className="flex gap-4 mt-6 pt-6 border-t border-white/5 relative z-10">
                    <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                      <Copy className="w-4 h-4 text-white/40" />
                    </button>
                    <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                      <Volume2 className="w-4 h-4 text-white/40" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-3 space-y-6">
           <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-600 px-2">Neural Cache</h4>
           <div className="space-y-4">
             {history.length > 0 ? history.map((h, i) => (
                <div key={i} className="sleek-card p-4 bg-slate-900/30 border-slate-800/50 hover:border-brand/40 transition-colors group cursor-help">
                   <p className="text-[9px] text-slate-600 uppercase font-bold mb-2 flex justify-between">
                     <span>{h.time}</span>
                     <History className="w-2 h-2" />
                   </p>
                   <p className="text-xs text-slate-400 truncate mb-1">{h.source}</p>
                   <p className="text-xs text-white font-medium truncate italic">{h.target}</p>
                </div>
             )) : (
               <div className="py-20 text-center border border-dashed border-slate-800 rounded-2xl text-[9px] text-slate-700 uppercase font-bold tracking-widest">
                 Buffer Empty
               </div>
             )}
           </div>

           <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950 to-slate-900 border border-emerald-500/10">
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Sync Node Activated</p>
              <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                Your linguistic data is being indexed for optimized real-time retrieval across distributed nodes.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}


