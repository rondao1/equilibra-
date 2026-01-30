
import React from 'react';
import { Summary, QuizAttempt } from '../types';

interface DashboardProps {
  summaries: Summary[];
  attempts: QuizAttempt[];
  onStartAnbima: (category: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ summaries, attempts, onStartAnbima }) => {
  const totalQuestions = attempts.reduce((acc, curr) => acc + curr.totalQuestions, 0);
  const totalScore = attempts.reduce((acc, curr) => acc + curr.score, 0);
  const avgAccuracy = attempts.length > 0 ? (totalScore / totalQuestions) * 100 : 0;

  return (
    <div className="space-y-10 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Painel de Especialista</h2>
          <p className="text-slate-500 text-lg">Seu caminho para a aprovação ANBIMA via <span className="text-emerald-600 font-bold">BIMAAN</span>.</p>
        </div>
        <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-yellow-400 shadow-lg">
            <i className="fas fa-landmark"></i>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Acurácia Geral</p>
            <p className="font-black text-slate-800">{avgAccuracy.toFixed(1)}%</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['CPA-10', 'CPA-20', 'CEA'].map((cat) => (
          <button
            key={cat}
            onClick={() => onStartAnbima(cat)}
            className="group relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-md hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden text-left"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 rounded-full group-hover:bg-emerald-600 transition-colors duration-500 opacity-30 group-hover:opacity-100"></div>
            <i className={`fas fa-award text-3xl mb-4 transition-colors duration-500 ${cat === 'CEA' ? 'text-yellow-500' : 'text-emerald-600'} group-hover:text-yellow-400 relative z-10`}></i>
            <h3 className="text-2xl font-black text-slate-800 group-hover:text-white transition-colors duration-500 relative z-10">{cat}</h3>
            <p className="text-slate-500 text-sm group-hover:text-emerald-50 transition-colors duration-500 relative z-10">Simulado Oficial 2025</p>
            <div className="mt-6 flex items-center gap-2 text-emerald-600 group-hover:text-yellow-400 font-bold text-xs uppercase relative z-10">
              Praticar agora <i className="fas fa-arrow-right"></i>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
          <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
            <i className="fas fa-history text-blue-700"></i>
            Últimas Atividades
          </h3>
          {attempts.length > 0 ? (
            <div className="space-y-4">
              {attempts.slice(-4).reverse().map((attempt) => {
                const perc = (attempt.score / attempt.totalQuestions) * 100;
                return (
                  <div key={attempt.id} className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors shadow-sm">
                    <div className="flex items-center gap-5">
                      <div className={`w-4 h-4 rounded-full ${perc >= 70 ? 'bg-emerald-500' : 'bg-red-500'} shadow-md`}></div>
                      <div>
                        <p className="font-bold text-slate-800 text-lg">
                          {attempt.quizType === 'anbima' ? `Simulado ${attempt.category}` : 'Revisão IA'}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">{new Date(attempt.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-black ${perc >= 70 ? 'text-emerald-600' : 'text-slate-600'}`}>{perc.toFixed(0)}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-300">
              <i className="fas fa-scroll text-6xl mb-4 opacity-10"></i>
              <p className="text-lg font-bold">Inicie sua jornada BIMAAN</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-blue-800 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden h-full flex flex-col justify-between">
            <div className="relative z-10">
              <span className="bg-yellow-400/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block text-yellow-300">Padrão Brasil</span>
              <h3 className="text-2xl font-black mb-4">Meta 70%+</h3>
              <p className="text-emerald-50 text-lg font-medium leading-relaxed mb-8">
                "No BIMAAN, focamos no histórico de 7 anos para garantir que você atinja a meta mínima exigida pela ANBIMA."
              </p>
            </div>
            <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase mb-2 text-yellow-400">Tópicos Salvos</p>
              <p className="text-3xl font-black">{summaries.length}</p>
            </div>
            <i className="fas fa-landmark absolute -bottom-10 -right-10 text-white/5 text-[15rem] pointer-events-none"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
