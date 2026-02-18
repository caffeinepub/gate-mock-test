import { useState, useRef } from 'react';
import { Upload, FileJson, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { parseMockTestJSON, ValidationError } from '../utils/mockTestParser';
import { MockTest } from '../types/mockTest';

interface MockTestLoaderProps {
  onTestLoaded: (test: MockTest) => void;
}

export function MockTestLoader({ onTestLoaded }: MockTestLoaderProps) {
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.name.endsWith('.json')) {
      setErrors([{ field: 'file', message: 'Please select a valid JSON file' }]);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const result = parseMockTestJSON(content);

      if (result.success && result.data) {
        setErrors([]);
        onTestLoaded(result.data);
      } else {
        setErrors(result.errors || []);
      }
    };
    reader.onerror = () => {
      setErrors([{ field: 'file', message: 'Failed to read file' }]);
    };
    reader.readAsText(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Load Mock Test</CardTitle>
          <CardDescription>
            Upload a JSON file containing your GATE exam questions, options, and time limit
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isDragging
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50 hover:bg-accent/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <FileJson className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium">Drop your JSON file here</p>
                <p className="text-sm text-muted-foreground">or click the button below to browse</p>
              </div>
              <Button onClick={() => fileInputRef.current?.click()} size="lg" className="mt-2">
                <Upload className="w-4 h-4 mr-2" />
                Select JSON File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          </div>

          {errors.length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Validation Errors</AlertTitle>
              <AlertDescription>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  {errors.map((error, index) => (
                    <li key={index} className="text-sm">
                      <strong>{error.field}:</strong> {error.message}
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-sm">Expected JSON Format:</h3>
            <pre className="text-xs bg-background p-3 rounded border overflow-x-auto">
              {`{
  "title": "GATE 2026 Mock Test",
  "timeLimit": 3600,
  "questions": [
    {
      "id": "q1",
      "text": "What is the time complexity?",
      "options": ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      "correctOption": 0,
      "supplement": {
        "type": "code",
        "content": "for(int i=0; i<n; i++) {...}"
      }
    }
  ]
}`}
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
