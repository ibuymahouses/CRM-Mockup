import React from 'react';
import { useDashboardStore } from '../../store/dashboardStore';
import { funnelStages } from '../../data/funnelStages';
import { BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react';

// Parse KPI name to extract sub-metrics from parentheses
const parseKPIName = (kpiName: string): { baseName: string; subMetrics: string[] } => {
  const match = kpiName.match(/^(.+?)\s*\(([^)]+)\)$/);
  if (match) {
    const baseName = match[1].trim();
    const subMetrics = match[2].split(/[,\/]/).map(s => s.trim());
    return { baseName, subMetrics };
  }
  return { baseName: kpiName, subMetrics: [] };
};

// Determine format based on sub-metric name
const getSubMetricFormat = (subMetric: string): string => {
  const lower = subMetric.toLowerCase();
  if (lower.includes('quality') || lower.includes('readiness') || lower.includes('completeness')) {
    return 'grade';
  }
  if (lower.includes('duration') || lower.includes('time')) {
    return 'duration';
  }
  if (lower.includes('volume') || lower.includes('count') || lower.includes('number')) {
    return 'number';
  }
  if (lower.includes('score') || lower.includes('rate')) {
    return 'number';
  }
  if (lower.includes('roi') || lower.includes('tco')) {
    return 'percentage';
  }
  return 'number';
};

// Generate mock value based on format
const generateMockValue = (format?: string, subMetricType?: string): { value: string; rawValue: number } => {
  switch (format) {
    case 'percentage':
      const pct = Math.random() * 40 + 50; // 50-90%
      return { value: `${pct.toFixed(1)}%`, rawValue: pct };
    case 'currency':
      const curr = Math.random() * 500000 + 50000; // $50K-$550K
      return { value: `$${(curr / 1000).toFixed(0)}K`, rawValue: curr };
    case 'duration':
      if (subMetricType === 'call') {
        // Call duration in minutes
        const mins = Math.floor(Math.random() * 20 + 3); // 3-23 minutes
        return { value: `${mins} min`, rawValue: mins };
      }
      const days = Math.floor(Math.random() * 50 + 20); // 20-70 days
      return { value: `${days} days`, rawValue: days };
    case 'grade':
      // Letter grades A+ to C
      const grades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C'];
      const gradeIndex = Math.floor(Math.random() * grades.length);
      return { value: grades[gradeIndex], rawValue: gradeIndex };
    case 'number':
    default:
      const num = Math.floor(Math.random() * 500 + 50); // 50-550
      return { value: num.toLocaleString(), rawValue: num };
  }
};

// Generate trend (up/down/flat)
const generateTrend = (): { direction: 'up' | 'down' | 'flat'; value: number } => {
  const rand = Math.random();
  if (rand > 0.65) {
    return { direction: 'up', value: Math.random() * 15 + 2 }; // 2-17% up
  } else if (rand > 0.3) {
    return { direction: 'down', value: Math.random() * 10 + 1 }; // 1-11% down
  } else {
    return { direction: 'flat', value: Math.random() * 2 - 1 }; // -1% to 1%
  }
};

