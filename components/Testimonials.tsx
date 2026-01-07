import React from 'react';
import { Star, Quote } from 'lucide-react';
import { IMAGES } from '../imageConfig';

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-brand-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-16">Quem aplicou, aprovou</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Carla Dias", role: "Confeiteira", img: IMAGES.avatar1, text: "Eu já tinha comprado 3 cursos e nenhum ensinava a massa correta. Esse ebook salvou meu negócio!" },
            { name: "Pedro H.", role: "Empreendedor", img: IMAGES.avatar2, text: "Comecei na cozinha de casa. Hoje vendo 50 donuts todo fim de semana só no iFood." },
            { name: "Mariana Costa", role: "Iniciante", img: IMAGES.avatar3, text: "Nunca tinha feito pão na vida. A receita é infalível, fica muito fofinho." }
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm relative">
              <Quote className="absolute top-8 right-8 text-brand-100 w-12 h-12" />
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-600 mb-6 relative z-10 font-medium">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.img} className="w-12 h-12 rounded-full object-cover" alt={t.name} />
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-brand-500 uppercase font-bold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};