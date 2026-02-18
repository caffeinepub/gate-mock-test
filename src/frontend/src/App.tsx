import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { MockTestLoader } from './components/MockTestLoader';
import { QuizRunner } from './components/QuizRunner';
import { ResultsView } from './components/ResultsView';
import { useMockTestAttempt } from './hooks/useMockTestAttempt';
import { calculateResults } from './utils/scoring';
import { MockTest } from './types/mockTest';

type AppState = 'loading' | 'running' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('loading');
  const [mockTest, setMockTest] = useState<MockTest | null>(null);
  const { attempt, selectAnswer, goToNext, goToPrevious, submitTest, resetAttempt } =
    useMockTestAttempt(mockTest);

  const handleTestLoaded = (test: MockTest) => {
    setMockTest(test);
    resetAttempt(test);
    setAppState('running');
  };

  const handleSubmit = () => {
    submitTest();
    setAppState('results');
  };

  const handleReset = () => {
    setMockTest(null);
    setAppState('loading');
  };

  const results = attempt && appState === 'results' ? calculateResults(attempt.mockTest, attempt.answers) : null;

  return (
    <AppShell>
      {appState === 'loading' && <MockTestLoader onTestLoaded={handleTestLoaded} />}
      {appState === 'running' && attempt && (
        <QuizRunner
          attempt={attempt}
          onSelectAnswer={selectAnswer}
          onNext={goToNext}
          onPrevious={goToPrevious}
          onSubmit={handleSubmit}
        />
      )}
      {appState === 'results' && results && <ResultsView results={results} onReset={handleReset} />}
    </AppShell>
  );
}

export default App;
