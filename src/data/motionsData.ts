import type { SalesMotion } from '../types';

export const salesMotions: SalesMotion[] = [
  { motionId: 1, segment: 'SB', motionName: "Call center-like 'Hunter'", buyerType: 'New', lob: 'CSG focus' },
  { motionId: 2, segment: 'MB', motionName: "R&D 'Farm & Seed'", buyerType: 'Existing', lob: 'Mix' },
  { motionId: 3, segment: 'MB', motionName: 'Field', buyerType: 'Existing', lob: 'ISG' },
  { motionId: 4, segment: 'Public', motionName: 'Contract Vehicle Acquisition', buyerType: 'New', lob: 'Mix' },
  { motionId: 5, segment: 'Public', motionName: "'Hunting' and Expanding Share of Wallet once on the Contract Vehicle", buyerType: 'Existing', lob: 'Mix' },
  { motionId: 6, segment: 'Public', motionName: 'Low-touch renewal (within contract vehicle)', buyerType: 'Existing', lob: 'Mix' },
  { motionId: 7, segment: 'ENT / DTS', motionName: 'True Acquisition', buyerType: 'New', lob: 'CSG' },
  { motionId: 8, segment: 'ENT / DTS', motionName: 'True Acquisition', buyerType: 'New', lob: 'ISG' },
  { motionId: 9, segment: 'ENT / DTS', motionName: 'LOB Acquisition', buyerType: 'Existing', lob: 'Server & Storage' },
  { motionId: 10, segment: 'ENT / DTS', motionName: 'LOB Acquisition', buyerType: 'Existing', lob: 'CSG' },
  { motionId: 11, segment: 'ENT / DTS', motionName: 'Velocity (<$100k deals)', buyerType: 'Existing', lob: 'Mix' },
  { motionId: 12, segment: 'ENT / DTS', motionName: '<$1M deal / medium bid & renewal', buyerType: 'Existing', lob: 'Mix' },
  { motionId: 13, segment: 'ENT / DTS', motionName: '>$1M large bid (R&D, renewals)', buyerType: 'Existing', lob: 'CSG' },
  { motionId: 14, segment: 'ENT / DTS', motionName: '>$1M large bid (R&D, renewals)', buyerType: 'Existing – Direct', lob: 'Server & Storage' },
  { motionId: 15, segment: 'ENT / DTS', motionName: '>$1M large bid (R&D, renewals)', buyerType: 'Existing – Channel', lob: 'Storage' },
  { motionId: 16, segment: 'ENT / DTS', motionName: 'AI ENT Solutions', buyerType: 'Existing', lob: 'Server' },
  { motionId: 17, segment: 'ENT / DTS', motionName: 'Server sales for AI Select customers', buyerType: 'Existing', lob: 'Server' }
];

export const getSegmentBreakdown = (): { segment: string; count: number }[] => {
  const segmentMap = new Map<string, number>();
  
  salesMotions.forEach(motion => {
    segmentMap.set(motion.segment, (segmentMap.get(motion.segment) || 0) + 1);
  });

  return Array.from(segmentMap.entries()).map(([segment, count]) => ({
    segment,
    count
  }));
};

export const getBuyerTypeBreakdown = (): { buyerType: string; count: number }[] => {
  const buyerMap = new Map<string, number>();
  
  salesMotions.forEach(motion => {
    buyerMap.set(motion.buyerType, (buyerMap.get(motion.buyerType) || 0) + 1);
  });

  return Array.from(buyerMap.entries()).map(([buyerType, count]) => ({
    buyerType,
    count
  }));
};

export const getLobBreakdown = (): { lob: string; count: number }[] => {
  const lobMap = new Map<string, number>();
  
  salesMotions.forEach(motion => {
    lobMap.set(motion.lob, (lobMap.get(motion.lob) || 0) + 1);
  });

  return Array.from(lobMap.entries()).map(([lob, count]) => ({
    lob,
    count
  }));
};

