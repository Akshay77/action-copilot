export type PriorityLevel = "Critical" | "High" | "Medium" | "Low";

export interface CustomerRow {
  customer_id: string;
  segment_name: string;
  industry: string;
  geography: string;
  product_line: string;
  annual_value: number;
  engagement_score: number;
  churn_risk: number;
  complaint_count: number;
  renewal_days: number | null;
  recent_spend_change: number;
  campaign_response_score: number;
  recommended_action: string;
  confidence: number;
  reason: string;
}

export interface RecommendedActionItem {
  title: string;
  confidence: number;
  explanation: string;
  expectedImpact: string;
}

export interface ImpactMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ScenarioResponse {
  id: string;
  suggestedPrompt: string;
  keywords: string[];
  insightSummary: string;
  segmentName: string;
  /** Short label for header strip (full name stays in cards/table). */
  bannerLabel: string;
  customerCount: number;
  priority: PriorityLevel;
  riskOpportunityScore: number;
  segmentSnapshot: { label: string; value: string }[];
  recommendedActions: RecommendedActionItem[];
  whyThisAction: string;
  expectedImpact: ImpactMetric[];
  customers: CustomerRow[];
  defaultFilters: {
    industry: string;
    segment: string;
    geography: string;
    productLine: string;
  };
}
