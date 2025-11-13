
import React, { useState, useEffect } from 'react';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentGoal: number;
  onSetGoal: (newGoal: number) => void;
}

const GoalModal: React.FC<GoalModalProps> = ({ isOpen, onClose, currentGoal, onSetGoal }) => {
  const [newGoal, setNewGoal] = useState<string>(currentGoal.toString());

  useEffect(() => {
    setNewGoal(currentGoal.toString());
  }, [currentGoal, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const goalValue = parseInt(newGoal, 10);
    if (!isNaN(goalValue) && goalValue > 0) {
      onSetGoal(goalValue);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-slate-800 rounded-lg p-8 shadow-2xl w-full max-w-sm"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-white">Set Daily Goal</h2>
        <p className="text-slate-400 mb-6">Enter your desired daily water intake in milliliters (ml).</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 mb-6"
            min="1"
            autoFocus
          />
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg bg-slate-600 hover:bg-slate-500 text-white font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GoalModal;
