import dagre from '@dagrejs/dagre';
import { Node, Edge, Position } from '@xyflow/react';

export interface LayoutOptions {
  direction: 'TB' | 'BT' | 'LR' | 'RL';
  nodeWidth: number;
  nodeHeight: number;
  rankSep: number;
  nodeSep: number;
}

const defaultLayoutOptions: LayoutOptions = {
  direction: 'TB',
  nodeWidth: 200,
  nodeHeight: 100,
  rankSep: 100,
  nodeSep: 50,
};

// Dagre Layout Implementation
export const getLayoutedElements = (
  nodes: Node[],
  edges: Edge[],
  options: Partial<LayoutOptions> = {}
) => {
  const layoutOptions = { ...defaultLayoutOptions, ...options };
  
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ 
    rankdir: layoutOptions.direction,
    ranksep: layoutOptions.rankSep,
    nodesep: layoutOptions.nodeSep,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { 
      width: layoutOptions.nodeWidth, 
      height: layoutOptions.nodeHeight 
    });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    
    return {
      ...node,
      targetPosition: Position.Top,
      sourcePosition: Position.Bottom,
      position: {
        x: nodeWithPosition.x - layoutOptions.nodeWidth / 2,
        y: nodeWithPosition.y - layoutOptions.nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};

// Force Layout Implementation (Physics-based)
export const getForceLayoutElements = (
  nodes: Node[],
  edges: Edge[],
  iterations: number = 100
) => {
  const nodeForces = new Map();
  const edgeLength = 150;
  const repulsionStrength = 1000;
  const attractionStrength = 0.01;
  const damping = 0.9;

  // Initialize forces
  nodes.forEach((node) => {
    nodeForces.set(node.id, { x: 0, y: 0, vx: 0, vy: 0 });
  });

  // Simulation iterations
  for (let iter = 0; iter < iterations; iter++) {
    // Reset forces
    nodeForces.forEach((force) => {
      force.x = 0;
      force.y = 0;
    });

    // Repulsion forces between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const node1 = nodes[i];
        const node2 = nodes[j];
        const force1 = nodeForces.get(node1.id);
        const force2 = nodeForces.get(node2.id);

        const dx = node2.position.x - node1.position.x;
        const dy = node2.position.y - node1.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        const repulsion = repulsionStrength / (distance * distance);
        const fx = (dx / distance) * repulsion;
        const fy = (dy / distance) * repulsion;

        force1.x -= fx;
        force1.y -= fy;
        force2.x += fx;
        force2.y += fy;
      }
    }

    // Attraction forces along edges
    edges.forEach((edge) => {
      const sourceNode = nodes.find(n => n.id === edge.source);
      const targetNode = nodes.find(n => n.id === edge.target);
      
      if (sourceNode && targetNode) {
        const sourceForce = nodeForces.get(sourceNode.id);
        const targetForce = nodeForces.get(targetNode.id);

        const dx = targetNode.position.x - sourceNode.position.x;
        const dy = targetNode.position.y - sourceNode.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        const attraction = attractionStrength * (distance - edgeLength);
        const fx = (dx / distance) * attraction;
        const fy = (dy / distance) * attraction;

        sourceForce.x += fx;
        sourceForce.y += fy;
        targetForce.x -= fx;
        targetForce.y -= fy;
      }
    });

    // Apply forces and update positions
    const layoutedNodes = nodes.map((node) => {
      const force = nodeForces.get(node.id);
      
      // Update velocity with damping
      force.vx = (force.vx + force.x) * damping;
      force.vy = (force.vy + force.y) * damping;

      // Update position
      const newX = node.position.x + force.vx;
      const newY = node.position.y + force.vy;

      return {
        ...node,
        position: { x: newX, y: newY }
      };
    });

    // Update nodes array for next iteration
    layoutedNodes.forEach((node, index) => {
      nodes[index].position = node.position;
    });
  }

  return { nodes, edges };
};

// Circular Layout
export const getCircularLayoutElements = (
  nodes: Node[],
  edges: Edge[],
  radius: number = 300
) => {
  const centerX = 0;
  const centerY = 0;
  const angleStep = (2 * Math.PI) / nodes.length;

  const layoutedNodes = nodes.map((node, index) => {
    const angle = index * angleStep;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    return {
      ...node,
      position: { x, y }
    };
  });

  return { nodes: layoutedNodes, edges };
};

// Tree Layout (Hierarchical)
export const getTreeLayoutElements = (
  nodes: Node[],
  edges: Edge[],
  rootId?: string
) => {
  // Find root node
  const root = rootId ? nodes.find(n => n.id === rootId) : nodes[0];
  if (!root) return { nodes, edges };

  // Build adjacency list
  const children = new Map<string, string[]>();
  edges.forEach((edge) => {
    if (!children.has(edge.source)) {
      children.set(edge.source, []);
    }
    children.get(edge.source)!.push(edge.target);
  });

  // Position nodes
  const positioned = new Set<string>();
  const levelWidth = 300;
  const levelHeight = 150;

  const positionNode = (nodeId: string, level: number, index: number) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node || positioned.has(nodeId)) return;

    positioned.add(nodeId);
    
    const siblingsAtLevel = children.get(nodeId)?.length || 0;
    const startX = -(siblingsAtLevel - 1) * levelWidth / 2;
    
    node.position = {
      x: startX + index * levelWidth,
      y: level * levelHeight
    };

    // Position children
    const nodeChildren = children.get(nodeId) || [];
    nodeChildren.forEach((childId, childIndex) => {
      positionNode(childId, level + 1, childIndex);
    });
  };

  positionNode(root.id, 0, 0);

  return { nodes, edges };
};

// Grid Layout
export const getGridLayoutElements = (
  nodes: Node[],
  edges: Edge[],
  columns: number = 4
) => {
  const gridSpacing = 250;
  
  const layoutedNodes = nodes.map((node, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    
    return {
      ...node,
      position: {
        x: col * gridSpacing,
        y: row * gridSpacing
      }
    };
  });

  return { nodes: layoutedNodes, edges };
};

// Export all layout functions
export const layoutEngines = {
  dagre: getLayoutedElements,
  force: getForceLayoutElements,
  circular: getCircularLayoutElements,
  tree: getTreeLayoutElements,
  grid: getGridLayoutElements,
};
