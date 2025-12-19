import React, { useState, useRef, useMemo, useEffect } from 'react';
import { mainFunnelStages } from '../../data/funnelStages';
import { useDashboardStore, StageVolumes } from '../../store/dashboardStore';

// Generate stage volumes with logical flow
const generateStageVolumes = (): StageVolumes => {
  // Stage 1: Initial Outreach - Call Volume
  const callVolume = Math.floor(Math.random() * 2000 + 8000); // 8,000-10,000 calls
  
  // Stage 2: Structured Meetings (60-75% of calls)
  const structuredMeetings = Math.floor(callVolume * (Math.random() * 0.15 + 0.60));
  
  // Stage 3: Discovery Calls (65-80% of structured meetings)
  const discoveryCalls = Math.floor(structuredMeetings * (Math.random() * 0.15 + 0.65));
  
  // Stage 4: Solution Designs (70-85% of discovery calls)
  const solutionDesigns = Math.floor(discoveryCalls * (Math.random() * 0.15 + 0.70));
  
  // Stage 5: Presentations (75-90% of solution designs)
  const presentations = Math.floor(solutionDesigns * (Math.random() * 0.15 + 0.75));
  
  // Stage 6: Deals Closed (60-80% of presentations)
  const dealsClosed = Math.floor(presentations * (Math.random() * 0.20 + 0.60));
  
  return {
    1: { label: 'Calls', volume: callVolume },
    2: { label: 'Meetings', volume: structuredMeetings },
    3: { label: 'Discovery Calls', volume: discoveryCalls },
    4: { label: 'Solution Designs', volume: solutionDesigns },
    5: { label: 'Presentations', volume: presentations },
    6: { label: 'Deals Closed', volume: dealsClosed },
  };
};

// Generate conversion data based on stage volumes
const generateConversionData = (stageVolumes: StageVolumes) => {
  const conversions: { [key: string]: { volume: number; rate: number } } = {};
  
  for (let i = 0; i < mainFunnelStages.length - 1; i++) {
    const fromStage = mainFunnelStages[i].stageNo;
    const toStage = mainFunnelStages[i + 1].stageNo;
    
    const fromVolume = stageVolumes[fromStage].volume;
    const toVolume = stageVolumes[toStage].volume;
    const conversionRate = (toVolume / fromVolume) * 100;
    
    conversions[`${fromStage}-${toStage}`] = {
      volume: toVolume,
      rate: conversionRate,
    };
  }
  
  return conversions;
};

