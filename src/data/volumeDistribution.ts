import { StageVolumes } from '../store/dashboardStore';

// Define distribution percentages for each segment (must sum to 100%)
export const segmentDistribution: Record<string, number> = {
  'SB': 0.10,           // 10%
  'MB': 0.15,           // 15%
  'Public': 0.25,       // 25%
  'ENT / DTS': 0.50,    // 50%
};

// Define distribution percentages for each region (must sum to 100%)
export const regionDistribution: Record<string, number> = {
  'americas': 0.45,     // 45%
  'emea': 0.35,         // 35%
  'apj': 0.20,          // 20%
};

// Generate base volumes (unfiltered - full scale)
const generateBaseVolumes = (): StageVolumes => {
  const baseCallVolume = Math.floor(Math.random() * 2000000 + 8000000); // 8M-10M
  
  const baseMeetings = Math.floor(baseCallVolume * (Math.random() * 0.05 + 0.28));
  const baseDiscovery = Math.floor(baseMeetings * (Math.random() * 0.05 + 0.18));
  const baseSolutions = Math.floor(baseDiscovery * (Math.random() * 0.10 + 0.35));
  const basePresentations = Math.floor(baseSolutions * (Math.random() * 0.10 + 0.45));
  const baseDeals = Math.floor(basePresentations * (Math.random() * 0.10 + 0.45));
  
  return {
    1: { label: 'Calls', volume: baseCallVolume },
    2: { label: 'Meetings', volume: baseMeetings },
    3: { label: 'Discovery Calls', volume: baseDiscovery },
    4: { label: 'Solution Designs', volume: baseSolutions },
    5: { label: 'Presentations', volume: basePresentations },
    6: { label: 'Deals Closed', volume: baseDeals },
  };
};

// Calculate filtered volumes based on selected segments and regions
export const calculateFilteredVolumes = (
  baseVolumes: StageVolumes,
  selectedSegments: string[],
  selectedRegions: string[]
): StageVolumes => {
  // If no filters, return full volumes
  if (selectedSegments.length === 0 && selectedRegions.length === 0) {
    return baseVolumes;
  }
  
  // Calculate segment multiplier
  let segmentMultiplier = 1;
  if (selectedSegments.length > 0) {
    segmentMultiplier = selectedSegments.reduce((sum, seg) => {
      return sum + (segmentDistribution[seg] || 0);
    }, 0);
  }
  
  // Calculate region multiplier
  let regionMultiplier = 1;
  if (selectedRegions.length > 0) {
    regionMultiplier = selectedRegions.reduce((sum, reg) => {
      return sum + (regionDistribution[reg] || 0);
    }, 0);
  }
  
  // Apply both multipliers (they multiply because they're independent dimensions)
  const totalMultiplier = segmentMultiplier * regionMultiplier;
  
  // Apply multiplier to all stages
  return {
    1: { ...baseVolumes[1], volume: Math.floor(baseVolumes[1].volume * totalMultiplier) },
    2: { ...baseVolumes[2], volume: Math.floor(baseVolumes[2].volume * totalMultiplier) },
    3: { ...baseVolumes[3], volume: Math.floor(baseVolumes[3].volume * totalMultiplier) },
    4: { ...baseVolumes[4], volume: Math.floor(baseVolumes[4].volume * totalMultiplier) },
    5: { ...baseVolumes[5], volume: Math.floor(baseVolumes[5].volume * totalMultiplier) },
    6: { ...baseVolumes[6], volume: Math.floor(baseVolumes[6].volume * totalMultiplier) },
  };
};

// Store base volumes as a singleton
let cachedBaseVolumes: StageVolumes | null = null;

export const getBaseVolumes = (): StageVolumes => {
  if (!cachedBaseVolumes) {
    cachedBaseVolumes = generateBaseVolumes();
  }
  return cachedBaseVolumes;
};

// Reset cached volumes (useful for regenerating data)
export const resetBaseVolumes = (): void => {
  cachedBaseVolumes = null;
};

