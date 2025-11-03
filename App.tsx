import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PatientInputForm from './components/PatientInputForm';
import PredictionAnalysis from './components/PredictionAnalysis';
import { getPredictionAnalysis } from './services/geminiService';
import { PatientData, PredictionResult } from './types';

const initialPatientData: PatientData = {
    age: 58,
    gender: 'Male',
    bmi: 24.5,
    alt: 45,
    ast: 55,
    bilirubin: 1.2,
    tumorSize: 4.5,
    numTumors: 2,
};

function App() {
  const [patientData, setPatientData] = useState<Partial<PatientData>>(initialPatientData);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleDataChange = useCallback(<T,>(key: keyof PatientData, value: T) => {
    setPatientData(prevData => ({ ...prevData, [key]: value }));
  }, []);
  
  const validateData = (data: Partial<PatientData>): data is PatientData => {
      const requiredKeys: (keyof PatientData)[] = ['age', 'gender', 'bmi', 'alt', 'ast', 'bilirubin', 'tumorSize', 'numTumors'];
      for (const key of requiredKeys) {
          const value = data[key];
          if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '') || (typeof value === 'number' && isNaN(value))) {
              return false;
          }
      }
      return true;
  }
  
  const handlePredict = useCallback(async () => {
    if (!validateData(patientData)) {
        setError("Please fill in all required fields with valid numbers.");
        return;
    }
      
    setIsLoading(true);
    setError(null);
    setPredictionResult(null);
    
    try {
      const result = await getPredictionAnalysis(patientData);
      setPredictionResult(result);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to get prediction. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [patientData]);

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <PatientInputForm 
              patientData={patientData}
              onDataChange={handleDataChange}
              onSubmit={handlePredict}
              isLoading={isLoading}
            />
            <PredictionAnalysis 
              result={predictionResult}
              isLoading={isLoading}
              error={error}
              patientData={patientData}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-xs text-gray-500">
        <p>HepaPredict is a proof-of-concept and not intended for clinical use. Predictions are illustrative.</p>
        <p className="mt-1">Acknowledgement: This project is a demonstration inspired by advancements in machine learning and medical imaging.</p>
        <p className="mt-1 font-semibold">Powered by Ranjith</p>
      </footer>
    </div>
  );
}

export default App;
