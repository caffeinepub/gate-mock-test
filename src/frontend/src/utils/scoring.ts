import { MockTest, QuestionResult, TestResults } from '../types/mockTest';

export function calculateResults(
  mockTest: MockTest,
  answers: Map<string, number | null>
): TestResults {
  const questionResults: QuestionResult[] = mockTest.questions.map((question) => {
    const selectedOption = answers.get(question.id) ?? null;
    const isCorrect = selectedOption === question.correctOption;

    return {
      question,
      selectedOption,
      correctOption: question.correctOption,
      isCorrect,
    };
  });

  const score = questionResults.filter((r) => r.isCorrect).length;
  const totalQuestions = mockTest.questions.length;
  const percentage = (score / totalQuestions) * 100;

  return {
    questions: questionResults,
    score,
    totalQuestions,
    percentage,
  };
}
