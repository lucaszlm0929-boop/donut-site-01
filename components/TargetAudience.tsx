
import React from 'react';
import { UserCheck, Home, Briefcase, Heart } from 'lucide-react';

const audiences = [
  {
    icon: <Home className="w-8 h-8 text-pink-500" />,
    title: "Apaixonados por Cozinha",
    description: "Para quem quer fazer o melhor lanche da tarde para a família e amigos com receitas que realmente funcionam."
  },
  {
    icon: <Briefcase className="w-8 h-8 text-pink-500" />,
    title: "Empreendedores",
    description: "Para quem deseja iniciar um negócio lucrativo de delivery de donuts artesanais com baixo investimento inicial."
  },
  {
    icon: <UserCheck className="w-8 h-8 text-pink-500" />,
    title: "Confeiteiros de Ofício",
    description: "Para profissionais que querem diversificar o cardápio e dominar a técnica americana de donuts fermentados."
  },
  {
    icon: <Heart className="w-8 h-8 text-pink-500" />,
    title: "Amantes de Doces",
    description: "Para quem não se contenta com donuts de padaria e quer aquela textura aerada e sabor autêntico das franquias."
  }
];

export const TargetAudience: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-6">Para quem é este Ebook?</h2>
          <div className="w-24 h-1 bg-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((item, idx) => (
            <div key={idx} className="flex p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow items-start space-x-6">
              <div className="shrink-0 p-4 bg-white rounded-2xl shadow-sm text-pink-500">
                {item.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
