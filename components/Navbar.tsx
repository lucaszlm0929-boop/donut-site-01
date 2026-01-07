import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4 pointer-events-none">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md shadow-sm border border-white/50 rounded-2xl px-6 py-3 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">D</div>
          <span className="font-bold text-slate-800 tracking-tight">Donut<span className="text-brand-600">Mastery</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
          <a href="#aprender" className="hover:text-brand-600 transition-colors">O que aprender</a>
          <a href="#depoimentos" className="hover:text-brand-600 transition-colors">Depoimentos</a>
          <a href="#garantia" className="hover:text-brand-600 transition-colors">Garantia</a>
        </div>

        <a 
          href="#comprar" 
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-lg shadow-slate-900/20"
        >
          Baixar Ebook
        </a>
      </div>
    </nav>
  );
};