import { FunnelStage, FunnelStep } from '../types';

// Data from "funnell stages steps and kpis.csv"
export const funnelStages: FunnelStage[] = [
  {
    stageNo: 0,
    stageName: 'Funnel Inputs',
    color: '#E8F0F9',
    steps: [
      {
        stepRefNo: 1,
        stepName: 'Account Planning',
        kpis: [
          { name: 'Multi-LOB Pursuit Plan', format: 'number' },
          { name: 'Pod engagement', format: 'number' },
          { name: 'Conversion Rate from initial outreach to closed deal', format: 'percentage' },
          { name: 'Account intel score (complete and recently-validated)', format: 'number' },
        ],
      },
      {
        stepRefNo: 2,
        stepName: 'Programs',
        kpis: [
          { name: 'Conversion Rate of Program-generated initial outreach trigger to won deals', format: 'percentage' },
        ],
      },
      {
        stepRefNo: 2,
        stepName: 'Systematic Outreach',
        kpis: [
          { name: 'Conversion Rate of Systematic outreach attempts from initial outreach to closed deal', format: 'percentage' },
        ],
      },
      {
        stepRefNo: 3,
        stepName: 'Inbound Leads',
        kpis: [
          { name: 'Conversion Rate from inbound lead to closed deal', format: 'percentage' },
        ],
      },
    ],
  },
  {
    stageNo: 1,
    stageName: 'Initial Outreach',
    color: '#A3C3E7',
    steps: [
      {
        stepRefNo: 5,
        stepName: 'Initial Outreach',
        kpis: [
          { name: 'Outbound calls (volume, duration, quality)', format: 'number' },
          { name: 'Outbound emails', format: 'number' },
          { name: 'LinkedIn outreach (volume, quality)', format: 'number' },
          { name: 'Initial pitch score', format: 'number' },
          { name: 'Conversion to scheduled meeting', format: 'percentage' },
        ],
      },
    ],
  },
  {
    stageNo: 2,
    stageName: 'Structured Demand Gen Interactions / General Discovery',
    color: '#75A5DB',
    steps: [
      {
        stepRefNo: 7,
        stepName: 'Structured Interaction',
        kpis: [
          { name: 'Use of prescribed collateral', format: 'percentage' },
          { name: 'Product / Solution messaging score', format: 'number' },
        ],
      },
    ],
  },
  {
    stageNo: 3,
    stageName: 'Targeted Discovery',
    color: '#4787CF',
    steps: [
      {
        stepRefNo: 12,
        stepName: 'Discovery (Pain, Goals, Outcomes)',
        kpis: [
          { name: 'Specialists engaged', format: 'number' },
          { name: 'Cross-sell oppty\'s ID\'d', format: 'number' },
        ],
      },
      {
        stepRefNo: 13,
        stepName: 'Business Case / ROI Draft',
        kpis: [
          { name: 'Specialists engaged', format: 'number' },
          { name: 'Quality of ROI / TCO analysis', format: 'number' },
        ],
      },
    ],
  },
  {
    stageNo: 4,
    stageName: 'Solution Design',
    color: '#1969C3',
    steps: [
      {
        stepRefNo: 14,
        stepName: 'Solution Architecting',
        kpis: [
          { name: 'Solution outcomes tied to business value (TCO/ROI)', format: 'number' },
          { name: 'Number of config iterations', format: 'number' },
        ],
      },
      {
        stepRefNo: 17,
        stepName: 'Proposal Development',
        kpis: [
          { name: 'Proposal score (readiness, completeness)', format: 'number' },
        ],
      },
    ],
  },
  {
    stageNo: 5,
    stageName: 'Present and Defend',
    color: '#0F3D6F',
    steps: [
      {
        stepRefNo: 16,
        stepName: 'POC / POV',
        kpis: [
          { name: 'Conversion Rate from Present and Defend to Closed/Won', format: 'percentage' },
        ],
      },
      {
        stepRefNo: 18,
        stepName: 'Negotiation and Defence',
        kpis: [
          { name: 'Special pricing requests', format: 'number' },
        ],
      },
    ],
  },
  {
    stageNo: 6,
    stageName: 'Negotiate & Close',
    color: '#051122',
    steps: [
      {
        stepRefNo: 19,
        stepName: 'Contract and Procurement',
        kpis: [],
      },
      {
        stepRefNo: 20,
        stepName: 'Closed / Won Handoff',
        kpis: [
          { name: 'Selling the portfolio', format: 'number' },
          { name: '# Net new buyers', format: 'number' },
        ],
      },
    ],
  },
];

// Exclude stage 0 (Funnel Inputs) from the main funnel visualization
export const mainFunnelStages = funnelStages.filter(s => s.stageNo > 0);

