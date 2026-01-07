import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 text-center md:text-left">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <h4 className="font-bold text-xl mb-4">Donut<span className="text-brand-600">Mastery</span></h4>
            <p className="text-slate-500 text-sm max-w-xs mx-auto md:mx-0">
              Transformando cozinhas comuns em fábricas de delícias americanas. O guia definitivo para iniciantes e profissionais.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-slate-900 mb-4">Legal</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-600">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-brand-600">Política de Privacidade</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-slate-900 mb-4">Contato</h5>
            <p className="text-sm text-slate-500">suporte@seusite.com</p>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2024 Donut Mastery. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};