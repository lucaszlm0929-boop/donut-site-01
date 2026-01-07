import React from 'react';
import { BookOpen, ChefHat, DollarSign } from 'lucide-react';
import { IMAGES } from '../imageConfig';

export const Features: React.FC = () => {
  return (
    <section id="aprender" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Currículo Profissional</h2>
          <p className="text-slate-600 text-lg">Não é só receita. É um método passo a passo para você sair do zero e se tornar referência na sua cidade.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group rounded-3xl overflow-hidden bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-slate-100">
            <div className="h-48 overflow-hidden">
              <img src={IMAGES.modules.massa} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Massa" />
            </div>
            <div className="p-8">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600 mb-6">
                <ChefHat className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">A Massa Perfeita</h3>
              <p className="text-slate-500">Domine a fermentação e o ponto exato para conseguir o anel branco (white ring) característico dos donuts originais.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group rounded-3xl overflow-hidden bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-slate-100">
            <div className="h-48 overflow-hidden">
              <img src={IMAGES.modules.decoracao} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Decoração" />
            </div>
            <div className="p-8">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Decoração & Glacês</h3>
              <p className="text-slate-500">Aprenda a fazer coberturas brilhantes que não derretem e decorações que vendem pela foto no Instagram.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group rounded-3xl overflow-hidden bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-slate-100">
            <div className="h-48 overflow-hidden">
              <img src={IMAGES.modules.vendas} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Vendas" />
            </div>
            <div className="p-8">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Precificação e Vendas</h3>
              <p className="text-slate-500">Planilhas e estratégias para calcular seu lucro real e como vender por delivery sem ter loja física.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};