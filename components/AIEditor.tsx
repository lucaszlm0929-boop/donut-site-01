
import React, { useState, useRef } from 'react';
import { Sparkles, Upload, Loader2, Wand2, Download } from 'lucide-react';
import { editDonutImage } from '../geminiService';

export const AIEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImage(base64String);
        setResult(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    try {
      const editedImage = await editDonutImage(image, prompt);
      setResult(editedImage);
      // Update the base image for sequential edits
      setImage(editedImage.split(',')[1]);
    } catch (error) {
      alert("Houve um erro ao editar sua imagem. Tente um prompt mais simples!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span>Exclusivo para Alunos</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900">Laboratório Gourmet IA</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Visualize suas criações antes mesmo de ligar o forno. Envie uma foto e deixe nossa IA confeiteira decorar para você.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-inner">
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-widest">1. Escolha sua Base</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group relative cursor-pointer aspect-video bg-white rounded-3xl border-2 border-dashed border-slate-200 hover:border-pink-400 hover:bg-pink-50 transition-all flex flex-col items-center justify-center overflow-hidden"
              >
                {result ? (
                  <img src={result} className="w-full h-full object-cover" alt="Preview Donut" />
                ) : (
                  <>
                    <div className="p-4 bg-slate-100 rounded-full group-hover:bg-pink-100 group-hover:text-pink-600 transition-colors">
                      <Upload className="w-8 h-8 text-slate-400 group-hover:text-pink-500" />
                    </div>
                    <span className="mt-4 text-slate-500 font-medium">Clique para enviar uma foto</span>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-widest">2. O que deseja mudar?</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: 'Mude a cobertura para chocolate rosa e adicione granulado de estrela'"
                className="w-full h-32 px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-pink-500 outline-none transition-all resize-none font-medium text-slate-700"
              />
            </div>

            <button 
              onClick={handleEdit}
              disabled={loading || !image || !prompt}
              className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>DECORANDO...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-6 h-6 text-pink-500" />
                  <span>APLICAR TRANSFORMAÇÃO</span>
                </>
              )}
            </button>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-pink-500/10 rounded-[3rem] blur-2xl -z-10 group-hover:bg-pink-500/20 transition-all"></div>
            <div className="bg-white p-4 rounded-[3rem] shadow-2xl border border-slate-100 h-full">
              <div className="aspect-[4/5] bg-slate-100 rounded-[2.5rem] overflow-hidden relative">
                {result ? (
                  <>
                    <img src={result} className="w-full h-full object-cover" alt="Resultado da IA" />
                    <a 
                      href={result} 
                      download="meu-donut-decorado.png"
                      className="absolute bottom-6 right-6 p-4 bg-white/90 backdrop-blur shadow-lg rounded-2xl text-slate-900 hover:bg-pink-600 hover:text-white transition-all"
                    >
                      <Download className="w-6 h-6" />
                    </a>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                    <Wand2 className="w-16 h-16 opacity-20" />
                    <p className="font-medium">O resultado aparecerá aqui</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