export const KPIDashboard: React.FC = () => {
  const { selectedStage, filters } = useDashboardStore();

  const selectedStageInfo = selectedStage !== null 
    ? funnelStages.find(s => s.stageNo === selectedStage)
    : null;

  // Only show KPIs if a stage is selected
  if (selectedStage === null) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <BarChart3 size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Select a Funnel Stage
          </h3>
          <p className="text-gray-500">
            Click on a stage in the funnel to view its specific KPIs and metrics
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          {selectedStageInfo?.stageName || 'Stage Details'}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {filters.segments.length > 0
            ? `Filtered by: ${filters.segments.join(', ')}`
            : 'All segments'}
        </p>
      </div>

      {/* Display Steps and KPIs from CSV */}
      {selectedStageInfo?.steps.map((step, stepIndex) => (
        <div key={stepIndex} className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-3">
            {step.stepName}
          </h3>
          
          {step.kpis.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No KPIs defined for this step</p>
          ) : (
            <div className="space-y-4">
              {step.kpis.map((kpi, kpiIndex) => {
                const { baseName, subMetrics } = parseKPIName(kpi.name);
                
                // If no sub-metrics, display as single KPI
                if (subMetrics.length === 0) {
                  const mockData = generateMockValue(kpi.format);
                  const trend = generateTrend();
                  
                  return (
                    <div 
                      key={kpiIndex} 
                      className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-600 mb-1">{kpi.name}</h4>
                          <div className="text-2xl font-bold text-gray-900">{mockData.value}</div>
                        </div>
                        <div className="text-xs text-gray-400 uppercase bg-gray-100 px-2 py-1 rounded">
                          {kpi.format || 'metric'}
                        </div>
                      </div>
                      
                      {/* Trend indicator */}
                      <div className="flex items-center gap-2 mt-2">
                        {trend.direction === 'up' && (
                          <>
                            <TrendingUp size={14} className="text-green-600" />
                            <span className="text-xs text-green-600 font-medium">
                              +{trend.value.toFixed(1)}% vs last period
                            </span>
                          </>
                        )}
                        {trend.direction === 'down' && (
                          <>
                            <TrendingDown size={14} className="text-red-600" />
                            <span className="text-xs text-red-600 font-medium">
                              -{trend.value.toFixed(1)}% vs last period
                            </span>
                          </>
                        )}
                        {trend.direction === 'flat' && (
                          <>
                            <Minus size={14} className="text-gray-400" />
                            <span className="text-xs text-gray-500 font-medium">
                              {trend.value > 0 ? '+' : ''}{trend.value.toFixed(1)}% vs last period
                            </span>
                          </>
                        )}
                      </div>

                      {/* Visual bar for percentage/numeric KPIs */}
                      {(kpi.format === 'percentage' || kpi.format === 'number') && (
                        <div className="mt-3 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              kpi.format === 'percentage' 
                                ? 'bg-primary-600' 
                                : 'bg-green-600'
                            }`}
                            style={{ 
                              width: kpi.format === 'percentage' 
                                ? `${mockData.rawValue}%` 
                                : `${Math.min((mockData.rawValue / 600) * 100, 100)}%` 
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                }
                
                // Display with sub-metrics
                return (
                  <div key={kpiIndex} className="border border-gray-200 rounded-lg p-4 bg-white">
                    <h4 className="text-base font-semibold text-gray-800 mb-3">{baseName}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {subMetrics.map((subMetric, subIndex) => {
                        const subFormat = getSubMetricFormat(subMetric);
                        const mockData = generateMockValue(
                          subFormat, 
                          baseName.toLowerCase().includes('call') ? 'call' : undefined
                        );
                        const trend = generateTrend();
                        
                        return (
                          <div 
                            key={subIndex}
                            className="bg-gradient-to-r from-blue-50 to-white rounded-md p-3 border border-blue-100"
                          >
                            <div className="flex justify-between items-start mb-1">
                              <div className="flex-1">
                                <h5 className="text-sm font-medium text-gray-700 capitalize">
                                  {subMetric}
                                </h5>
                                <div className="text-xl font-bold text-gray-900 mt-1">
                                  {mockData.value}
                                </div>
                              </div>
                              <div className="text-xs text-gray-400 uppercase bg-white px-2 py-1 rounded border border-gray-200">
                                {subFormat}
                              </div>
                            </div>
                            
                            {/* Trend indicator for non-grade metrics */}
                            {subFormat !== 'grade' && (
                              <div className="flex items-center gap-2 mt-1">
                                {trend.direction === 'up' && (
                                  <>
                                    <TrendingUp size={12} className="text-green-600" />
                                    <span className="text-xs text-green-600 font-medium">
                                      +{trend.value.toFixed(1)}%
                                    </span>
                                  </>
                                )}
                                {trend.direction === 'down' && (
                                  <>
                                    <TrendingDown size={12} className="text-red-600" />
                                    <span className="text-xs text-red-600 font-medium">
                                      -{trend.value.toFixed(1)}%
                                    </span>
                                  </>
                                )}
                                {trend.direction === 'flat' && (
                                  <>
                                    <Minus size={12} className="text-gray-400" />
                                    <span className="text-xs text-gray-500 font-medium">
                                      {trend.value > 0 ? '+' : ''}{trend.value.toFixed(1)}%
                                    </span>
                                  </>
                                )}
                              </div>
                            )}
                            
                            {/* Visual bar for numeric metrics */}
                            {(subFormat === 'number' || subFormat === 'percentage') && (
                              <div className="mt-2 bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="h-1.5 rounded-full transition-all bg-primary-600"
                                  style={{ 
                                    width: subFormat === 'percentage' 
                                      ? `${mockData.rawValue}%` 
                                      : `${Math.min((mockData.rawValue / 600) * 100, 100)}%` 
                                  }}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

