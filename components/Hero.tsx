import React from 'react';
import { ArrowRight, Star, CheckCircle } from 'lucide-react';
import { IMAGES } from '../imageConfig';

export const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 px-4 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50/50 -z-10 rounded-bl-[100px]"></div>
      
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse"></span>
            Nova Edição 2024
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] text-slate-900">
            O Segredo dos <br />
            <span className="text-gradient">Donuts Americanos</span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            Pare de desperdiçar ingredientes com receitas de internet. Aprenda a técnica exata da <strong>Massa Nuvem</strong> e crie donuts que vendem sozinhos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#comprar" className="inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/30 transform hover:-translate-y-1">
              Quero Aprender Agora
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="flex -space-x-3">
                <img src={IMAGES.avatar1} className="w-10 h-10 rounded-full border-2 border-white" alt="Aluno" />
                <img src={IMAGES.avatar2} className="w-10 h-10 rounded-full border-2 border-white" alt="Aluno" />
                <img src={IMAGES.avatar3} className="w-10 h-10 rounded-full border-2 border-white" alt="Aluno" />
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-400"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                <p className="font-bold text-slate-700">+1.200 Alunos</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-4 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500"/> Acesso Vitalício</div>
            <div className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500"/> Certificado Incluso</div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-400 to-purple-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>
          <img 
            src={IMAGES.hero} 
            alt="Donuts Empilhados" 
            className="relative z-10 w-full rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700"
          />
          {/* Floating Card */}
          <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 animate-float hidden md:block">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg"><span className="text-green-600 font-bold text-xl">R$</span></div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Lucro Médio/Dia</p>
                <p className="text-xl font-bold text-slate-900">R$ 350,00+</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};