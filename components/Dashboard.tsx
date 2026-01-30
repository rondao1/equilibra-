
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
          <p className="text-slate-500 text-lg">Seu caminho para a aprovação ANBIMA via BIMAAN.</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-purple-100 flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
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
            className="group relative bg-white p-8 rounded-[2rem] border border-purple-50 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden text-left"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-50 rounded-full group-hover:bg-purple-600 transition-colors duration-500 opacity-20 group-hover:opacity-100"></div>
            <i className={`fas fa-award text-3xl mb-4 transition-colors duration-500 ${cat === 'CEA' ? 'text-amber-500' : 'text-purple-600'} group-hover:text-white relative z-10`}></i>
            <h3 className="text-2xl font-black text-slate-800 group-hover:text-white transition-colors duration-500 relative z-10">{cat}</h3>
            <p className="text-slate-500 text-sm group-hover:text-purple-100 transition-colors duration-500 relative z-10">Simulado Completo 2025</p>
            <div className="mt-6 flex items-center gap-2 text-purple-600 group-hover:text-white font-bold text-xs uppercase relative z-10">
              Começar agora <i className="fas fa-arrow-right"></i>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-purple-100 shadow-sm">
          <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
            <i className="fas fa-history text-purple-600"></i>
            Últimas Simulações
          </h3>
          {attempts.length > 0 ? (
            <div className="space-y-4">
              {attempts.slice(-4).reverse().map((attempt) => {
                const perc = (attempt.score / attempt.totalQuestions) * 100;
                return (
                  <div key={attempt.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-purple-200 transition-colors">
                    <div className="flex items-center gap-5">
                      <div className={`w-4 h-4 rounded-full ${perc >= 70 ? 'bg-green-500' : 'bg-orange-500'} shadow-[0_0_15px_rgba(34,197,94,0.3)]`}></div>
                      <div>
                        <p className="font-bold text-slate-800 text-lg">
                          {attempt.quizType === 'anbima' ? `Simulado ${attempt.category}` : 'Revisão Customizada'}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">{new Date(attempt.date).toLocaleDateString()} às {new Date(attempt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-black ${perc >= 70 ? 'text-green-600' : 'text-purple-600'}`}>{perc.toFixed(0)}%</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{attempt.score}/{attempt.totalQuestions} acertos</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-300">
              <i className="fas fa-scroll text-6xl mb-4 opacity-10"></i>
              <p className="text-lg font-bold">Nenhum exame realizado.</p>
              <p className="text-sm">Selecione uma certificação acima para começar.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-purple-700 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden h-full flex flex-col justify-between">
            <div className="relative z-10">
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Flash Insight BIMAAN</span>
              <h3 className="text-2xl font-black mb-4">Meta Anbima</h3>
              <p className="text-purple-100 text-lg font-medium leading-relaxed mb-8">
                "O exame CPA-20 exige 70% de acerto. Mantenha sua média acima de 80% nos simulados BIMAAN para garantir sua aprovação."
              </p>
            </div>
            <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase mb-2">Seus Resumos</p>
              <p className="text-3xl font-black">{summaries.length}</p>
              <p className="text-[10px] opacity-70">Arquivos processados por IA</p>
            </div>
            <i className="fas fa-landmark absolute -bottom-10 -right-10 text-white/5 text-[15rem] pointer-events-none"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
