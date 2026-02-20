import React, { memo } from 'react';
import {
  BaseEdge,
  EdgeProps,
  getSmoothStepPath,
  getBezierPath,
  getStraightPath,
  EdgeLabelRenderer,
} from '@xyflow/react';
import { useMindMapStore } from '../stores/mindMapStore';

interface AdvancedEdgeData {
  label?: string;
  animated?: boolean;
  color?: string;
  type?: string;
  edgeType?: string;
  arrowType?: 'none' | 'start' | 'end' | 'both';
  strokeWidth?: number;
  dashed?: boolean;
  animationColor?: string;
  animationSpeed?: number;
  animationSize?: number;
  animationDirection?: 'forward' | 'reverse' | 'alternate';
  animationStyle?: 'arrow' | 'circle' | 'emoji';
  animationEmoji?: string;
  style?: React.CSSProperties;
  markerEnd?: string;
  markerStart?: string;
}

const AdvancedEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
  animated,
}) => {
  const edgeData = data as unknown as AdvancedEdgeData;
  
  const {
    defaultEdgeType,
    edgeAnimations,
    animationsEnabled,
    edgeLabels,
    edgeMarkers,
    deleteEdgeOnDrop,
    colorMode,
    defaultEdgeColor,
  } = useMindMapStore();

  // Calculate edge path based on type
  const getEdgePath = () => {
    const commonProps = {
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    };

    // Use edge-specific type or fall back to default
    const edgeType = edgeData?.type || edgeData?.edgeType || defaultEdgeType;
    
    switch (edgeType) {
      case 'straight':
        return getStraightPath(commonProps);
      case 'step':
      case 'smoothstep':
        return getSmoothStepPath({
          ...commonProps,
          borderRadius: edgeType === 'smoothstep' ? 20 : 0,
        });
      case 'bezier':
        return getBezierPath(commonProps);
      default:
        return getSmoothStepPath({ ...commonProps, borderRadius: 20 });
    }
  };

  const [edgePath, labelX, labelY] = getEdgePath();

  // Edge styling with better visibility and proper data handling
  const getCurrentStrokeWidth = () => {
    return edgeData?.strokeWidth || 
           (typeof edgeData?.style?.strokeWidth === 'number' ? edgeData.style.strokeWidth : 3);
  };

  const edgeStyle: React.CSSProperties = {
    stroke: selected 
      ? '#3B82F6' 
      : edgeData?.color || edgeData?.style?.stroke || defaultEdgeColor || (colorMode === 'dark' ? '#9CA3AF' : '#4B5563'),
    strokeWidth: selected 
      ? Math.max(getCurrentStrokeWidth() + 1, 4) 
      : getCurrentStrokeWidth(),
    strokeDasharray: edgeData?.dashed 
      ? '8,5' 
      : edgeData?.style?.strokeDasharray === '8,5' 
        ? '8,5' 
        : 'none',
    ...edgeData?.style,
  };

  // Determine if edge should be animated
  const isAnimated = ((edgeAnimations && animationsEnabled) || (animated || edgeData?.animated));

  // Enhanced marker configuration based on arrow type
  const arrowType = edgeData?.arrowType || 'end';
  const markerStart = (arrowType === 'start' || arrowType === 'both') ? `url(#arrow-start-${id})` : undefined;
  const markerEnd = (arrowType === 'end' || arrowType === 'both') ? `url(#arrow-end-${id})` : undefined;

  return (
    <>
      {/* Custom Marker Definitions */}
      <defs>
        {/* End Arrow */}
        <marker
          id={`arrow-end-${id}`}
          markerWidth="12"
          markerHeight="12"
          refX="10"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path
            d="M0,0 L0,6 L9,3 z"
            fill={edgeStyle.stroke as string}
            stroke={edgeStyle.stroke as string}
          />
        </marker>
        
        {/* Start Arrow */}
        <marker
          id={`arrow-start-${id}`}
          markerWidth="12"
          markerHeight="12"
          refX="2"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path
            d="M9,0 L9,6 L0,3 z"
            fill={edgeStyle.stroke as string}
            stroke={edgeStyle.stroke as string}
          />
        </marker>
      </defs>

      <BaseEdge
        id={id as string}
        path={edgePath}
        style={{
          ...edgeStyle,
          ...(isAnimated ? {
            strokeDasharray: '5,5',
            animation: 'dashdraw 0.5s linear infinite',
          } : {})
        }}
        markerStart={markerStart}
        markerEnd={markerEnd}
        interactionWidth={20}
      />
      
      {/* Edge Label */}
      {edgeLabels && (edgeData?.label || selected) && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan"
          >
            <div className={`
              px-3 py-1.5 text-sm font-medium rounded-full border-2
              ${selected 
                ? 'bg-blue-500 text-white border-blue-300' 
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
              }
              shadow-lg hover:shadow-xl transition-all duration-200
            `}>
              {edgeData?.label || 'Connection'}
              {selected && (
                <button
                  className="ml-2 text-white hover:text-red-200 font-bold"
                  onClick={() => {
                    // Delete edge functionality
                    console.log('Delete edge:', id);
                  }}
                  title="Delete Edge"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}

      {/* Animated Flow Indicator */}
      {((edgeAnimations && animationsEnabled) || (animated || edgeData?.animated)) && (
        <>
          {/* Render animation based on style */}
          {edgeData?.animationStyle === 'emoji' ? (
            // Emoji Animation
            <text
              fontSize={`${(edgeData?.animationSize || 4) * 3}px`}
              textAnchor="middle"
              dominantBaseline="middle"
              className="opacity-90"
            >
              {edgeData?.animationEmoji || '🔥'}
              <animateMotion
                dur={`${edgeData?.animationSpeed || 2}s`}
                repeatCount="indefinite"
                path={edgePath}
                calcMode="linear"
                keyPoints={edgeData?.animationDirection === 'reverse' ? '1;0' : '0;1'}
                keyTimes="0;1"
              />
              {edgeData?.animationDirection === 'alternate' && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="0;360;0"
                  dur={`${(edgeData?.animationSpeed || 2) * 2}s`}
                  repeatCount="indefinite"
                />
              )}
            </text>
          ) : edgeData?.animationStyle === 'arrow' ? (
            // Animated Arrow Pointer (different from static edge arrows)
            <g className="opacity-80">
              <path
                d="M-4,-2 L4,0 L-4,2 Z"
                fill={edgeData?.animationColor || edgeStyle.stroke as string}
                transform={`scale(${(edgeData?.animationSize || 4) / 3})`}
              >
                <animateMotion
                  dur={`${edgeData?.animationSpeed || 2}s`}
                  repeatCount="indefinite"
                  path={edgePath}
                  rotate="auto"
                  calcMode="linear"
                  keyPoints={edgeData?.animationDirection === 'reverse' ? '1;0' : '0;1'}
                  keyTimes="0;1"
                />
                {edgeData?.animationDirection === 'alternate' && (
                  <animate
                    attributeName="opacity"
                    values="0.8;0.3;0.8"
                    dur={`${(edgeData?.animationSpeed || 2) * 2}s`}
                    repeatCount="indefinite"
                  />
                )}
              </path>
            </g>
          ) : (
            // Circle Animation (default)
            <circle
              r={edgeData?.animationSize || 4}
              fill={edgeData?.animationColor || edgeStyle.stroke as string}
              className="opacity-80"
            >
              <animateMotion
                dur={`${edgeData?.animationSpeed || 2}s`}
                repeatCount="indefinite"
                path={edgePath}
                calcMode="linear"
                keyPoints={edgeData?.animationDirection === 'reverse' ? '1;0' : '0;1'}
                keyTimes="0;1"
              />
              {edgeData?.animationDirection === 'alternate' && (
                <animate
                  attributeName="opacity"
                  values="0.8;0.3;0.8"
                  dur={`${(edgeData?.animationSpeed || 2) * 2}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          )}
        </>
      )}
    </>
  );
};

export default memo(AdvancedEdge);
