import { create } from 'zustand';
import { HierarchyFilter, TargetSetting } from '../types';

export interface StageVolumes {
  [key: number]: { label: string; volume: number };
}

interface DashboardState {
  // Selected funnel stage
  selectedStage: number | null;
  setSelectedStage: (stage: number | null) => void;

  // Stage volumes
  stageVolumes: StageVolumes | null;
  setStageVolumes: (volumes: StageVolumes) => void;

  // Hierarchy filters
  filters: HierarchyFilter;
  setFilters: (filters: Partial<HierarchyFilter>) => void;
  resetFilters: () => void;

  // Target settings
  targets: TargetSetting[];
  addTarget: (target: TargetSetting) => void;
  updateTarget: (index: number, target: TargetSetting) => void;
  removeTarget: (index: number) => void;

  // Time period
  timePeriod: 'QTD' | 'YTD' | 'L12M' | 'Custom';
  setTimePeriod: (period: 'QTD' | 'YTD' | 'L12M' | 'Custom') => void;

  // View mode
  viewMode: 'segment' | 'motion' | 'region';
  setViewMode: (mode: 'segment' | 'motion' | 'region') => void;
}

const defaultFilters: HierarchyFilter = {
  segments: [],
  motions: [],
  regions: [],
  countries: [],
};

export const useDashboardStore = create<DashboardState>((set) => ({
  selectedStage: null,
  setSelectedStage: (stage) => set({ selectedStage: stage }),

  stageVolumes: null,
  setStageVolumes: (volumes) => set({ stageVolumes: volumes }),

  filters: defaultFilters,
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  resetFilters: () => set({ filters: defaultFilters }),

  targets: [],
  addTarget: (target) =>
    set((state) => ({
      targets: [...state.targets, target],
    })),
  updateTarget: (index, target) =>
    set((state) => ({
      targets: state.targets.map((t, i) => (i === index ? target : t)),
    })),
  removeTarget: (index) =>
    set((state) => ({
      targets: state.targets.filter((_, i) => i !== index),
    })),

  timePeriod: 'QTD',
  setTimePeriod: (period) => set({ timePeriod: period }),

  viewMode: 'segment',
  setViewMode: (mode) => set({ viewMode: mode }),
}));
