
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
          <h2 className="text-3xl font-bold text-slate-800">Meus Resumos</h2>
          <p className="text-slate-500">Crie resumos para que a IA gere seus simulados.</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all flex items-center gap-2"
        >
          <i className={`fas ${showAdd ? 'fa-times' : 'fa-plus'}`}></i>
          {showAdd ? 'Cancelar' : 'Novo Resumo'}
        </button>
      </header>

      {showAdd && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border-2 border-purple-100 shadow-xl space-y-4 animate-slideDown">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Título do Assunto</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Revolução Francesa, Fotossíntese, Cálculo I"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Conteúdo do Resumo</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Digite ou cole aqui o conteúdo que você quer estudar..."
              rows={8}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-md"
          >
            Salvar e Processar com IA
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {summaries.length > 0 ? (
          summaries.map((summary) => (
            <div key={summary.id} className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-800 line-clamp-1">{summary.title}</h3>
                <button
                  onClick={() => onDeleteSummary(summary.id)}
                  className="text-slate-300 hover:text-red-500 p-2 transition-colors"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
              <p className="text-slate-500 text-sm line-clamp-4 mb-4 leading-relaxed">
                {summary.content}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-xs text-slate-400">Criado em {new Date(summary.createdAt).toLocaleDateString()}</span>
                <span className="bg-purple-50 text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Pronto para Simulado</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mb-4">
              <i className="fas fa-book-open text-3xl"></i>
            </div>
            <p className="text-xl font-medium">Nenhum resumo encontrado.</p>
            <p className="text-sm">Comece adicionando seu primeiro tópico de estudos.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryManager;
