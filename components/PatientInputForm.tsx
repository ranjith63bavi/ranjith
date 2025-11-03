import React from 'react';
import { PatientData } from '../types';
import InputGroup from './InputGroup';

interface PatientInputFormProps {
  patientData: Partial<PatientData>;
  onDataChange: <K extends keyof PatientData>(key: K, value: PatientData[K]) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PatientInputForm: React.FC<PatientInputFormProps> = ({ patientData, onDataChange, onSubmit, isLoading }) => {
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Patient & Clinical Data</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputGroup label="Age" id="age">
              <input type="number" id="age" value={patientData.age || ''} onChange={(e) => onDataChange('age', parseInt(e.target.value, 10) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
            <InputGroup label="Gender" id="gender">
              <select id="gender" value={patientData.gender || ''} onChange={(e) => onDataChange('gender', e.target.value as PatientData['gender'])} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required>
                <option value="" disabled>Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </InputGroup>
            <InputGroup label="BMI" id="bmi">
              <input type="number" step="0.1" id="bmi" value={patientData.bmi || ''} onChange={(e) => onDataChange('bmi', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
            <InputGroup label="ALT" id="alt" unit="U/L">
              <input type="number" step="0.1" id="alt" value={patientData.alt || ''} onChange={(e) => onDataChange('alt', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
             <InputGroup label="AST" id="ast" unit="U/L">
              <input type="number" step="0.1" id="ast" value={patientData.ast || ''} onChange={(e) => onDataChange('ast', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
            <InputGroup label="Bilirubin" id="bilirubin" unit="mg/dL">
              <input type="number" step="0.1" id="bilirubin" value={patientData.bilirubin || ''} onChange={(e) => onDataChange('bilirubin', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Tumor Characteristics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputGroup label="Largest Tumor Size" id="tumorSize" unit="cm">
              <input type="number" step="0.1" id="tumorSize" value={patientData.tumorSize || ''} onChange={(e) => onDataChange('tumorSize', parseFloat(e.target.value) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
            <InputGroup label="Number of Tumors" id="numTumors">
              <input type="number" id="numTumors" value={patientData.numTumors || ''} onChange={(e) => onDataChange('numTumors', parseInt(e.target.value, 10) || 0)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" required />
            </InputGroup>
          </div>
        </div>
        <div className="pt-4 border-t">
          <button type="button" className="w-full text-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50" disabled>
            Upload CT/MRI Scan (Optional)
          </button>
        </div>
        <div className="pt-2">
          <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed">
            {isLoading ? 'Analyzing...' : 'Predict Response'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientInputForm;