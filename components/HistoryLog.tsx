
import type { IntakeRecord } from '../types';
import React from 'react';
import { TrashIcon } from './icons/TrashIcon';

interface HistoryLogProps {
  history: IntakeRecord[];
  onRemoveIntake: (id: string) => void;
  onClearHistory: () => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, onRemoveIntake, onClearHistory }) => {
  if (history.length === 0) {
    return (
      <div className="w-full bg-slate-800 p-6 rounded-lg text-center">
        <p className="text-slate-400">No intake recorded yet today.</p>
      </div>
    );
  }

  const sortedHistory = [...history].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="w-full bg-slate-800 p-4 sm:p-6 rounded-lg space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Today's History</h2>
        <button
          onClick={onClearHistory}
          className="text-sm text-red-400 hover:text-red-300 transition-colors font-medium flex items-center gap-1"
          aria-label="Clear all history"
        >
          <TrashIcon className="w-4 h-4" />
          Clear All
        </button>
      </div>
      <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
        {sortedHistory.map((record) => (
          <li
            key={record.id}
            className="flex justify-between items-center bg-slate-700 p-3 rounded-md animate-fade-in"
          >
            <div>
              <span className="font-medium text-sky-300">{record.amount}ml</span>
              <span className="text-sm text-slate-400 ml-3">
                {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <button
              onClick={() => onRemoveIntake(record.id)}
              className="p-1 rounded-full hover:bg-slate-600 text-slate-400 hover:text-red-400 transition-colors"
              aria-label={`Delete ${record.amount}ml entry`}
            >
              <TrashIcon className="w-5 h-5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryLog;
