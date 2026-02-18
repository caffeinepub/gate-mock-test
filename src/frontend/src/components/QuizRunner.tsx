import { useState } from 'react';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { QuestionView } from './QuestionView';
import { TestTimer } from './TestTimer';
import { SubmitConfirmationDialog } from './SubmitConfirmationDialog';
import { useCountdownTimer } from '../hooks/useCountdownTimer';
import { TestAttempt } from '../types/mockTest';

interface QuizRunnerProps {
  attempt: TestAttempt;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
}

export function QuizRunner({ attempt, onSelectAnswer, onNext, onPrevious, onSubmit }: QuizRunnerProps) {
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  const { formattedTime, remainingSeconds } = useCountdownTimer(attempt.mockTest.timeLimit, () => {
    onSubmit();
  });

  const currentQuestion = attempt.mockTest.questions[attempt.currentQuestionIndex];
  const selectedOption = attempt.answers.get(currentQuestion.id) ?? null;
  const progress = ((attempt.currentQuestionIndex + 1) / attempt.mockTest.questions.length) * 100;

  const unansweredCount = attempt.mockTest.questions.filter(
    (q) => !attempt.answers.has(q.id) || attempt.answers.get(q.id) === null
  ).length;

  const handleSubmitClick = () => {
    setShowSubmitDialog(true);
  };

  const handleConfirmSubmit = () => {
    setShowSubmitDialog(false);
    onSubmit();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <CardTitle className="text-xl">{attempt.mockTest.title}</CardTitle>
            <TestTimer formattedTime={formattedTime} remainingSeconds={remainingSeconds} />
          </div>
          <div className="space-y-2 pt-2">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                Progress: {attempt.currentQuestionIndex + 1} / {attempt.mockTest.questions.length}
              </span>
              <span>
                Answered: {attempt.mockTest.questions.length - unansweredCount} /{' '}
                {attempt.mockTest.questions.length}
              </span>
            </div>
          </div>
        </CardHeader>
      </Card>

      <QuestionView
        question={currentQuestion}
        selectedOption={selectedOption}
        onSelectOption={(optionIndex) => onSelectAnswer(currentQuestion.id, optionIndex)}
        questionNumber={attempt.currentQuestionIndex + 1}
        totalQuestions={attempt.mockTest.questions.length}
      />

      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={attempt.currentQuestionIndex === 0}
              size="lg"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <Button variant="default" onClick={handleSubmitClick} size="lg" className="min-w-32">
              <Send className="w-4 h-4 mr-2" />
              Submit Test
            </Button>

            <Button
              variant="outline"
              onClick={onNext}
              disabled={attempt.currentQuestionIndex === attempt.mockTest.questions.length - 1}
              size="lg"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <SubmitConfirmationDialog
        open={showSubmitDialog}
        onOpenChange={setShowSubmitDialog}
        onConfirm={handleConfirmSubmit}
        unansweredCount={unansweredCount}
        totalQuestions={attempt.mockTest.questions.length}
      />
    </div>
  );
}
