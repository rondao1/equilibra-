
import React, { useState } from 'react';
import { Question, Summary, AnbimaCategory } from '../types';
import { generateQuestionsFromSummaries, generateAnbimaQuestions } from '../services/geminiService';

interface QuizEngineProps {
  summaries: Summary[];
  onFinish: (score: number, total: number, questions: Question[], userAnswers: Record<string, string>, type: 'custom' | 'anbima', category?: string) => void;
}

const QuizEngine: React.FC<QuizEngineProps> = ({ summaries, onFinish }) => {
  const [step, setStep] = useState<'setup' | 'loading' | 'active'>('setup');
  const [quizType, setQuizType] = useState<'custom' | 'anbima'>('anbima');
  const [anbimaCategory, setAnbimaCategory] = useState<AnbimaCategory>('CPA-20');
  const [numQuestions, setNumQuestions] = useState(10);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isAnswered, setIsAnswered] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  const questionOptions = [5, 10, 20, 30, 40, 50];

  const startQuiz = async () => {
    setStep('loading');
    setLoadingMessage(quizType === 'anbima' 
      ? `Acessando base de dados ANBIMA ${anbimaCategory} 2025...` 
      : 'Sincronizando seus resumos com a IA...');
    
    try {
      let qs: Question[] = [];
      if (quizType === 'anbima') {
        qs = await generateAnbimaQuestions(anbimaCategory, numQuestions);
      } else {
        if (summaries.length === 0) {
          alert("Adicione resumos primeiro para usar este modo!");
          setStep('setup');
          return;
        }
        qs = await generateQuestionsFromSummaries(summaries, numQuestions);
      }
      setQuestions(qs);
      setStep('active');
    } catch (err) {
      alert("Erro ao gerar simulado. Verifique sua conexão ou chave de API.");
      setStep('setup');
    }
  };

  const handleAnswer = (optionKey: string) => {
    if (isAnswered) return;
    setUserAnswers(prev => ({ ...prev, [questions[currentIdx].id]: optionKey }));
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setIsAnswered(false);
    } else {
      const score = questions.reduce((acc, q) => {
        return acc + (userAnswers[q.id] === q.correctAnswer ? 1 : 0);
      }, 0);
      onFinish(score, questions.length, questions, userAnswers, quizType, quizType === 'anbima' ? anbimaCategory : undefined);
    }
  };

  if (step === 'setup') {
    return (
      <div className="max-w-3xl mx-auto py-8 animate-fadeIn">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Novo Desafio <span className="text-emerald-600">BIMAAN</span></h2>
          <p className="text-slate-500 text-lg">Prepare-se para o mercado com simulados de alta fidelidade.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <button
            onClick={() => setQuizType('anbima')}
            className={`p-6 rounded-3xl border-2 text-left transition-all ${
              quizType === 'anbima' ? 'border-emerald-600 bg-emerald-50 ring-4 ring-emerald-50' : 'border-slate-100 hover:border-emerald-200'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${quizType === 'anbima' ? 'bg-emerald-600 text-yellow-300' : 'bg-slate-100 text-slate-400'}`}>
              <i className="fas fa-university text-xl"></i>
            </div>
            <h3 className="font-bold text-xl text-slate-800 mb-1">Certificação Oficial</h3>
            <p className="text-sm text-slate-500">Histórico real dos últimos 7 anos.</p>
          </button>

          <button
            onClick={() => setQuizType('custom')}
            className={`p-6 rounded-3xl border-2 text-left transition-all ${
              quizType === 'custom' ? 'border-blue-600 bg-blue-50 ring-4 ring-blue-50' : 'border-slate-100 hover:border-blue-200'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${quizType === 'custom' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
              <i className="fas fa-brain text-xl"></i>
            </div>
            <h3 className="font-bold text-xl text-slate-800 mb-1">Meus Tópicos</h3>
            <p className="text-sm text-slate-500">Simulado gerado a partir de seus resumos.</p>
          </button>
        </div>

        {quizType === 'anbima' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-10 animate-slideDown">
            <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-widest">Categoria ANBIMA</label>
            <div className="grid grid-cols-3 gap-4">
              {['CPA-10', 'CPA-20', 'CEA'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAnbimaCategory(cat as AnbimaCategory)}
                  className={`py-4 rounded-2xl font-black text-lg transition-all border-2 ${
                    anbimaCategory === cat ? 'bg-emerald-600 border-emerald-600 text-yellow-300 shadow-lg shadow-emerald-100' : 'bg-slate-50 border-transparent text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-10">
          <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-widest">Número de Questões</label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {questionOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setNumQuestions(opt)}
                className={`py-3 rounded-xl font-bold transition-all border-2 ${
                  numQuestions === opt ? 'bg-blue-700 border-blue-700 text-white shadow-md' : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="w-full bg-gradient-to-r from-emerald-600 to-blue-700 text-white py-5 rounded-2xl font-black text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          Iniciar Simulado <span className="text-yellow-400">BIMAAN</span>
          <i className="fas fa-play-circle"></i>
        </button>
      </div>
    );
  }

  if (step === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center py-40 animate-pulse text-center">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Processando Inteligência BIMAAN</h3>
        <p className="text-slate-500 max-w-sm">{loadingMessage}</p>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const userAns = userAnswers[currentQ.id];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn pb-20">
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-wider">
            {quizType === 'anbima' ? `ANBIMA ${anbimaCategory}` : 'MEU ESTUDO'}
          </div>
          <h3 className="font-bold text-slate-600">Questão {currentIdx + 1}/{questions.length}</h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-40 bg-slate-100 h-3 rounded-full overflow-hidden flex">
            <div className="bg-gradient-to-r from-emerald-500 via-yellow-400 to-blue-600 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-50 mb-8 relative">
        <h2 className="text-2xl font-bold text-slate-800 mb-10 leading-relaxed">
          {currentQ.question}
        </h2>

        <div className="space-y-4">
          {(Object.entries(currentQ.options) as [keyof typeof currentQ.options, string][]).map(([key, value]) => {
            const isSelected = userAns === key;
            const isCorrect = key === currentQ.correctAnswer;
            
            let btnClass = 'border-slate-100 hover:border-emerald-300 text-slate-700 hover:bg-emerald-50/20';
            if (isAnswered) {
              if (isCorrect) btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-100 shadow-inner shadow-emerald-50';
              else if (isSelected) btnClass = 'bg-red-50 border-red-500 text-red-800 ring-2 ring-red-100';
              else btnClass = 'opacity-50 grayscale border-slate-100';
            } else if (isSelected) {
              btnClass = 'bg-blue-50 border-blue-600 text-blue-800 ring-2 ring-blue-100';
            }

            return (
              <button
                key={key}
                disabled={isAnswered}
                onClick={() => handleAnswer(key)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center gap-5 ${btnClass}`}
              >
                <span className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl font-black ${
                  isSelected || (isAnswered && isCorrect) ? 'bg-current text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {key}
                </span>
                <span className="text-lg font-semibold">{value}</span>
                {isAnswered && isCorrect && <i className="fas fa-check-circle ml-auto text-emerald-600 text-xl"></i>}
                {isAnswered && isSelected && !isCorrect && <i className="fas fa-times-circle ml-auto text-red-500 text-xl"></i>}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-10 p-8 bg-blue-50/30 rounded-3xl border border-blue-100/50 animate-slideUp">
            <h4 className="font-black text-blue-800 mb-3 flex items-center gap-2 uppercase tracking-tighter text-sm">
              <i className="fas fa-balance-scale text-blue-600"></i>
              Base Legal e Fundamentação
            </h4>
            <p className="text-slate-700 leading-relaxed text-lg italic">{currentQ.explanation}</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center px-4">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <i className="fas fa-landmark text-emerald-600"></i>
          BIMAAN 2025
        </p>
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className={`px-12 py-5 rounded-2xl font-black text-xl flex items-center gap-3 transition-all ${
            isAnswered 
            ? 'bg-emerald-600 text-yellow-300 shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-95' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {currentIdx === questions.length - 1 ? 'Concluir' : 'Próxima'}
          <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default QuizEngine;
