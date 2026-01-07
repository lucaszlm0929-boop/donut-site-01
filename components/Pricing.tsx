import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="comprar" className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-center text-white relative shadow-2xl">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-[3rem] z-0 opacity-20 pointer-events-none">
             <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-500 rounded-full blur-[100px]"></div>
             <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-500 rounded-full blur-[100px]"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Comece sua produção hoje</h2>
            <p className="text-slate-300 text-lg mb-10 max-w-xl mx-auto">
              Tenha acesso vitalício ao método completo, receitas, planilhas e suporte.
            </p>

            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 max-w-lg mx-auto mb-10">
              <div className="flex justify-center items-baseline gap-2 mb-2">
                <span className="text-slate-400 text-lg line-through">R$ 97,00</span>
              </div>
              <div className="text-6xl font-bold text-white mb-2">R$ 27,90</div>
              <p className="text-brand-300 font-medium text-sm mb-8">Pagamento único e acesso imediato</p>
              
              <a 
                href="https://pay.hotmart.com/N103690808Q" 
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-xl py-4 rounded-xl transition-all shadow-lg hover:shadow-brand-500/40 hover:-translate-y-1"
              >
                QUERO COMPRAR AGORA
              </a>
              
              <p className="text-xs text-slate-400 mt-4 flex justify-center items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Compra 100% Segura via Hotmart
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-400" /> Receitas em PDF</span>
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-400" /> Planilha de Custos</span>
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-400" /> Suporte via Email</span>
            </div>
          </div>
        </div>

        <div id="garantia" className="mt-16 text-center max-w-2xl mx-auto">
          <ShieldCheck className="w-16 h-16 text-slate-900 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Garantia Incondicional de 7 Dias</h3>
          <p className="text-slate-600">
            Se você não gostar do conteúdo, nós devolvemos 100% do seu dinheiro. Sem perguntas, sem letras miúdas. O risco é todo nosso.
          </p>
        </div>
      </div>
    </section>
  );
};