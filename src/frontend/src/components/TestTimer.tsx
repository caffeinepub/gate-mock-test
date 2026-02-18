import { Clock, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TestTimerProps {
  formattedTime: string;
  remainingSeconds: number;
}

export function TestTimer({ formattedTime, remainingSeconds }: TestTimerProps) {
  const isLowTime = remainingSeconds < 300; // Less than 5 minutes
  const isCritical = remainingSeconds < 60; // Less than 1 minute

  return (
    <Badge
      variant={isCritical ? 'destructive' : isLowTime ? 'outline' : 'secondary'}
      className={`text-base px-4 py-2 font-mono ${
        isCritical ? 'animate-pulse' : ''
      }`}
    >
      {isCritical && <AlertTriangle className="w-4 h-4 mr-2" />}
      {!isCritical && <Clock className="w-4 h-4 mr-2" />}
      {formattedTime}
    </Badge>
  );
}
