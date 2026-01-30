
import React, { useState } from 'react';
import { QuizAttempt } from '../types';

interface HistoryProps {
  attempts: QuizAttempt[];
}

const History: React.FC<HistoryProps> = ({ attempts }) => {
  const [activeSubTab, setActiveSubTab] = useState<'anbima' | 'custom'>('anbima');

  const filteredAttempts = attempts.filter(a => a.quizType === activeSubTab);

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Evolução do Candidato</h2>
          <p className="text-slate-500">Mantenha seu desempenho acima de <span className="text-emerald-600 font-bold">70%</span>.</p>
        </div>
      </header>

      {/* Sub-tabs */}
      <div className="flex p-1.5 bg-slate-100 rounded-2xl w-full md:w-fit">
        <button
          onClick={() => setActiveSubTab('anbima')}
          className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
            activeSubTab === 'anbima' ? 'bg-white text-emerald-700 shadow-md' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Exames Oficiais
        </button>
        <button
          onClick={() => setActiveSubTab('custom')}
          className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
            activeSubTab === 'custom' ? 'bg-white text-blue-700 shadow-md' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Treinos de Resumo
        </button>
      </div>

      {filteredAttempts.length > 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-5">Realização</th>
                <th className="px-6 py-5">Selo / Tipo</th>
                <th className="px-6 py-5">Acertos</th>
                <th className="px-6 py-5">Progresso</th>
                <th className="px-6 py-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAttempts.slice().reverse().map((attempt) => {
                const percentage = (attempt.score / attempt.totalQuestions) * 100;
                const isApproved = percentage >= 70;
                return (
                  <tr key={attempt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-800">{new Date(attempt.date).toLocaleDateString()}</p>
                      <p className="text-[10px] text-slate-400 font-bold">{new Date(attempt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest border ${
                        attempt.quizType === 'anbima' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-blue-50 border-blue-100 text-blue-700'
                      }`}>
                        {attempt.quizType === 'anbima' ? attempt.category : 'IA TRAIN'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-black text-slate-700 text-lg">{attempt.score}<span className="text-slate-300 font-medium">/{attempt.totalQuestions}</span></span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${isApproved ? 'bg-emerald-500' : 'bg-red-500'}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className={`font-black ${isApproved ? 'text-emerald-600' : 'text-red-600'}`}>{percentage.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest ${
                        isApproved 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-red-100 text-red-800'
                      }`}>
                        {isApproved ? 'APROVADO' : 'REVISAR'}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-slate-50 rounded-[2.5rem] p-24 border border-slate-100 text-center flex flex-col items-center justify-center">
           <i className="fas fa-landmark text-4xl text-slate-200 mb-6"></i>
           <p className="text-xl font-black text-slate-800">Sem histórico BIMAAN</p>
           <p className="text-slate-400">Complete seu primeiro simulado para ver seu progresso aqui.</p>
        </div>
      )}
    </div>
  );
};

export default History;
