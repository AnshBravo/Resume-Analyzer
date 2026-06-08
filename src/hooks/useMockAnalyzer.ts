import { useState } from 'react';
import type { AnalysisReport } from '../types/analysis';

const MOCK_REPORT: AnalysisReport = {
  overallScore: 74,
  summary: "Your resume has a robust core with strong structural consistency, but significantly lacks quantifiable business results and critical target keywords for standard Software Engineering roles.",
  metrics: {
    impact: {
      title: "Quantification & Impact",
      score: 55,
      description: "Measures how effectively you communicate accomplishments using numerical values, metrics, and outcomes.",
      feedback: [
        {
          id: "imp-1",
          type: "weak",
          text: "Found bullet: 'Responsible for maintaining the backend API service layer.'",
          suggestion: "Quantify the scale. Change to: 'Maintained core Node.js backend services serving 12,000+ daily active users, reducing API latency by 14%.'"
        },
        {
          id: "imp-2",
          type: "good",
          text: "Excellent use of active action verbs (Led, Architected, Optimized) at the start of work history entries."
        }
      ]
    },
    atsKeywords: {
      title: "ATS Keyword Match",
      score: 68,
      description: "Checks your vocabulary against high-density phrases expected by automated tracking filters.",
      feedback: [
        {
          id: "ats-1",
          type: "weak",
          text: "Missing expected core system components: 'CI/CD pipeline architecture', 'Cloud Infrastructure', or 'Unit Testing'.",
          suggestion: "Explicitly list deployment methodologies like GitHub Actions or AWS/GCP architecture configurations instead of generic 'cloud work'."
        },
        {
          id: "ats-2",
          type: "good",
          text: "Solid coverage of fundamental programming languages (TypeScript, Python, SQL) detected in your technical matrix."
        }
      ]
    },
    structure: {
      title: "Formatting & Structure",
      score: 92,
      description: "Evaluates standard readability, layout parsing compatibility, and chronological timeline ordering.",
      feedback: [
        {
          id: "str-1",
          type: "good",
          text: "Clean, single-column design architecture discovered. This is highly compatible with index scrapers."
        },
        {
          id: "str-2",
          type: "weak",
          text: "The 'Projects' layout header uses custom styling blocks that might break older parsing frameworks.",
          suggestion: "Use standard Markdown or explicit text headers like 'Technical Projects' instead of graphical divider bars."
        }
      ]
    }
  }
};

export function useMockAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<AnalysisReport | null>(null);

  const runAnalysis = (_file: File) => {
    setIsAnalyzing(true);
    setReport(null);

    // Simulate 2.5 second parsing engine clock latency
    setTimeout(() => {
      setIsAnalyzing(false);
      setReport(MOCK_REPORT);
    }, 2500);
  };

  const resetAnalyzer = () => {
    setReport(null);
  };

  return { isAnalyzing, report, runAnalysis, resetAnalyzer };
}