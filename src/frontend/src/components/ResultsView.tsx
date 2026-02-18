import { CheckCircle2, XCircle, Circle, RotateCcw, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { QuestionSupplement } from './QuestionSupplement';
import { TestResults } from '../types/mockTest';

interface ResultsViewProps {
  results: TestResults;
  onReset: () => void;
}

export function ResultsView({ results, onReset }: ResultsViewProps) {
  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 60) return 'text-blue-600 dark:text-blue-400';
    if (percentage >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage >= 80) return 'Excellent Performance!';
    if (percentage >= 60) return 'Good Job!';
    if (percentage >= 40) return 'Keep Practicing!';
    return 'Need More Practice';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Card className="border-2 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl flex items-center gap-3">
                <Trophy className="w-8 h-8 text-yellow-500" />
                Test Completed!
              </CardTitle>
              <CardDescription className="text-base">
                {getScoreMessage(results.percentage)}
              </CardDescription>
            </div>
            <Button onClick={onReset} variant="outline" size="lg">
              <RotateCcw className="w-4 h-4 mr-2" />
              New Test
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-background rounded-lg border-2">
              <div className={`text-5xl font-bold ${getScoreColor(results.percentage)}`}>
                {results.score}
              </div>
              <div className="text-sm text-muted-foreground mt-2">Correct Answers</div>
            </div>
            <div className="text-center p-6 bg-background rounded-lg border-2">
              <div className="text-5xl font-bold text-foreground">{results.totalQuestions}</div>
              <div className="text-sm text-muted-foreground mt-2">Total Questions</div>
            </div>
            <div className="text-center p-6 bg-background rounded-lg border-2">
              <div className={`text-5xl font-bold ${getScoreColor(results.percentage)}`}>
                {results.percentage.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground mt-2">Score Percentage</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-xl">Detailed Results</CardTitle>
          <CardDescription>Review your answers and see the correct solutions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {results.questions.map((result, index) => (
            <div key={result.question.id}>
              {index > 0 && <Separator className="my-6" />}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {result.isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">Question {index + 1}</Badge>
                        <Badge variant={result.isCorrect ? 'default' : 'destructive'}>
                          {result.isCorrect ? 'Correct' : 'Incorrect'}
                        </Badge>
                      </div>
                      <p className="text-base font-medium leading-relaxed">{result.question.text}</p>
                    </div>

                    {result.question.supplement && (
                      <QuestionSupplement
                        type={result.question.supplement.type}
                        content={result.question.supplement.content}
                      />
                    )}

                    <div className="space-y-2 pl-4 border-l-4 border-border">
                      {result.question.options.map((option, optionIndex) => {
                        const isCorrect = optionIndex === result.correctOption;
                        const isSelected = optionIndex === result.selectedOption;

                        return (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg border-2 ${
                              isCorrect
                                ? 'bg-green-500/10 border-green-500/50'
                                : isSelected
                                  ? 'bg-red-500/10 border-red-500/50'
                                  : 'bg-muted/30 border-transparent'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <div className="flex-shrink-0 mt-0.5">
                                {isCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                                ) : isSelected ? (
                                  <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                                ) : (
                                  <Circle className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                              <div className="flex-1">
                                <span className="font-semibold mr-2">
                                  ({String.fromCharCode(65 + optionIndex)})
                                </span>
                                <span className={isCorrect || isSelected ? 'font-medium' : ''}>
                                  {option}
                                </span>
                                {isCorrect && (
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    Correct Answer
                                  </Badge>
                                )}
                                {isSelected && !isCorrect && (
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    Your Answer
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {result.selectedOption === null && (
                        <div className="p-3 rounded-lg bg-yellow-500/10 border-2 border-yellow-500/50">
                          <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400">
                            You did not answer this question
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
