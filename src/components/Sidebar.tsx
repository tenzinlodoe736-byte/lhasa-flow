import React from 'react';
import { LayoutDashboard, BookOpen, Languages, Keyboard, GraduationCap } from 'lucide-react';
import { AppView } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const ITEMS: { id: AppView; label: string; icon: React.ReactNode }[] = [
  { id: 'typing', label: 'Typing Dojo', icon: <Keyboard className="w-5 h-5" /> },
  { id: 'dictionary', label: 'Dictionary', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'translator', label: 'Translator', icon: <Languages className="w-5 h-5" /> },
  { id: 'practice', label: 'Practice Hub', icon: <GraduationCap className="w-5 h-5" /> },
];

export function Sidebar({ currentView, setView }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-900/50 p-6 flex flex-col h-screen sticky top-0">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="text-xl font-bold text-white">ཧི</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-white uppercase">LhasaFlow</span>
      </div>

      <nav className="flex-1 space-y-2">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all relative group",
              currentView === item.id 
                ? "text-brand font-semibold bg-brand/10 border border-brand/20 shadow-sm" 
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            )}
          >
            <span className="relative z-10">{item.icon}</span>
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-slate-800/40 border border-indigo-500/10">
        <div className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest mb-1">Weekly Goal</div>
        <div className="text-sm text-slate-200 font-medium">45 WPM Accuracy</div>
        <div className="mt-3 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '65%' }}
            className="h-full bg-indigo-500"
          />
        </div>
      </div>
    </aside>
  );
}

