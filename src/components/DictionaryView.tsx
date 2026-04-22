import React, { useState } from 'react';
import { Search, Info, ExternalLink, Hash, History } from 'lucide-react';
import { defineWord } from '../services/gemini';
import { WordDefinition } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export function DictionaryView() {
  const [query, setQuery] = useState('');
  const [definition, setDefinition] = useState<WordDefinition | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<string[]>(['བཀྲ་ཤིས་', 'བྱམས་པ་', 'སྙིང་རྗེ་']);

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    e?.preventDefault();
    const targetQuery = customQuery || query;
    if (!targetQuery.trim()) return;

    setIsLoading(true);
    try {
      const result = await defineWord(targetQuery);
      setDefinition(result);
      if (!history.includes(result.word)) {
        setHistory(prev => [result.word, ...prev.slice(0, 9)]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex gap-12">
        <div className="flex-1">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Lexicon Explorer</h2>
            <p className="text-slate-500">
              Deep semantic linguistic analysis and terminology mapping.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mb-12">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search repository..."
                className="w-full h-16 pl-14 pr-6 bg-slate-900 border-2 border-slate-800 rounded-2xl focus:border-brand focus:ring-0 transition-all text-xl text-white placeholder:text-slate-600"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-brand transition-colors" />
              <button 
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand text-white py-2 px-6 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-indigo-500 transition-colors"
              >
                Query
              </button>
            </div>
          </form>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center text-slate-600 gap-4"
              >
                <div className="w-12 h-12 border-4 border-slate-800 border-t-brand rounded-full animate-spin" />
                <p className="text-[10px] font-bold uppercase tracking-[0.3em]">AI Synthesis Pipeline Active</p>
              </motion.div>
            ) : definition ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sleek-card overflow-hidden"
              >
                <div className="p-10 border-b border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="tibetan-text text-6xl mb-4 text-white">{definition.word}</h3>
                      <div className="flex gap-4 items-center">
                         <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                          {definition.partOfSpeech}
                        </span>
                        <span className="text-slate-500 font-mono text-sm tracking-tighter">
                          /{definition.phonetic}/
                        </span>
                      </div>
                    </div>
                    <button className="p-2 border border-slate-800 rounded-lg hover:bg-slate-800 transition-colors">
                      <ExternalLink className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                  
                  <div className="prose prose-invert max-w-none">
                    <p className="text-xl text-slate-300 leading-relaxed">
                      {definition.definition}
                    </p>
                  </div>
                </div>

                <div className="p-10 grid grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800">
                      <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">
                        <Hash className="w-3 h-3" /> Core Etymology
                      </h4>
                      <p className="text-sm text-slate-400 leading-relaxed italic">
                        {definition.etymology || "Etymology data is currently being indexed."}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800">
                      <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">
                        <Info className="w-3 h-3" /> Practice Context
                      </h4>
                      <p className="text-sm text-slate-200 p-4 bg-slate-900/50 rounded-xl border border-slate-800 italic">
                        "{definition.example}"
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                         {definition.synonyms.map((s, i) => (
                           <span key={i} className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded cursor-pointer hover:text-brand transition-colors">
                             {s}
                           </span>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl">
                <p className="text-slate-600 text-sm italic">Await repository query input.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-72 space-y-10">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center justify-between px-2">
              Recent Queries <History className="w-3 h-3" />
            </h4>
            <div className="space-y-2">
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => { setQuery(h); handleSearch(undefined, h); }}
                  className="w-full text-left p-4 rounded-xl border border-slate-800 bg-slate-900 hover:border-brand transition-colors group flex justify-between items-center"
                >
                  <span className="tibetan-text text-lg text-slate-400 group-hover:text-white transition-colors">{h}</span>
                  <span className="text-brand opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-3xl text-white">
            <h4 className="text-xs font-bold uppercase tracking-widest mb-3 text-indigo-400">Knowledge Sync</h4>
            <p className="text-[11px] leading-relaxed text-slate-400 mb-4">
              Real-time semantic indexing using neural linguistic mapping. All records are updated via cloud oracle.
            </p>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
               <motion.div className="h-full bg-brand shadow-[0_0_8px_var(--color-brand)]" animate={{ width: ['0%', '100%'] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

