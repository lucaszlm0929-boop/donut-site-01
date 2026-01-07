import React from 'react';
import { IMAGES } from '../imageConfig';

export const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-brand-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3 space-y-6 z-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">Resultados de Alunos</h2>
            <p className="text-brand-200 text-lg">
              Isso é o que você será capaz de produzir em sua própria cozinha nas primeiras semanas.
            </p>
          </div>
          
          <div className="md:w-2/3 flex gap-4 overflow-x-auto pb-4 md:pb-0 snap-x">
            {IMAGES.gallery.map((img, i) => (
              <img 
                key={i} 
                src={img} 
                className="w-72 md:w-80 h-96 object-cover rounded-2xl flex-shrink-0 snap-center hover:opacity-90 transition-opacity border-4 border-white/10"
                alt="Galeria"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};