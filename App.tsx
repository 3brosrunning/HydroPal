
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { IntakeRecord } from './types';
import Header from './components/Header';
import WaterProgress from './components/WaterProgress';
import IntakeControls from './components/IntakeControls';
import HistoryLog from './components/HistoryLog';
import GoalModal from './components/GoalModal';

const App: React.FC = () => {
  const [goal, setGoal] = useState<number>(() => {
    const savedGoal = localStorage.getItem('waterGoal');
    return savedGoal ? JSON.parse(savedGoal) : 3000;
  });

  const [history, setHistory] = useState<IntakeRecord[]>(() => {
    const savedHistory = localStorage.getItem('waterHistory');
    return savedHistory ? JSON.parse(savedHistory) : [];
  });

  const [isGoalModalOpen, setIsGoalModalOpen] = useState<boolean>(false);

  const currentIntake = useMemo(() => {
    return history.reduce((total, record) => total + record.amount, 0);
  }, [history]);

  useEffect(() => {
    localStorage.setItem('waterGoal', JSON.stringify(goal));
  }, [goal]);

  useEffect(() => {
    localStorage.setItem('waterHistory', JSON.stringify(history));
  }, [history]);

  const handleAddIntake = useCallback((amount: number) => {
    if (amount <= 0) return;
    const newRecord: IntakeRecord = {
      id: crypto.randomUUID(),
      amount,
      timestamp: new Date().toISOString(),
    };
    setHistory(prevHistory => [...prevHistory, newRecord]);
  }, []);

  const handleRemoveIntake = useCallback((id: string) => {
    setHistory(prevHistory => prevHistory.filter(record => record.id !== id));
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);
  
  const handleSetGoal = (newGoal: number) => {
    if (newGoal > 0) {
      setGoal(newGoal);
      setIsGoalModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl mx-auto flex flex-col space-y-8">
        <Header onOpenGoalModal={() => setIsGoalModalOpen(true)} />
        
        <main className="flex flex-col items-center space-y-8">
          <WaterProgress currentIntake={currentIntake} goal={goal} />
          <IntakeControls onAddIntake={handleAddIntake} />
          <HistoryLog 
            history={history} 
            onRemoveIntake={handleRemoveIntake} 
            onClearHistory={handleClearHistory} 
          />
        </main>
      </div>

      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        currentGoal={goal}
        onSetGoal={handleSetGoal}
      />
    </div>
  );
};

export default App;
