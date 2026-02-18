import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface SubmitConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  unansweredCount: number;
  totalQuestions: number;
}

export function SubmitConfirmationDialog({
  open,
  onOpenChange,
  onConfirm,
  unansweredCount,
  totalQuestions,
}: SubmitConfirmationDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Submit Test?</AlertDialogTitle>
          <AlertDialogDescription className="space-y-2">
            {unansweredCount > 0 ? (
              <>
                <p>
                  You have <strong>{unansweredCount}</strong> unanswered question
                  {unansweredCount > 1 ? 's' : ''} out of {totalQuestions}.
                </p>
                <p>Are you sure you want to submit the test?</p>
              </>
            ) : (
              <p>
                You have answered all {totalQuestions} questions. Are you ready to submit and view your
                results?
              </p>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Submit Test</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
