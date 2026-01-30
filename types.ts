
export interface Summary {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface Question {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  score: number;
  totalQuestions: number;
  questions: Question[];
  userAnswers: Record<string, string>;
  quizType: 'custom' | 'anbima';
  category?: string;
}

export type AppTab = 'dashboard' | 'summaries' | 'quiz' | 'history' | 'certificates';
export type AnbimaCategory = 'CPA-10' | 'CPA-20' | 'CEA';
