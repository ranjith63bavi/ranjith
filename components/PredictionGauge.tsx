import React from 'react';

interface PredictionGaugeProps {
  probability: number;
}

const PredictionGauge: React.FC<PredictionGaugeProps> = ({ probability }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (probability / 100) * circumference;

  const getColor = () => {
    if (probability < 20) return 'text-red-600';
    if (probability < 50) return 'text-orange-500';
    return 'text-green-600';
  };
  
  const getTrackColor = () => {
    if (probability < 20) return 'stroke-red-600';
    if (probability < 50) return 'stroke-orange-500';
    return 'stroke-green-600';
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
        <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 120 120">
                <circle
                    className="stroke-current text-gray-200"
                    strokeWidth="8"
                    fill="transparent"
                    r={radius}
                    cx="60"
                    cy="60"
                />
                <circle
                    className={`transform -rotate-90 origin-center transition-all duration-1000 ease-out ${getTrackColor()}`}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="transparent"
                    r={radius}
                    cx="60"
                    cy="60"
                />
            </svg>
            <div className={`absolute inset-0 flex flex-col items-center justify-center ${getColor()}`}>
                <span className="text-4xl font-bold">{probability.toFixed(1)}%</span>
            </div>
        </div>
        <p className="mt-2 text-lg font-semibold text-gray-800">Positive Response Probability</p>
         <p className={`text-sm font-medium ${getColor()}`}>
            {probability < 20 ? "Low" : probability < 50 ? "Moderate" : "High"} Predicted Response
        </p>
    </div>
  );
};

export default PredictionGauge;