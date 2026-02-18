// Type definitions for the mock test JSON structure

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOption: number; // 0-indexed
  supplement?: {
    type: 'code' | 'output' | 'logic';
    content: string;
  };
}

export interface MockTest {
  title: string;
  timeLimit: number; // in seconds
  questions: Question[];
}

export interface UserAnswer {
  questionId: string;
  selectedOption: number | null;
}

export interface TestAttempt {
  mockTest: MockTest;
  answers: Map<string, number | null>;
  currentQuestionIndex: number;
  isSubmitted: boolean;
  startTime: number;
}

export interface QuestionResult {
  question: Question;
  selectedOption: number | null;
  correctOption: number;
  isCorrect: boolean;
}

export interface TestResults {
  questions: QuestionResult[];
  score: number;
  totalQuestions: number;
  percentage: number;
}
