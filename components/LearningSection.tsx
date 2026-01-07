
import React from 'react';
import { BookOpen, Droplets, Zap, ChefHat, Palette, Banknote, Star } from 'lucide-react';
import { IMAGES } from '../imageConfig';

const steps = [
  {
    icon: <Zap className="w-5 h-5" />,
    image: IMAGES.modules.massa,
    title: "Massa Nuvem",
    description: "A técnica americana original para uma massa leve, aerada e que derrete na boca."
  },
  {
    icon: <Droplets className="w-5 h-5" />,
    image: IMAGES.modules.glace,
    title: "Glacês Reais",
    description: "Coberturas brilhantes que secam rápido e mantêm a estética por horas."
  },
  {
    icon: <ChefHat className="w-5 h-5" />,
    image: IMAGES.modules.recheio,
    title: "Recheios Infalíveis",
    description: "Como injetar sabor sem comprometer a estrutura do donut."
  },
  {
    icon: <Palette className="w-5 h-5" />,
    image: IMAGES.modules.estetica,
    title: "Estética Instagram",
    description: "Decorações modernas que vendem sozinhas apenas pela foto."
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    image: IMAGES.modules.financeiro,
    title: "Ficha de Lucro",
    description: "Planilha de precificação para garantir que você ganhe dinheiro de verdade."
  },
  {
    icon: <Banknote className="w-5 h-5" />,
    image: IMAGES.modules.marketing,
    title: "Vendas e Marketing",
    description: "Como estruturar seu delivery do zero e conquistar seus primeiros clientes."
  }
];

export const LearningSection: React.FC = () => {
  return (
    <section id="aprender" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block px-4 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">Currículo do Curso</div>
          <h2 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight">O que preparamos para você</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            Um currículo desenhado para transformar qualquer iniciante em um especialista em donuts artesanais.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative bg-slate-50 rounded-[2.5rem] p-8 hover:bg-white hover:shadow-premium transition-all duration-500 border border-transparent hover:border-pink-100">
              <div className="relative mb-8 aspect-video rounded-3xl overflow-hidden shadow-sm">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 p-3 bg-white/90 glass rounded-2xl text-pink-600 shadow-sm">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-pink-600 transition-colors">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {step.description}
              </p>
              
              <div className="mt-6 flex items-center space-x-2 text-xs font-bold text-pink-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                <span>Ver detalhes do módulo</span>
                <Star className="w-3 h-3 fill-current" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
