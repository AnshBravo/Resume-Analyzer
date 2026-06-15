import { useState } from 'react';
import type { AnalysisReport } from '../types/analysis';
import { parseDocumentToText } from '../services/documentParser';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Simple delay function to avoid immediate bursting rate-limit penalties
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function useResumeAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = async (file: File) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      setError("Gemini API key missing. Please verify VITE_GEMINI_API_KEY is configured inside your local .env.local file and restart your Vite server.");
      return;
    }

    setIsAnalyzing(true);
    setReport(null);
    setError(null);

    try {
      const resumeRawText = await parseDocumentToText(file);
      const genAI = new GoogleGenerativeAI(apiKey);

      const systemPrompt = `
        You are an elite corporate technical recruiting coordinator and ATS filtering algorithm optimizer.
        Analyze the following raw resume text content. You must return exactly a single, stringified JSON object that adheres to the following type schema:
        
        {
          "overallScore": number (0 to 100),
          "summary": "High-level summary of findings",
          "metrics": {
            "impact": { "title": "Quantification & Impact", "score": number, "description": "...", "feedback": [{ "id": "1", "type": "good"|"weak", "text": "...", "suggestion": "..." }] },
            "atsKeywords": { "title": "ATS Keyword Match", "score": number, "description": "...", "feedback": [...] },
            "structure": { "title": "Formatting & Structure", "score": number, "description": "...", "feedback": [...] }
          }
        }

        Do not enclose the JSON inside formatting wrappers like backticks or markdown blocks. Return only the raw valid JSON text.
        Resume content payload:
        ${resumeRawText}
      `;

      // Use the highly stable 1.5 production architecture for client-side keys
      const fallbackModels = [
        'gemini-1.5-flash-latest',
        'gemini-1.5-flash'
      ];
      
      let lastError: unknown = null;

      for (const modelName of fallbackModels) {
        try {
          const model = genAI.getGenerativeModel({
            model: modelName,
            generationConfig: {
              responseMimeType: "application/json",
            }
          });

          const responseContainer = await model.generateContent(systemPrompt);
          const cleanResponseText = responseContainer.response.text();
          const compiledReport: AnalysisReport = JSON.parse(cleanResponseText);

          setReport(compiledReport);
          console.log("Transmitting extracted payload prompt down pipeline...", systemPrompt);
          return;
        } catch (err: any) {
          lastError = err;
          console.warn(`Gemini model ${modelName} failed. Cooling down before fallback...`, err);
          
          // Wait 2 seconds before rushing to the next model to clear network buffers
          await delay(2000);
        }
      }

      throw lastError instanceof Error
        ? lastError
        : new Error("The parsing pipeline hit an issue processing your data structure.");
    } catch (err: any) {
      console.error("AI Transmission Error: ", err);
      setError(err.message || "The parsing pipeline hit an issue processing your data structure.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalyzer = () => {
    setReport(null);
    setError(null);
  };

  return { isAnalyzing, report, error, runAnalysis, resetAnalyzer };
}