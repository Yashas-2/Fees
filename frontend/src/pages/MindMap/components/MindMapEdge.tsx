import React from 'react';
import { BaseEdge, EdgeProps, getStraightPath, Position } from '@xyflow/react';

const MindMapEdge: React.FC<EdgeProps> = (props) => {
  const { sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition } = props;

  // Create a smooth curved path for better visual flow
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY: sourceY + 10, // Offset to center the edge with the node
    targetX,
    targetY: targetY - 10, // Offset to center the edge with the node
  });

  return (
    <BaseEdge 
      path={edgePath} 
      {...props}
      style={{
        stroke: '#6B7280', // Gray-500
        strokeWidth: 2,
        strokeDasharray: '0',
      }}
    />
  );
};

export default MindMapEdge;
