import React from 'react';
import { jsPDF } from 'jspdf';
import { PredictionResult, PatientData } from '../types';
import PredictionGauge from './PredictionGauge';
import FeatureImportanceChart from './FeatureImportanceChart';
import AiAnalysis from './AiAnalysis';
import Spinner from './Spinner';

interface PredictionAnalysisProps {
  result: PredictionResult | null;
  isLoading: boolean;
  error: string | null;
  patientData: Partial<PatientData>;
}

const PredictionAnalysis: React.FC<PredictionAnalysisProps> = ({ result, isLoading, error, patientData }) => {
  const handleDownloadReport = () => {
    if (!result || !patientData.age) { // Basic check for complete data
      console.error("Cannot generate report: Incomplete data.");
      return;
    }

    const doc = new jsPDF();
    const data = patientData as PatientData;

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('HepaPredict Prediction Report', 105, 20, { align: 'center' });

    // Patient Data Section
    doc.setFontSize(16);
    doc.text('Patient & Tumor Data', 20, 40);
    doc.setLineWidth(0.5);
    doc.line(20, 42, 190, 42);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    let y = 50;
    const patientDetails = [
      `Age: ${data.age}`, `Gender: ${data.gender}`,
      `BMI: ${data.bmi.toFixed(1)}`, `ALT (U/L): ${data.alt.toFixed(1)}`,
      `AST (U/L): ${data.ast.toFixed(1)}`, `Bilirubin (mg/dL): ${data.bilirubin.toFixed(1)}`,
      `Largest Tumor Size (cm): ${data.tumorSize.toFixed(1)}`, `Number of Tumors: ${data.numTumors}`,
    ];
    
    for (let i = 0; i < patientDetails.length; i++) {
        const x = (i % 2 === 0) ? 20 : 110;
        if (i > 0 && i % 2 === 0) y += 7;
        doc.text(patientDetails[i], x, y);
    }
    y += 15;

    // Prediction Result Section
    doc.setFontSize(16);
    doc.text('Prediction Analysis', 20, y);
    doc.setLineWidth(0.5);
    doc.line(20, y + 2, 190, y + 2);
    y += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Positive Response Probability:', 20, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`${result.probability.toFixed(1)}%`, 85, y);
    y += 10;

    doc.setFont('helvetica', 'bold');
    doc.text('Key Predictive Features:', 20, y);
    y += 7;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    result.features.forEach(feature => {
      doc.text(`- ${feature.name}: (${feature.influence} influence)`, 25, y);
      y += 6;
    });
    y += 5;

    // AI Analysis
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('AI-Generated Analysis:', 20, y);
    y += 7;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const analysisLines = doc.splitTextToSize(result.analysis, 170);
    doc.text(analysisLines, 20, y);

    // Footer
    doc.setLineWidth(0.5);
    doc.line(20, 270, 190, 270);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('HepaPredict is a proof-of-concept and not intended for clinical use. Predictions are illustrative.', 105, 275, { align: 'center' });

    doc.save('HepaPredict_Report.pdf');
  };

  const renderContent = () => {
    if (isLoading) {
      return <div className="flex flex-col items-center justify-center h-full"><Spinner /><p className="mt-4 text-gray-600">Generating prediction...</p></div>;
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-red-700 bg-red-50 p-6 rounded-lg">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="font-semibold text-xl mb-2">Prediction Failed</h3>
          <p className="text-red-600">An error occurred while generating the prediction. Please try again.</p>
          <p className="text-xs text-red-500 mt-4">{error}</p>
        </div>
      );
    }
    
    if (result) {
      return (
        <div className="space-y-6">
          <PredictionGauge probability={result.probability} />
          <div className="border-t pt-4">
            <FeatureImportanceChart features={result.features} />
          </div>
          <div className="border-t pt-4">
            <AiAnalysis analysis={result.analysis} />
          </div>
          <div className="border-t pt-6">
            <button
              onClick={handleDownloadReport}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-md font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Download Report
            </button>
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        <h3 className="font-semibold text-lg">Prediction Analysis</h3>
        <p className="text-sm">Enter patient data and click 'Predict Response' to see the analysis.</p>
      </div>
    );
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full min-h-[500px]">
      {renderContent()}
    </div>
  );
};

export default PredictionAnalysis;