import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FeatureImportance } from '../types';

interface FeatureImportanceChartProps {
  features: FeatureImportance[];
}

const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({ features }) => {
  return (
    <div>
      <h4 className="text-md font-semibold text-gray-800 mb-2">Key Predictive Features</h4>
      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-sm bg-red-500 mr-2"></div>
          <span>Negative Influence</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-sm bg-green-500 mr-2"></div>
          <span>Positive Influence</span>
        </div>
      </div>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <BarChart
            layout="vertical"
            data={features}
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
          >
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={120} 
              tickLine={false} 
              axisLine={false} 
              tick={{ fontSize: 12, fill: '#4b5563' }} 
            />
            <Tooltip
              cursor={{ fill: 'rgba(230, 230, 230, 0.5)' }}
              formatter={(value: number, name: string, props) => [`Impact Score: ${value.toFixed(2)}`, `Influence: ${props.payload.influence}`]}
              contentStyle={{ background: 'white', border: '1px solid #ddd', borderRadius: '4px' }}
              labelStyle={{ fontWeight: 'bold' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {features.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.influence === 'negative' ? '#ef4444' : '#22c55e'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FeatureImportanceChart;