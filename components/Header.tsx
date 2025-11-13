
import React from 'react';
import { SettingsIcon } from './icons/SettingsIcon';
import { WaterDropIcon } from './icons/WaterDropIcon';

interface HeaderProps {
  onOpenGoalModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenGoalModal }) => {
  return (
    <header className="w-full flex justify-between items-center py-2">
      <div className="flex items-center space-x-3">
        <WaterDropIcon className="w-8 h-8 text-sky-400" />
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          HydroPal
        </h1>
      </div>
      <button
        onClick={onOpenGoalModal}
        className="p-2 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 transition-colors"
        aria-label="Set daily goal"
      >
        <SettingsIcon className="w-6 h-6 text-gray-300" />
      </button>
    </header>
  );
};

export default Header;
