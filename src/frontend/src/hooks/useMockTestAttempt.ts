import { useState, useCallback } from 'react';
import { MockTest, TestAttempt } from '../types/mockTest';

export function useMockTestAttempt(mockTest: MockTest | null) {
  const [attempt, setAttempt] = useState<TestAttempt | null>(() => {
    if (!mockTest) return null;
    return {
      mockTest,
      answers: new Map(),
      currentQuestionIndex: 0,
      isSubmitted: false,
      startTime: Date.now(),
    };
  });

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setAttempt((prev) => {
      if (!prev || prev.isSubmitted) return prev;
      const newAnswers = new Map(prev.answers);
      newAnswers.set(questionId, optionIndex);
      return { ...prev, answers: newAnswers };
    });
  }, []);

  const goToNext = useCallback(() => {
    setAttempt((prev) => {
      if (!prev || prev.currentQuestionIndex >= prev.mockTest.questions.length - 1) return prev;
      return { ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 };
    });
  }, []);

  const goToPrevious = useCallback(() => {
    setAttempt((prev) => {
      if (!prev || prev.currentQuestionIndex <= 0) return prev;
      return { ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 };
    });
  }, []);

  const submitTest = useCallback(() => {
    setAttempt((prev) => {
      if (!prev || prev.isSubmitted) return prev;
      return { ...prev, isSubmitted: true };
    });
  }, []);

  const resetAttempt = useCallback((newMockTest: MockTest) => {
    setAttempt({
      mockTest: newMockTest,
      answers: new Map(),
      currentQuestionIndex: 0,
      isSubmitted: false,
      startTime: Date.now(),
    });
  }, []);

  return {
    attempt,
    selectAnswer,
    goToNext,
    goToPrevious,
    submitTest,
    resetAttempt,
  };
}
