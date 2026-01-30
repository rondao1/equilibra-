
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SummaryManager from './components/SummaryManager';
import QuizEngine from './components/QuizEngine';
import History from './components/History';
import Certificates from './components/Certificates';
import { Summary, QuizAttempt, AppTab, Question } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [summaries, setSummaries] = useState<Summary[]>(() => {
    const saved = localStorage.getItem('equilibra_summaries');
    return saved ? JSON.parse(saved) : [];
  });
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => {
    const saved = localStorage.getItem('equilibra_attempts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('equilibra_summaries', JSON.stringify(summaries));
  }, [summaries]);

  useEffect(() => {
    localStorage.setItem('equilibra_attempts', JSON.stringify(attempts));
  }, [attempts]);

  const handleAddSummary = (title: string, content: string) => {
    const newSummary: Summary = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: new Date().toISOString()
    };
    setSummaries([newSummary, ...summaries]);
  };

  const handleDeleteSummary = (id: string) => {
    setSummaries(summaries.filter(s => s.id !== id));
  };

  const handleQuizFinish = (
    score: number, 
    total: number, 
    questions: Question[], 
    userAnswers: Record<string, string>, 
    quizType: 'custom' | 'anbima', 
    category?: string
  ) => {
    const newAttempt: QuizAttempt = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      score,
      totalQuestions: total,
      questions,
      userAnswers,
      quizType,
      category
    };
    setAttempts([...attempts, newAttempt]);
    setActiveTab('history');
  };

  const handleStartAnbimaFromDash = (cat: string) => {
    setActiveTab('quiz');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard summaries={summaries} attempts={attempts} onStartAnbima={handleStartAnbimaFromDash} />;
      case 'summaries':
        return (
          <SummaryManager 
            summaries={summaries} 
            onAddSummary={handleAddSummary} 
            onDeleteSummary={handleDeleteSummary} 
          />
        );
      case 'quiz':
        return <QuizEngine summaries={summaries} onFinish={handleQuizFinish} />;
      case 'history':
        return <History attempts={attempts} />;
      case 'certificates':
        return <Certificates attempts={attempts} />;
      default:
        return <Dashboard summaries={summaries} attempts={attempts} onStartAnbima={handleStartAnbimaFromDash} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
