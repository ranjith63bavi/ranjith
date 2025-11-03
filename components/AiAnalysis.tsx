import React from 'react';

interface AiAnalysisProps {
  analysis: string;
}

const AiAnalysis: React.FC<AiAnalysisProps> = ({ analysis }) => {
  return (
    <div>
      <h4 className="text-md font-semibold text-gray-800 mb-2">AI-Generated Analysis</h4>
      <div className="bg-indigo-50 p-4 rounded-md border border-indigo-200">
        <p className="text-sm text-slate-800 leading-relaxed">
          {analysis}
        </p>
      </div>
    </div>
  );
};

export default AiAnalysis;