import type { FunnelStage } from '../types';

export const funnelStages: FunnelStage[] = [
  {
    stageNo: 0,
    stageName: 'Funnel Inputs',
    stepRefNo: 1,
    stepName: 'Account Planning',
    kpis: [
      'Multi-LOB Pursuit Plan',
      'Pod engagement',
      'Conversion Rate from initial outreach to closed deal',
      'Account intel score (complete and recently-validated)'
    ]
  },
  {
    stageNo: 0,
    stageName: 'Funnel Inputs',
    stepRefNo: 2,
    stepName: 'Programs',
    kpis: ['Conversion Rate of Program-generated initial outreach trigger to won deals']
  },
  {
    stageNo: 0,
    stageName: 'Funnel Inputs',
    stepRefNo: 2,
    stepName: 'Systematic Outreach',
    kpis: ['Conversion Rate of Systematic outreach attempts from initial outreach to closed deal']
  },
  {
    stageNo: 0,
    stageName: 'Funnel Inputs',
    stepRefNo: 3,
    stepName: 'Inbound Leads',
    kpis: ['Conversion Rate from inbound lead to closed deal']
  },
  {
    stageNo: 1,
    stageName: 'Initial Outreach',
    stepRefNo: 5,
    stepName: 'Initial Outreach',
    kpis: [
      'Outbound calls (volume, duration, quality)',
      'Outbound emails',
      'LinkedIn outreach (volume, quality)',
      'Initial pitch score',
      'Conversion to scheduled meeting'
    ]
  },
  {
    stageNo: 2,
    stageName: 'Structured Demand Gen Interactions / General Discovery',
    stepRefNo: 7,
    stepName: 'Structured Interaction',
    kpis: ['Use of prescribed collateral', 'Product / Solution messaging score']
  },
  {
    stageNo: 3,
    stageName: 'Targeted Discovery',
    stepRefNo: 12,
    stepName: 'Discovery (Pain, Goals, Outcomes)',
    kpis: ['Specialists engaged', "Cross-sell oppty's ID'd"]
  },
  {
    stageNo: 3,
    stageName: 'Targeted Discovery',
    stepRefNo: 13,
    stepName: 'Business Case / ROI Draft',
    kpis: ['Specialists engaged', 'Quality of ROI / TCO analysis']
  },
  {
    stageNo: 4,
    stageName: 'Solution Design',
    stepRefNo: 14,
    stepName: 'Solution Architecting',
    kpis: ['Solution outcomes tied to business value (TCO/ROI)', 'Number of config iterations']
  },
  {
    stageNo: 4,
    stageName: 'Solution Design',
    stepRefNo: 17,
    stepName: 'Proposal Development',
    kpis: ['Proposal score (readiness, completeness)']
  },
  {
    stageNo: 5,
    stageName: 'Present and Defend',
    stepRefNo: 16,
    stepName: 'POC / POV',
    kpis: ['Conversion Rate from Present and Defend to Closed/Won']
  },
  {
    stageNo: 5,
    stageName: 'Present and Defend',
    stepRefNo: 18,
    stepName: 'Negotiation and Defence',
    kpis: ['Special pricing requests']
  },
  {
    stageNo: 6,
    stageName: 'Negotiate & Close',
    stepRefNo: 19,
    stepName: 'Contract and Procurement',
    kpis: []
  },
  {
    stageNo: 6,
    stageName: 'Negotiate & Close',
    stepRefNo: 20,
    stepName: 'Closed / Won Handoff',
    kpis: ['Selling the portfolio', '# Net new buyers']
  }
];

export const getUniqueStages = (): { stageNo: number; stageName: string; stepCount: number }[] => {
  const stageMap = new Map<number, { stageName: string; stepCount: number }>();
  
  funnelStages.forEach(stage => {
    const existing = stageMap.get(stage.stageNo);
    if (existing) {
      existing.stepCount++;
    } else {
      stageMap.set(stage.stageNo, { stageName: stage.stageName, stepCount: 1 });
    }
  });

  return Array.from(stageMap.entries()).map(([stageNo, data]) => ({
    stageNo,
    stageName: data.stageName,
    stepCount: data.stepCount
  }));
};

