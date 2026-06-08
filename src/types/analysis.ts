export interface FeedbackItem{
    id: string;
    type: 'excellent' | 'good' | 'weak';
    text: string;
    suggestion?: string;
}

export interface MetricSection{
    title: string;
    score: number;
    description: string;
    feedback: FeedbackItem[];
}

export interface AnalysisReport{
    overallScore: number;
    summary: string;
    metrics:{
        impact: MetricSection;
        atsKeywords: MetricSection;
    structure: MetricSection;
    }
}