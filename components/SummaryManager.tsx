
import React, { useState } from 'react';
import { Summary } from '../types';

interface SummaryManagerProps {
  summaries: Summary[];
  onAddSummary: (title: string, content: string) => void;
  onDeleteSummary: (id: string) => void;
}

const SummaryManager: React.FC<SummaryManagerProps> = ({ summaries, onAddSummary, onDeleteSummary }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onAddSummary(title, content);
      setTitle('');
      setContent('');
      setShowAdd(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Biblioteca de Tópicos</h2>
          <p className="text-slate-500">Alimente a IA com seus próprios materiais de estudo.</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-emerald-600 text-yellow-300 px-6 py-3 rounded-2xl font-black shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2 active:scale-95"
        >
          <i className={`fas ${showAdd ? 'fa-times' : 'fa-plus'}`}></i>
          {showAdd ? 'Fechar' : 'Novo Resumo'}
        </button>
      </header>

      {showAdd && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-4 animate-slideDown">
          <div>
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">Assunto Financeiro</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Resolução CVM 175, Derivativos, Mercado de Capitais..."
              className="w-full px-5 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-50/50"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">Conteúdo Detalhado</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Insira as notas importantes que você quer que a IA aprenda..."
              rows={8}
              className="w-full px-5 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none bg-slate-50/50"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-800 transition-all shadow-md active:scale-[0.99]"
          >
            Processar com IA BIMAAN
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {summaries.length > 0 ? (
          summaries.map((summary) => (
            <div key={summary.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-600"></div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-800 line-clamp-1">{summary.title}</h3>
                <button
                  onClick={() => onDeleteSummary(summary.id)}
                  className="text-slate-300 hover:text-red-500 p-2 transition-colors"
                >
                  <i className="fas fa-trash-alt text-xs"></i>
                </button>
              </div>
              <p className="text-slate-500 text-sm line-clamp-3 mb-6 leading-relaxed">
                {summary.content}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{new Date(summary.createdAt).toLocaleDateString()}</span>
                <span className="text-blue-700 text-[10px] font-black px-3 py-1 bg-blue-50 rounded-full uppercase tracking-tighter">Sincronizado</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col items-center justify-center text-slate-300">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
              <i className="fas fa-book-reader text-3xl"></i>
            </div>
            <p className="text-lg font-bold">Biblioteca vazia</p>
            <p className="text-sm">Adicione resumos para gerar simulados personalizados.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryManager;
