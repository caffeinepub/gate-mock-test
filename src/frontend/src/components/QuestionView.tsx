import { Question } from '../types/mockTest';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { QuestionSupplement } from './QuestionSupplement';

interface QuestionViewProps {
  question: Question;
  selectedOption: number | null;
  onSelectOption: (optionIndex: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

export function QuestionView({
  question,
  selectedOption,
  onSelectOption,
  questionNumber,
  totalQuestions,
}: QuestionViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-muted-foreground">
          Question {questionNumber} of {totalQuestions}
        </div>
      </div>

      <Card className="border-2">
        <CardContent className="pt-6 space-y-6">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <p className="text-base leading-relaxed font-medium">{question.text}</p>
          </div>

          {question.supplement && (
            <QuestionSupplement type={question.supplement.type} content={question.supplement.content} />
          )}

          <div className="pt-4">
            <RadioGroup
              value={selectedOption !== null ? selectedOption.toString() : undefined}
              onValueChange={(value) => onSelectOption(parseInt(value))}
            >
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:bg-accent/50 ${
                      selectedOption === index
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                    onClick={() => onSelectOption(index)}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-0.5" />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer text-sm leading-relaxed"
                    >
                      <span className="font-semibold mr-2">({String.fromCharCode(65 + index)})</span>
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
