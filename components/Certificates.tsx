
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
        <h2 className="text-3xl font-bold text-slate-800">Conquistas e Certificados</h2>
        <p className="text-slate-500">Sua dedicação recompensada com selos de excelência.</p>
      </header>

      {passingAttempts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {passingAttempts.map((attempt) => (
            <div key={attempt.id} className="bg-white p-2 rounded-[2rem] shadow-2xl border border-purple-50 overflow-hidden group">
              <div className="bg-purple-700 aspect-[1.4/1] rounded-[1.8rem] flex flex-col items-center justify-center text-center p-8 text-white relative">
                <div className="absolute top-4 right-4 bg-white/20 px-4 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-sm flex items-center gap-1">
                  <i className="fas fa-landmark text-[8px]"></i>
                  Verified by BIMAAN
                </div>
                
                <i className="fas fa-award text-5xl mb-4 text-amber-400 animate-bounce"></i>
                <h4 className="text-xl font-bold mb-1">Certificado de Excelência</h4>
                <p className="text-purple-200 text-xs uppercase tracking-widest mb-4">Simulado {attempt.category || 'Custom'} de {attempt.totalQuestions} questões</p>
                
                <div className="w-full h-px bg-white/20 mb-4"></div>
                
                <p className="text-sm font-medium italic mb-2">Pela conquista de</p>
                <p className="text-3xl font-black text-amber-300">{(attempt.score / attempt.totalQuestions * 100).toFixed(0)}% DE ACERTO</p>
                
                <div className="absolute bottom-6 flex justify-between w-full px-8 text-[10px] text-purple-300 font-bold uppercase">
                  <span>ID: {attempt.id.slice(0, 8)}</span>
                  <span>{new Date(attempt.date).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="p-6 text-center">
                <button className="text-purple-600 font-bold flex items-center gap-2 mx-auto hover:text-purple-800 transition-colors">
                  <i className="fas fa-download"></i>
                  Baixar Certificado Digital
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-purple-100">
          <div className="bg-purple-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-lock text-3xl text-purple-300"></i>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Nenhum certificado disponível</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Você precisa atingir pelo menos 70% de acerto em um simulado oficial para desbloquear seu primeiro certificado de estudos BIMAAN.
          </p>
          <button className="mt-8 bg-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700">
            Fazer um Simulado Agora
          </button>
        </div>
      )}
    </div>
  );
};

export default Certificates;
