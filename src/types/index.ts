export interface KPI {
  name: string;
  format?: string;
}

export interface FunnelStep {
  stepRefNo: number;
  stepName: string;
  kpis: KPI[];
}

export interface FunnelStage {
  stageNo: number;
  stageName: string;
  color: string;
  steps: FunnelStep[];
}

export interface SalesMotion {
  motionId: number;
  segment: string;
  motionName: string;
  buyerType: string;
  lob: string;
}

export interface HierarchyFilter {
  segments: string[];
  motions: string[];
  regions: string[];
  countries: string[];
}

export interface TargetSetting {
  stage: number;
  segment: string;
  targetValue: number;
  currentValue: number;
  unit: string;
}

export interface DashboardMetrics {
  totalMotions: number;
  totalStages: number;
  segmentBreakdown: Record<string, number>;
  buyerTypeBreakdown: Record<string, number>;
}
