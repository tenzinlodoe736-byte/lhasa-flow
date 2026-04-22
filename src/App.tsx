/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TypingPractice } from './components/TypingPractice';
import { DictionaryView } from './components/DictionaryView';
import { TranslatorView } from './components/TranslatorView';
import { PracticeHub } from './components/PracticeHub';
import { AppView } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('typing');

  const renderView = () => {
    switch (currentView) {
      case 'typing': return <TypingPractice />;
      case 'dictionary': return <DictionaryView />;
      case 'translator': return <TranslatorView />;
      case 'practice': return <PracticeHub />;
      default: return <TypingPractice />;
    }
  };

  return (
    <div className="flex bg-bg-deep min-h-screen text-slate-200 overflow-x-hidden">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 min-h-screen bg-slate-950/40">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/30 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-1">
              <div className="h-7 w-7 rounded-lg bg-emerald-500 flex items-center justify-center text-[10px] font-bold text-slate-950">EN</div>
              <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white border border-slate-950">BO</div>
            </div>
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">English <span className="mx-2 text-brand">→</span> Tibetan Standard</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Synchronized
            </div>
            <div className="h-8 w-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-black text-slate-400">TL</div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>

        <footer className="py-20 px-6 border-t border-slate-900 mt-20 text-center bg-slate-950">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
             <div className="w-16 h-1 bg-gradient-to-r from-transparent via-brand to-transparent mb-12 rounded-full opacity-50" />
             <p className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-600 mb-6">
               LhasaFlow Neural Engine v2.4.0
             </p>
             <p className="tibetan-text text-xl text-slate-500 font-medium hover:text-slate-300 transition-colors">
               བྱམས་དང་སྙིང་རྗེ་དང་བྱང་ཆུབ་ཀྱི་སེམས་ནི་འགྲོ་བའི་རྩ་བ་ཡིན།
             </p>
          </div>
        </footer>
      </main>
    </div>
  );
}


