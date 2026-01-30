
import React from 'react';
import { QuizAttempt } from '../types';

interface CertificatesProps {
  attempts: QuizAttempt[];
}

const Certificates: React.FC<CertificatesProps> = ({ attempts }) => {
  const passingAttempts = attempts.filter(a => (a.score / a.totalQuestions) * 100 >= 70);

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Cofre de Certificados</h2>
        <p className="text-slate-500">Exiba seu selo de proficiência <span className="text-emerald-600 font-bold text-lg">BIMAAN</span>.</p>
      </header>

      {passingAttempts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {passingAttempts.map((attempt) => (
            <div key={attempt.id} className="bg-white p-3 rounded-[2.5rem] shadow-xl border border-slate-100 group">
              <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-blue-800 aspect-[1.4/1] rounded-[2.2rem] flex flex-col items-center justify-center text-center p-8 text-white relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-white/20 px-4 py-1.5 rounded-full text-[9px] font-black uppercase backdrop-blur-md flex items-center gap-2 border border-white/10">
                  <i className="fas fa-landmark text-yellow-400"></i>
                  Selo BIMAAN Brasil
                </div>
                
                <i className="fas fa-award text-5xl mb-4 text-yellow-400 drop-shadow-lg animate-pulse"></i>
                <h4 className="text-xl font-black mb-1">PRO EFICIÊNCIA FINANCEIRA</h4>
                <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">{attempt.category || 'Simulado IA'}</p>
                
                <div className="w-full h-px bg-white/20 mb-4"></div>
                
                <p className="text-sm font-medium italic mb-2 text-emerald-50">Desempenho Registrado</p>
                <p className="text-4xl font-black text-yellow-300">{(attempt.score / attempt.totalQuestions * 100).toFixed(0)}%</p>
                
                <div className="absolute bottom-6 flex justify-between w-full px-8 text-[9px] text-emerald-200 font-black tracking-widest opacity-80 uppercase">
                  <span>VALID: 2025</span>
                  <span>ID: {attempt.id.slice(0, 8)}</span>
                </div>
              </div>
              <div className="p-6 text-center">
                <button className="text-emerald-700 font-black text-sm flex items-center gap-2 mx-auto hover:text-emerald-900 transition-colors uppercase tracking-widest">
                  <i className="fas fa-cloud-download-alt"></i>
                  Certificado Digital
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 rounded-[3rem] p-20 text-center border-2 border-dashed border-emerald-100">
          <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <i className="fas fa-shield-alt text-3xl text-emerald-200"></i>
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-2">Desbloqueie sua Certificação</h3>
          <p className="text-slate-500 max-w-md mx-auto leading-relaxed">
            Atinja pelo menos <span className="text-emerald-600 font-bold">70%</span> em um simulado oficial para registrar sua conquista no BIMAAN.
          </p>
        </div>
      )}
    </div>
  );
};

export default Certificates;
