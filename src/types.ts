export interface SurveyResponse {
  email: string;
  division: string;
  confidenceBefore: number;
  confidenceAfter: number;
  govTech: number;
  vibe: number;
  overallValue: number;
  comments: string;
  timestamp: string;
}

export interface DashboardData {
  count: number;
  avgBefore: number;
  avgAfter: number;
  uplift: number;
  followUpCount: number;
  govTechAvg: number;
  vibeAvg: number;
  overallValueAvg: number;
  comments: { text: string; division: string }[];
  aiInsight: string;
}
