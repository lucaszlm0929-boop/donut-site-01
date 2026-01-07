
import React, { useState } from 'react';
import { Wand2, Loader2, Sparkles, Send } from 'lucide-react';
import { generateFlavorIdeas } from '../geminiService';

export const GeminiFlavors: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    const flavors = await generateFlavorIdeas(input);
    setResult(flavors);
    setLoading(false);
  };

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-pink-600/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-12">
          <div className="inline-flex items-center space-x-2 text-pink-400 font-black uppercase tracking-[0.3em] text-[10px] mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Inteligência Artificial</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white">Criatividade sem Limites</h2>
          <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Diga um ingrediente e nossa <span className="text-white font-bold italic">IA Confeiteira</span> criará combinações exclusivas para seu cardápio.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl">
          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 mb-10">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: Pistache, Nutella, Frutas Vermelhas..."
              className="flex-1 px-8 py-5 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-pink-500/50 transition-all font-bold text-lg"
            />
            <button 
              disabled={loading}
              className="px-10 py-5 bg-pink-600 text-white font-black rounded-2xl hover:bg-pink-700 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl shadow-pink-500/20"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
              <span>GERAR SABORES</span>
            </button>
          </form>

          {result ? (
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-white/10 animate-fade-in">
                <p className="text-slate-300 leading-relaxed text-lg whitespace-pre-line font-medium italic">
                  {result}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 opacity-30">
              <Send className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs italic">Aguardando sua sugestão...</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