export const SalesFunnel: React.FC = () => {
  const { selectedStage, setSelectedStage, stageVolumes, setStageVolumes } = useDashboardStore();
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Generate stage volumes once and store in global state
  const generatedVolumes = useMemo(() => generateStageVolumes(), []);
  
  useEffect(() => {
    if (!stageVolumes) {
      setStageVolumes(generatedVolumes);
    }
  }, [generatedVolumes, stageVolumes, setStageVolumes]);
  
  // Use stored volumes or generated ones
  const volumes = stageVolumes || generatedVolumes;
  const conversionData = useMemo(() => generateConversionData(volumes), [volumes]);

  const handleStageClick = (stageNo: number) => {
    setSelectedStage(selectedStage === stageNo ? null : stageNo);
  };

  const isStageActive = (stageNo: number) => {
    return selectedStage === null || selectedStage === stageNo;
  };

  const isStageHovered = (stageNo: number) => {
    return hoveredStage === stageNo;
  };

  // Funnel dimensions
  const width = 750;
  const height = 700;
  const funnelWidth = 600;
  const topWidth = 500;
  const bottomWidth = 200;
  const stageHeight = height / mainFunnelStages.length;
  const gap = 4;
  const funnelCenterX = (funnelWidth - 150) / 2; // Center point for funnel

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Sales Process</h2>
      
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {mainFunnelStages.map((stage, index) => {
          // Calculate trapezoid coordinates
          const y = index * stageHeight + gap;
          const nextY = (index + 1) * stageHeight - gap;
          
          const topWidthPercent = 1 - (index / mainFunnelStages.length) * ((topWidth - bottomWidth) / topWidth);
          const bottomWidthPercent = 1 - ((index + 1) / mainFunnelStages.length) * ((topWidth - bottomWidth) / topWidth);
          
          const currentTopWidth = topWidth * topWidthPercent;
          const currentBottomWidth = topWidth * bottomWidthPercent;
          
          const x1 = (funnelWidth - currentTopWidth) / 2;
          const x2 = (funnelWidth + currentTopWidth) / 2;
          const x3 = (funnelWidth + currentBottomWidth) / 2;
          const x4 = (funnelWidth - currentBottomWidth) / 2;

          const points = `${x1},${y} ${x2},${y} ${x3},${nextY} ${x4},${nextY}`;
          
          const isActive = isStageActive(stage.stageNo);
          const isHovered = isStageHovered(stage.stageNo);
          const isSelected = selectedStage === stage.stageNo;
          
          let opacity = 1;
          if (selectedStage !== null && !isSelected) {
            opacity = 0.3;
          }
          
          let scale = 1;
          if (isHovered && selectedStage === null) {
            scale = 1.02;
          }

          return (
            <g
              key={stage.stageNo}
              onMouseEnter={() => setHoveredStage(stage.stageNo)}
              onMouseLeave={() => setHoveredStage(null)}
              onClick={() => handleStageClick(stage.stageNo)}
              style={{
                cursor: 'pointer',
                transform: `scale(${scale})`,
                transformOrigin: 'center',
                transition: 'all 0.2s ease-out',
              }}
            >
              {/* Main stage polygon */}
              <polygon
                points={points}
                fill={stage.color}
                stroke="#ffffff"
                strokeWidth="3"
                opacity={opacity}
              />
              
              {/* Stage label */}
              <text
                x={funnelWidth / 2}
                y={y + (nextY - y) / 2 - 12}
                textAnchor="middle"
                fill={stage.stageNo >= 5 ? '#ffffff' : '#1a202c'}
                fontSize="16"
                fontWeight="600"
                opacity={opacity}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {stage.stageName}
              </text>
              
              {/* Stage volume */}
              <text
                x={funnelWidth / 2}
                y={y + (nextY - y) / 2 + 10}
                textAnchor="middle"
                fill={stage.stageNo >= 5 ? '#e0e7ff' : '#4B5563'}
                fontSize="20"
                fontWeight="700"
                opacity={opacity}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {volumes[stage.stageNo].volume.toLocaleString()}
              </text>
              
              {/* Volume label */}
              <text
                x={funnelWidth / 2}
                y={y + (nextY - y) / 2 + 28}
                textAnchor="middle"
                fill={stage.stageNo >= 5 ? '#c7d2fe' : '#6B7280'}
                fontSize="12"
                fontWeight="500"
                opacity={opacity}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {volumes[stage.stageNo].label}
              </text>
              
              {/* Hover effect border */}
              {isHovered && selectedStage === null && (
                <polygon
                  points={points}
                  fill="none"
                  stroke="#1969C3"
                  strokeWidth="4"
                  opacity={0.8}
                />
              )}
              
              {/* Selected effect border */}
              {isSelected && (
                <polygon
                  points={points}
                  fill="none"
                  stroke="#FF6B35"
                  strokeWidth="5"
                  opacity={1}
                />
              )}
            </g>
          );
        })}
        
        {/* Conversion Rate Callouts */}
        {mainFunnelStages.map((stage, index) => {
          if (index === mainFunnelStages.length - 1) return null; // No conversion after last stage
          
          const nextStage = mainFunnelStages[index + 1];
          const conversionKey = `${stage.stageNo}-${nextStage.stageNo}`;
          const conversion = conversionData[conversionKey];
          
          if (!conversion) return null;
          
          // Position between stages
          const y = (index + 1) * stageHeight;
          const x = funnelWidth + 60; // Position to the right of funnel
          
          const isRelevant = selectedStage === null || 
                            selectedStage === stage.stageNo || 
                            selectedStage === nextStage.stageNo;
          
          return (
            <g key={`conversion-${conversionKey}`} opacity={isRelevant ? 1 : 0.3}>
              {/* Background box */}
              <rect
                x={x - 60}
                y={y - 18}
                width="120"
                height="36"
                rx="6"
                fill="white"
                stroke="#E5E7EB"
                strokeWidth="1.5"
              />
              
              {/* Arrow indicator */}
              <path
                d={`M ${x - 70} ${y} L ${x - 62} ${y}`}
                stroke="#9CA3AF"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              
              {/* Volume */}
              <text
                x={x}
                y={y - 3}
                textAnchor="middle"
                fill="#1F2937"
                fontSize="14"
                fontWeight="700"
              >
                {conversion.volume.toLocaleString()}
              </text>
              
              {/* Percentage */}
              <text
                x={x}
                y={y + 12}
                textAnchor="middle"
                fill="#059669"
                fontSize="12"
                fontWeight="600"
              >
                {conversion.rate.toFixed(1)}%
              </text>
            </g>
          );
        })}
        
        {/* Arrow marker definition */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#9CA3AF" />
          </marker>
        </defs>
      </svg>
      
      {selectedStage !== null && (
        <button
          onClick={() => setSelectedStage(null)}
          className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium transition-colors"
        >
          Clear Selection
        </button>
      )}
    </div>
  );
};

