import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Terminal, GitBranch } from 'lucide-react';

interface QuestionSupplementProps {
  type: 'code' | 'output' | 'logic';
  content: string;
}

export function QuestionSupplement({ type, content }: QuestionSupplementProps) {
  const config = {
    code: {
      icon: Code,
      title: 'Code Snippet',
      bgClass: 'bg-blue-500/10',
      iconClass: 'text-blue-600 dark:text-blue-400',
    },
    output: {
      icon: Terminal,
      title: 'Program Output',
      bgClass: 'bg-green-500/10',
      iconClass: 'text-green-600 dark:text-green-400',
    },
    logic: {
      icon: GitBranch,
      title: 'Logic Flow',
      bgClass: 'bg-purple-500/10',
      iconClass: 'text-purple-600 dark:text-purple-400',
    },
  };

  const { icon: Icon, title, bgClass, iconClass } = config[type];

  return (
    <Card className={`${bgClass} border-2`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Icon className={`w-4 h-4 ${iconClass}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="text-sm font-mono bg-background/80 p-4 rounded-md overflow-x-auto border whitespace-pre-wrap break-words">
          {content}
        </pre>
      </CardContent>
    </Card>
  );
}
