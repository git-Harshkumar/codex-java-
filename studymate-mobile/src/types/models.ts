export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  photoUrl?: string;
}

export interface Note {
  id?: number;
  userId: number;
  title: string;
  content: string;
  topic?: string;
  tags?: string;
  createdAt?: string;
}

export interface Progress {
  id?: number;
  userId: number;
  topicName: string;
  questionsAttempted: number;
  correctAnswers: number;
  masteryPct: number;
  lastStudied?: string;
}

export interface UserStats {
  totalTopics: number;
  totalQuestions: number;
  avgScore: number;
  streak: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  topic: string;
  difficulty?: string;
  questions: QuizQuestion[];
}

export interface DiagramStep {
  step: number;
  label: string;
  description: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  type?: string;
  x?: number;
  y?: number;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface DiagramData {
  meta: {
    title: string;
    diagramType?: string;
    category?: string;
    steps?: DiagramStep[];
  };
  nodes: DiagramNode[];
  edges?: DiagramEdge[];
}

