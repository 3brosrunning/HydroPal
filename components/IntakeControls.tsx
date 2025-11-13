
import React, { useState } from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface IntakeControlsProps {
  onAddIntake: (amount: number) => void;
}

const predefinedAmounts = [250, 500, 750];

const IntakeControls: React.FC<IntakeControlsProps> = ({ onAddIntake }) => {
  const [customAmount, setCustomAmount] = useState('');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(customAmount, 10);
    if (!isNaN(amount) && amount > 0) {
      onAddIntake(amount);
      setCustomAmount('');
    }
  };
  
  return (
    <div className="w-full max-w-sm flex flex-col items-center space-y-4">
      <p className="text-lg text-slate-300">Add Intake (ml)</p>
      <div className="flex space-x-3 w-full">
        {predefinedAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => onAddIntake(amount)}
            className="flex-1 py-3 px-4 bg-slate-800 rounded-lg text-lg font-semibold hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 transition-all duration-200 transform hover:scale-105"
          >
            {amount}
          </button>
        ))}
      </div>
      <form onSubmit={handleCustomSubmit} className="flex items-center w-full space-x-2">
        <input
          type="number"
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          placeholder="Custom amount"
          className="flex-grow p-3 bg-slate-800 border border-slate-700 rounded-lg placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          min="1"
        />
        <button
          type="submit"
          className="p-3 bg-sky-500 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 transition-colors transform hover:scale-105"
          aria-label="Add custom amount"
        >
          <PlusIcon className="w-6 h-6 text-white" />
        </button>
      </form>
    </div>
  );
};

export default IntakeControls;
