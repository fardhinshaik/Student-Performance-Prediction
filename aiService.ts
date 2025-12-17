import { GoogleGenAI, Type } from "@google/genai";
import { StudentFeatures, PredictionResult } from "./types";

export class AIService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async predictStudentPerformance(features: StudentFeatures): Promise<PredictionResult> {
    if (!process.env.API_KEY) {
      throw new Error("API Configuration Missing: Please ensure the system is properly initialized.");
    }

    const prompt = `
      Analyze this student profile for academic outcome:
      - Weekly Study Hours: ${features.studyHours}
      - Attendance: ${features.attendance}%
      - Previous Exam Score: ${features.previousScore}/100
      - Extracurriculars: ${features.extracurriculars ? 'Yes' : 'No'}
      - Parental Education: ${features.parentEducation}
      - Internet Access: ${features.internetAccess ? 'Yes' : 'No'}
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: `You are an expert Educational Data Scientist specializing in Student Performance Prediction. 
          Use your underlying training as a Random Forest and Logistic Regression ensemble. 
          Analyze behavioral data to predict a numerical score and categorical status.
          Provide a technical breakdown. Return strictly valid JSON.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              predictedScore: { type: Type.NUMBER, description: "Final numerical grade" },
              passStatus: { type: Type.STRING, description: "'Pass' (score >= 40) or 'Fail' (score < 40)" },
              confidence: { type: Type.NUMBER, description: "Model certainty between 0.0 and 1.0" },
              featureImportance: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    impact: { type: Type.NUMBER, description: "Weight out of 100" }
                  },
                  required: ["name", "impact"]
                }
              },
              explanation: { type: Type.STRING, description: "Detailed data-driven explanation." }
            },
            required: ["predictedScore", "passStatus", "confidence", "featureImportance", "explanation"]
          }
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Inference Error:", error);
      throw new Error("Computational Analytics Error: Failed to generate predictive outcome.");
    }
  }
}