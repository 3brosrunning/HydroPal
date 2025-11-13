
import React from 'react';

interface WaterProgressProps {
  currentIntake: number;
  goal: number;
}

const WaterProgress: React.FC<WaterProgressProps> = ({ currentIntake, goal }) => {
  const percentage = goal > 0 ? Math.min((currentIntake / goal) * 100, 100) : 0;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const goalReached = currentIntake >= goal;

  const getMotivationalMessage = () => {
    if (goalReached) return "Goal Achieved! Great job!";
    if (percentage > 75) return "Almost there, keep going!";
    if (percentage > 50) return "You're halfway there!";
    if (percentage > 25) return "Making good progress!";
    return "Let's get hydrated!";
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          r={radius}
          strokeWidth="12"
          className="stroke-slate-700"
          fill="transparent"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          strokeWidth="12"
          className="stroke-sky-400"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 100 100)"
          style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center text-center">
        {goalReached && <span className="text-4xl mb-2">🎉</span>}
        <span className="text-4xl sm:text-5xl font-bold text-white tracking-tighter">
          {Math.round(percentage)}%
        </span>
        <span className="text-lg text-slate-300">
          {currentIntake} / {goal} ml
        </span>
        <p className="text-sm text-sky-300 mt-2 h-4">{getMotivationalMessage()}</p>
      </div>
    </div>
  );
};

export default WaterProgress;
