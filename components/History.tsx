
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
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Histórico de Estudos</h2>
          <p className="text-slate-500">Acompanhe sua performance em relação à meta de 70%.</p>
        </div>
      </header>

      {/* Sub-tabs */}
      <div className="flex p-1 bg-slate-200/50 rounded-2xl w-full md:w-fit">
        <button
          onClick={() => setActiveSubTab('anbima')}
          className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
            activeSubTab === 'anbima' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Simulados Oficiais (ANBIMA)
        </button>
        <button
          onClick={() => setActiveSubTab('custom')}
          className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
            activeSubTab === 'custom' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Simulados de Resumos
        </button>
      </div>

      {filteredAttempts.length > 0 ? (
        <div className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-xl">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-5">Data e Horário</th>
                <th className="px-6 py-5">Certificação / Tipo</th>
                <th className="px-6 py-5">Acertos</th>
                <th className="px-6 py-5">Desempenho</th>
                <th className="px-6 py-5 text-center">Status (Min. 70%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAttempts.slice().reverse().map((attempt) => {
                const percentage = (attempt.score / attempt.totalQuestions) * 100;
                const isApproved = percentage >= 70;
                return (
                  <tr key={attempt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-800">{new Date(attempt.date).toLocaleDateString()}</p>
                      <p className="text-xs text-slate-400 font-medium">{new Date(attempt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1">
                        <span className="font-black text-slate-700">
                          {attempt.quizType === 'anbima' ? attempt.category : 'Customizado'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">
                          {attempt.totalQuestions} Questões
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-bold text-slate-700">{attempt.score} <span className="text-slate-300">/</span> {attempt.totalQuestions}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${isApproved ? 'bg-green-500' : 'bg-red-500'}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className={`font-black ${isApproved ? 'text-green-600' : 'text-red-600'}`}>{percentage.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-tight ${
                        isApproved 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-red-100 text-red-700 border border-red-200'
                      }`}>
                        <i className={`fas ${isApproved ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                        {isApproved ? 'APROVADO' : 'REPROVADO'}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] p-24 border border-slate-100 text-center flex flex-col items-center justify-center">
           <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
             <i className="fas fa-landmark text-4xl text-slate-200"></i>
           </div>
           <p className="text-xl font-black text-slate-800 mb-2">Sem histórico BIMAAN nesta categoria</p>
           <p className="text-slate-400 max-w-sm">
             Você ainda não realizou simulados do tipo <span className="font-bold text-purple-600">{activeSubTab === 'anbima' ? 'Oficial ANBIMA' : 'Resumos Personalizados'}</span>.
           </p>
        </div>
      )}
    </div>
  );
};

export default History;
