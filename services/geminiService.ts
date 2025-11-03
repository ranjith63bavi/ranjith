import { GoogleGenAI } from "@google/genai";
import { PatientData, PredictionResult, FeatureImportance } from '../types';

const runMockPredictionModel = (data: PatientData): { probability: number; features: FeatureImportance[] } => {
    let baseScore = 50;
    
    const impacts = {
        tumorSize: -data.tumorSize * 5,
        numTumors: -data.numTumors * 7,
        alt: data.alt > 40 ? -(data.alt - 40) / 2 : 2,
        ast: data.ast > 40 ? -(data.ast - 40) / 2 : 2,
        bilirubin: data.bilirubin > 1.2 ? -(data.bilirubin - 1.2) * 10 : 3,
        age: data.age > 60 ? -(data.age - 60) / 2 : (60 - data.age) / 10,
        bmi: data.bmi > 25 ? -(data.bmi - 25) : 2,
    };

    const finalScore = baseScore + Object.values(impacts).reduce((a, b) => a + b, 0);

    const probability = Math.max(5, Math.min(95, finalScore));

    // Fix: Explicitly type the array before sorting to satisfy TypeScript's strict type checking for the 'influence' property.
    const allFeatures: FeatureImportance[] = [
        { name: 'Tumor Size (cm)', value: Math.abs(impacts.tumorSize), influence: impacts.tumorSize <= 0 ? 'negative' : 'positive' },
        { name: 'Number of Tumors', value: Math.abs(impacts.numTumors), influence: impacts.numTumors <= 0 ? 'negative' : 'positive' },
        { name: 'ALT (U/L)', value: Math.abs(impacts.alt), influence: impacts.alt < 0 ? 'negative' : 'positive' },
        { name: 'AST (U/L)', value: Math.abs(impacts.ast), influence: impacts.ast < 0 ? 'negative' : 'positive' },
        { name: 'Bilirubin (mg/dL)', value: Math.abs(impacts.bilirubin), influence: impacts.bilirubin < 0 ? 'negative' : 'positive' },
        { name: 'Patient Age', value: Math.abs(impacts.age), influence: impacts.age < 0 ? 'negative' : 'positive' },
        { name: 'BMI', value: Math.abs(impacts.bmi), influence: impacts.bmi < 0 ? 'negative' : 'positive' },
    ];

    const features = allFeatures.sort((a, b) => b.value - a.value).slice(0, 5);

    return { probability, features };
};


export const getPredictionAnalysis = async (data: PatientData): Promise<PredictionResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set. Please configure it.");
  }

  const { probability, features } = runMockPredictionModel(data);

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are an AI assistant for a clinical decision support tool called HepaPredict. Your role is to provide a concise, human-readable analysis of a machine learning model's prediction for a patient with Hepatocellular Carcinoma (HCC).

    The model predicted a ${probability.toFixed(1)}% probability of a positive tumor response to combined RFA and TACE therapy.

    Here is the patient's data:
    - Age: ${data.age}
    - Gender: ${data.gender}
    - BMI: ${data.bmi}
    - ALT: ${data.alt} U/L
    - AST: ${data.ast} U/L
    - Bilirubin: ${data.bilirubin} mg/dL
    - Largest Tumor Size: ${data.tumorSize} cm
    - Number of Tumors: ${data.numTumors}

    Based on this data and the predicted probability, generate a single-paragraph "AI-Generated Analysis". The tone should be professional and clinical. Start the paragraph by stating the prediction and its probability. Then, explain the most likely influential factors based on the provided data. For example, if the tumor size is large, mention that as a primary factor for a low probability. Focus on the most significant factors like tumor size, number of tumors, and liver function tests.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  const analysisText = response.text;
  
  return {
    probability,
    features,
    analysis: analysisText,
  };
};
