import { create } from 'zustand';
import { createWithEqualityFn } from 'zustand/traditional';
import {
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  OnNodesChange,
  OnEdgesChange,
  applyNodeChanges,
  applyEdgeChanges,
  XYPosition,
} from '@xyflow/react';
import { nanoid } from 'nanoid';

// Node data type for our mind map
export interface MindMapNodeData extends Record<string, unknown> {
  label: string;
  category: 'education' | 'method' | 'technology' | 'ai' | 'resource' | 'assessment' | 'course' | 'test' | 'user' | 'assignment' | 'lesson' | 'quiz';
  description?: string;
  icon?: string;
  color?: string;
  rotation?: number; // Node rotation in degrees
  
  // Enhanced node properties
  heading?: string;
  nodeType?: 'default' | 'course' | 'test' | 'user' | 'assignment' | 'lesson' | 'quiz';
  bulletPoints?: string[];
  imageUrl?: string;
  imageCaption?: string;
  attachedUrl?: string;
  urlName?: string;
  tags?: string[];
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  status?: 'draft' | 'in-progress' | 'completed' | 'archived';
  assignedTo?: string[];
  dueDate?: string;
  estimatedTime?: number; // in minutes
  difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  
  metadata?: {
    // Creation metadata
    createdAt?: string;
    createdBy?: string;
    lastModified?: string;
    modifiedBy?: string;
    version?: string; // Changed from number to string
    
    // Visual metadata
    originalPosition?: XYPosition;
    customStyle?: Record<string, any>;
    locked?: boolean;
    hidden?: boolean;
    
    // Content metadata
    tags?: string[];
    priority?: 'low' | 'medium' | 'high' | 'critical';
    status?: 'draft' | 'review' | 'approved' | 'archived';
    
    // Relationship metadata
    parentNodes?: string[];
    childNodes?: string[];
    relatedNodes?: string[];
    
    // Educational Properties
    courseCode?: string;
    credits?: number;
    prerequisites?: string[];
    learningObjectives?: string[];
    
    // Assessment Properties
    maxScore?: number;
    passingScore?: number;
    attemptsAllowed?: number;
    
    // Publishing Properties
    visibility?: 'private' | 'internal' | 'public' | 'restricted';
    language?: string;
    contentType?: 'text' | 'video' | 'audio' | 'interactive' | 'document' | 'presentation' | 'simulation';
    keywords?: string[];
    department?: string;
    
    // Custom metadata
    customFields?: Record<string, any>;
    notes?: string;
    attachments?: Array<{
      id: string;
      name: string;
      type: string;
      url?: string;
      data?: any;
    }>;
  };
}

// Edge data type for our mind map
export interface MindMapEdgeData extends Record<string, unknown> {
  // Connection metadata
  createdAt?: string;
  createdBy?: string;
  lastModified?: string;
  
  // Visual properties
  color?: string;
  edgeType?: string;
  arrowType?: 'start' | 'end' | 'both' | 'none';
  strokeWidth?: number;
  dashed?: boolean;
  
  // Animation properties
  animationColor?: string;
  animationSpeed?: number;
  animationSize?: number;
  animationDirection?: 'forward' | 'backward' | 'bidirectional';
  animationStyle?: 'circle' | 'arrow' | 'emoji';
  animationEmoji?: string;
  
  // Relationship metadata
  relationshipType?: 'parent-child' | 'sibling' | 'reference' | 'dependency' | 'custom';
  strength?: number; // Connection strength 0-1
  bidirectional?: boolean;
  
  // Custom metadata
  label?: string;
  description?: string;
  weight?: number;
  customFields?: Record<string, any>;
}

// Mind map state interface
export interface MindMapState {
  nodes: Node<MindMapNodeData>[];
  edges: Edge<MindMapEdgeData>[];
  
  // React Flow handlers
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  
  // Theme and appearance
  colorMode: 'light' | 'dark' | 'system';
  backgroundPattern: 'dots' | 'lines' | 'cross' | 'none';
  backgroundGap: number;
  backgroundSize: number;
  
  // Layout and positioning
  layoutEngine: 'manual' | 'dagre' | 'elkjs' | 'force';
  autoLayout: boolean;
  snapToGrid: boolean;
  gridSize: number;
  
  // Animation settings
  animationsEnabled: boolean;
  animationDuration: number;
  
  // Export settings
  exportFormat: 'png' | 'jpg' | 'svg' | 'json';
  exportQuality: number;
  
  // Controls and interactions
  showMiniMap: boolean;
  showControls: boolean;
  showBackground: boolean;
  showSidebar: boolean;
  panOnDrag: boolean;
  zoomOnScroll: boolean;
  zoomOnPinch: boolean;
  zoomOnDoubleClick: boolean;
  preventScrolling: boolean;
  
  // Node and Edge Advanced Controls
  defaultEdgeType: 'default' | 'straight' | 'step' | 'smoothstep' | 'bezier';
  defaultEdgeColor: string;
  showNodeHandles: boolean;
  nodeResizable: boolean;
  nodeRotatable: boolean;
  proximityConnect: boolean;
  proximityRadius: number;
  edgeAnimations: boolean;
  edgeLabels: boolean;
  edgeMarkers: boolean;
  multiConnect: boolean;
  reconnectEdges: boolean;
  deleteEdgeOnDrop: boolean;
  floatingEdges: boolean;
  customConnectionLine: boolean;
  intersectionHighlight: boolean;
  
  // Mind map actions
  addNode: (nodeData: Partial<MindMapNodeData>, position: XYPosition, parentId?: string) => void;
  addConnectedNode: (parentNodeId: string, direction: 'top' | 'right' | 'bottom' | 'left', nodeData?: Partial<MindMapNodeData>) => string | void;
  updateNodeData: (nodeId: string, data: Partial<MindMapNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (sourceId: string, targetId: string) => Edge<MindMapEdgeData> | null;
  updateEdgeData: (edgeId: string, data: Partial<any>) => void;
  deleteEdge: (edgeId: string) => void;
  refreshConnectionHandles: () => void;
  
  // Advanced connection management
  preventEdgeReplacement: boolean;
  setPreventEdgeReplacement: (prevent: boolean) => void;
  checkExistingConnection: (sourceId: string, targetId: string) => boolean;
  forceConnection: (sourceId: string, targetId: string) => void;
  
  // Advanced features
  resetMindMap: () => void;
  loadMindMap: (nodes: Node<MindMapNodeData>[], edges: Edge<MindMapEdgeData>[]) => void;
  exportMindMap: () => { nodes: Node<MindMapNodeData>[]; edges: Edge<MindMapEdgeData>[] };
  saveMindMapToStorage: (name: string) => void;
  loadMindMapFromStorage: (name: string) => boolean;
  getSavedMindMaps: () => string[];
  deleteSavedMindMap: (name: string) => void;
  loadDummyData: () => void;
  autoSave: () => void;
  loadAutoSave: () => boolean;
  
  // Theme actions
  setColorMode: (mode: 'light' | 'dark' | 'system') => void;
  setBackgroundPattern: (pattern: 'dots' | 'lines' | 'cross' | 'none') => void;
  setBackgroundGap: (gap: number) => void;
  setBackgroundSize: (size: number) => void;
  
  // Layout actions
  setLayoutEngine: (engine: 'manual' | 'dagre' | 'elkjs' | 'force') => void;
  toggleAutoLayout: () => void;
  toggleSnapToGrid: () => void;
  setGridSize: (size: number) => void;
  applyLayout: () => void;
  
  // Animation actions
  toggleAnimations: () => void;
  setAnimationDuration: (duration: number) => void;
  
  // Export actions
  setExportFormat: (format: 'png' | 'jpg' | 'svg' | 'json') => void;
  setExportQuality: (quality: number) => void;
  downloadAsImage: () => Promise<void>;
  downloadAsSVG: () => Promise<void>;
  downloadAsJSON: () => void;
  
  // Controls actions
  toggleMiniMap: () => void;
  toggleControls: () => void;
  toggleBackground: () => void;
  toggleSidebar: () => void;
  setPanOnDrag: (enabled: boolean) => void;
  setZoomOnScroll: (enabled: boolean) => void;
  setZoomOnPinch: (enabled: boolean) => void;
  setZoomOnDoubleClick: (enabled: boolean) => void;
  setPreventScrolling: (enabled: boolean) => void;
  
  // Node and Edge Advanced Actions
  setDefaultEdgeType: (type: 'default' | 'straight' | 'step' | 'smoothstep' | 'bezier') => void;
  setDefaultEdgeColor: (color: string) => void;
  toggleNodeHandles: () => void;
  toggleNodeResizable: () => void;
  toggleNodeRotatable: () => void;
  toggleProximityConnect: () => void;
  setProximityRadius: (radius: number) => void;
  toggleEdgeAnimations: () => void;
  toggleEdgeLabels: () => void;
  toggleEdgeMarkers: () => void;
  toggleMultiConnect: () => void;
  toggleReconnectEdges: () => void;
  toggleDeleteEdgeOnDrop: () => void;
  toggleFloatingEdges: () => void;
  toggleCustomConnectionLine: () => void;
  toggleIntersectionHighlight: () => void;
  
  // Quick Add Node Functions
  addEducationNode: () => void;
  addTechnologyNode: () => void;
  addAINode: () => void;
  
  // UI state
  selectedNodeId: string | null;
  setSelectedNodeId: (nodeId: string | null) => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  
  // Collaboration features
  isCollaborationMode: boolean;
  setCollaborationMode: (mode: boolean) => void;
  collaborators: string[];
  addCollaborator: (userId: string) => void;
  removeCollaborator: (userId: string) => void;
}

// Helper function to create a new node
const createNode = (
  nodeData: Partial<MindMapNodeData>,
  position: XYPosition,
  parentId?: string
): Node<MindMapNodeData> => {
  const now = new Date().toISOString();
  
  return {
    id: nanoid(),
    type: 'mindmap',
    position,
    data: {
      label: nodeData.label || 'New Node',
      category: nodeData.category || 'education',
      description: nodeData.description || '',
      icon: nodeData.icon || '💡',
      color: nodeData.color || '#ffffff',
      rotation: nodeData.rotation || 0,
      metadata: {
        // Merge existing metadata with defaults
        ...nodeData.metadata,
        
        // Creation metadata
        createdAt: nodeData.metadata?.createdAt || now,
        createdBy: nodeData.metadata?.createdBy || 'user',
        lastModified: now,
        modifiedBy: 'user',
        version: String((parseInt(nodeData.metadata?.version || '0') || 0) + 1),
        
        // Visual metadata
        originalPosition: nodeData.metadata?.originalPosition || position,
        customStyle: nodeData.metadata?.customStyle || {},
        locked: nodeData.metadata?.locked || false,
        hidden: nodeData.metadata?.hidden || false,
        
        // Content metadata
        tags: nodeData.metadata?.tags || [],
        priority: nodeData.metadata?.priority || 'medium',
        status: nodeData.metadata?.status || 'draft',
        
        // Relationship metadata
        parentNodes: nodeData.metadata?.parentNodes || (parentId ? [parentId] : []),
        childNodes: nodeData.metadata?.childNodes || [],
        relatedNodes: nodeData.metadata?.relatedNodes || [],
        
        // Custom metadata
        customFields: nodeData.metadata?.customFields || {},
        notes: nodeData.metadata?.notes || '',
        attachments: nodeData.metadata?.attachments || [],
      },
    },
    parentId: parentId,
  };
};

// Helper function to calculate optimal connection handles based on node positions
const getOptimalHandles = (
  sourceNode: Node<MindMapNodeData>, 
  targetNode: Node<MindMapNodeData>
): { sourceHandle: string; targetHandle: string } => {
  const sourceX = sourceNode.position.x + (sourceNode.width || 120) / 2;
  const sourceY = sourceNode.position.y + (sourceNode.height || 60) / 2;
  const targetX = targetNode.position.x + (targetNode.width || 120) / 2;
  const targetY = targetNode.position.y + (targetNode.height || 60) / 2;
  
  const deltaX = targetX - sourceX;
  const deltaY = targetY - sourceY;
  
  // Calculate the primary direction based on the larger difference
  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);
  
  let sourceHandle: string;
  let targetHandle: string;
  
  if (absX > absY) {
    // Horizontal connection is primary
    if (deltaX > 0) {
      sourceHandle = 'right';
      targetHandle = 'left';
    } else {
      sourceHandle = 'left';
      targetHandle = 'right';
    }
  } else {
    // Vertical connection is primary
    if (deltaY > 0) {
      sourceHandle = 'bottom';
      targetHandle = 'top';
    } else {
      sourceHandle = 'top';
      targetHandle = 'bottom';
    }
  }
  
  return { sourceHandle, targetHandle };
};

// Helper function to create a new edge with intelligent handle selection
const createEdge = (
  sourceId: string, 
  targetId: string, 
  color?: string, 
  edgeType?: string,
  nodes?: Node<MindMapNodeData>[],
  animationsEnabled?: boolean,
  edgeAnimations?: boolean,
  edgeLabels?: boolean,
  edgeMarkers?: boolean
): Edge<MindMapEdgeData> => {
  let sourceHandle = undefined;
  let targetHandle = undefined;
  
  // If nodes are provided, calculate optimal handles
  if (nodes) {
    const sourceNode = nodes.find(n => n.id === sourceId);
    const targetNode = nodes.find(n => n.id === targetId);
    
    if (sourceNode && targetNode) {
      const handles = getOptimalHandles(sourceNode, targetNode);
      sourceHandle = handles.sourceHandle;
      targetHandle = handles.targetHandle;
    }
  }
  
  const now = new Date().toISOString();
  
  return {
    id: nanoid(),
    source: sourceId,
    target: targetId,
    sourceHandle,
    targetHandle,
    type: edgeType || 'default', // Use the passed edge type or default
    animated: (animationsEnabled && edgeAnimations) || false,
    style: {
      strokeWidth: 2,
      stroke: color || '#6B7280',
    },
    // Only add markerEnd if edgeMarkers is enabled
    ...(edgeMarkers && {
      markerEnd: {
        type: 'arrowclosed',
        color: color || '#6B7280'
      }
    }),
    // Only add label if edgeLabels is enabled
    ...(edgeLabels && {
      label: 'Connected'
    }),
    data: {
      // Connection metadata
      createdAt: now,
      createdBy: 'user',
      lastModified: now,
      
      // Visual properties
      color: color || '#6B7280',
      edgeType: edgeType || 'bezier',
      arrowType: 'end',
      strokeWidth: 2,
      dashed: false,
      
      // Animation properties
      animationColor: '#3b82f6',
      animationSpeed: 2,
      animationSize: 4,
      animationDirection: 'forward',
      animationStyle: 'circle',
      animationEmoji: '🔥',
      
      // Relationship metadata
      relationshipType: 'parent-child',
      strength: 1.0,
      bidirectional: false,
      
      // Custom metadata - only add label if edgeLabels is enabled
      ...(edgeLabels && { label: 'Connected' }),
      description: `Connection from ${sourceId} to ${targetId}`,
      weight: 1,
      customFields: {},
    },
  };
};

// Initial mind map data
const initialNodes: Node<MindMapNodeData>[] = [
  {
    id: 'root',
    type: 'mindmap',
    position: { x: 300, y: 200 },
    data: {
      label: 'Interactive Learning Platform',
      category: 'education',
      description: 'Central hub for educational mind mapping',
      icon: '🎓',
      color: '#4F46E5',
    },
  },
];

const initialEdges: Edge[] = [
  // Start with no edges - users can create them using + buttons
];

// Create the Zustand store
export const useMindMapStore = createWithEqualityFn<MindMapState>(
  (set, get) => ({
    // Initial state
    nodes: initialNodes,
    edges: initialEdges,
    selectedNodeId: null,
    isEditing: false,
    isCollaborationMode: false,
    collaborators: [],

    // Theme and appearance defaults
    colorMode: 'light',
    backgroundPattern: 'dots',
    backgroundGap: 20,
    backgroundSize: 1,
    
    // Layout defaults
    layoutEngine: 'manual',
    autoLayout: false,
    snapToGrid: false,
    gridSize: 20,
    
    // Animation defaults
    animationsEnabled: false,
    animationDuration: 300,
    
    // Export defaults
    exportFormat: 'png',
    exportQuality: 1,
    
    // Controls defaults
    showMiniMap: true,
    showControls: true,
    showBackground: true,
    showSidebar: true,
    panOnDrag: true,
    zoomOnScroll: true,
    zoomOnPinch: true,
    zoomOnDoubleClick: true,
    preventScrolling: true,
    
    // Node and Edge Advanced Controls defaults
    defaultEdgeType: 'bezier',
    defaultEdgeColor: '#6B7280',
    showNodeHandles: true,
    nodeResizable: true,
    nodeRotatable: false,
    proximityConnect: false, // Disabled by default to prevent connection interference
    proximityRadius: 50,
    edgeAnimations: false,
    edgeLabels: false,
    edgeMarkers: false,
    multiConnect: true,
    reconnectEdges: true,
    deleteEdgeOnDrop: false,
    floatingEdges: false,
    customConnectionLine: true,
    intersectionHighlight: true,
    
    // Advanced connection management
    preventEdgeReplacement: false,

    // React Flow change handlers
    onNodesChange: (changes: NodeChange[]) => {
      const currentNodes = get().nodes;
      const newNodes = applyNodeChanges(changes, currentNodes) as Node<MindMapNodeData>[];
      
      // Update metadata for moved or modified nodes
      const nodesWithUpdatedMetadata = newNodes.map(node => {
        const originalNode = currentNodes.find(n => n.id === node.id);
        const hasPositionChanged = originalNode && (
          originalNode.position.x !== node.position.x || 
          originalNode.position.y !== node.position.y
        );
        
        if (hasPositionChanged) {
          // Update metadata when node is moved
          return {
            ...node,
            data: {
              ...node.data,
              metadata: {
                ...node.data.metadata,
                lastModified: new Date().toISOString(),
                modifiedBy: 'user',
                version: String((parseInt(node.data.metadata?.version || '0') || 0) + 1),
              }
            }
          };
        }
        
        return node;
      });
      
      // Check if any nodes were moved (dragging finished)
      const hasMovedNodes = changes.some(change => change.type === 'position' && change.dragging === false);
      
      if (hasMovedNodes) {
        console.log('Nodes moved, recalculating edge handles...');
        
        // Recalculate edge handles for all edges when nodes are moved
        const { edges } = get();
        const updatedEdges = edges.map(edge => {
          const sourceNode = nodesWithUpdatedMetadata.find(n => n.id === edge.source);
          const targetNode = nodesWithUpdatedMetadata.find(n => n.id === edge.target);
          
          if (sourceNode && targetNode) {
            const handles = getOptimalHandles(sourceNode, targetNode);
            return {
              ...edge,
              sourceHandle: handles.sourceHandle,
              targetHandle: handles.targetHandle,
              data: {
                ...edge.data,
                lastModified: new Date().toISOString(),
              }
            };
          }
          return edge;
        });
        
        set({
          nodes: nodesWithUpdatedMetadata,
          edges: updatedEdges,
        });
        
        // Auto-save after node movement
        setTimeout(() => {
          get().autoSave();
        }, 1000);
      } else {
        set({
          nodes: nodesWithUpdatedMetadata,
        });
      }
    },

    onEdgesChange: (changes: EdgeChange[]) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
      
      // Auto-save after edge changes
      setTimeout(() => {
        get().autoSave();
      }, 1000);
    },

    // Node management
    addNode: (nodeData: Partial<MindMapNodeData>, position: XYPosition, parentId?: string) => {
      const newNode = createNode(nodeData, position, parentId);
      
      set((state) => ({
        nodes: [...state.nodes, newNode],
      }));

      // If parent is specified, create an edge
      if (parentId) {
        get().addEdge(parentId, newNode.id);
      }
    },

    addConnectedNode: (parentNodeId: string, direction: 'top' | 'right' | 'bottom' | 'left', nodeData?: Partial<MindMapNodeData>) => {
      const { nodes } = get();
      const parentNode = nodes.find(node => node.id === parentNodeId);
      
      if (!parentNode) {
        console.error('Parent node not found:', parentNodeId);
        return;
      }

      console.log(`Adding connected node in direction: ${direction} from parent:`, parentNodeId);

      // Calculate offset distance for new node - increased for better spacing
      const offsetDistance = 250;
      
      // Calculate new position based on direction
      let newPosition = { x: 0, y: 0 };
      
      switch (direction) {
        case 'top':
          newPosition = {
            x: parentNode.position.x,
            y: parentNode.position.y - offsetDistance
          };
          break;
        case 'right':
          newPosition = {
            x: parentNode.position.x + offsetDistance,
            y: parentNode.position.y
          };
          break;
        case 'bottom':
          newPosition = {
            x: parentNode.position.x,
            y: parentNode.position.y + offsetDistance
          };
          break;
        case 'left':
          newPosition = {
            x: parentNode.position.x - offsetDistance,
            y: parentNode.position.y
          };
          break;
      }

      // Default node data if not provided
      const defaultNodeData: Partial<MindMapNodeData> = {
        label: `Child Node (${direction})`,
        category: 'method',
        description: `Connected node created from ${direction} direction`,
        icon: '💡',
        color: '#6B7280',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'user',
          version: '1',
          parentNodes: [parentNodeId],
        },
        ...nodeData
      };

      // Create the new node first
      const newNodeId = nanoid();
      const newNode = createNode(defaultNodeData, newPosition, parentNodeId);
      
      // Add the node to state
      set((state) => ({
        nodes: [...state.nodes, newNode],
        selectedNodeId: newNode.id, // Select the new node
      }));

      // Create connection with a small delay to ensure node is rendered
      setTimeout(() => {
        const result = get().addEdge(parentNodeId, newNode.id);
        if (result) {
          console.log(`Connected node created successfully: ${newNode.id} connected to ${parentNodeId}`);
        } else {
          console.warn('Failed to create connection, trying force connection...');
          get().forceConnection(parentNodeId, newNode.id);
        }
      }, 100);

      return newNode.id;
    },

    updateNodeData: (nodeId: string, data: Partial<MindMapNodeData>) => {
      console.log('Updating node data:', nodeId, data);
      
      set((state) => ({
        nodes: state.nodes.map((node) =>
          node.id === nodeId
            ? {
                ...node,
                data: { 
                  ...node.data, 
                  ...data,
                  metadata: {
                    ...node.data.metadata,
                    ...data.metadata,
                    lastModified: new Date().toISOString(),
                    modifiedBy: 'user',
                    version: String((parseInt(node.data.metadata?.version || '0') || 0) + 1),
                  }
                },
              }
            : node
        ),
      }));
    },

    deleteNode: (nodeId: string) => {
      set((state) => ({
        nodes: state.nodes.filter((node) => node.id !== nodeId),
        edges: state.edges.filter(
          (edge) => edge.source !== nodeId && edge.target !== nodeId
        ),
      }));
    },

    // Edge management - Enhanced for reliability
    addEdge: (sourceId: string, targetId: string) => {
      const { nodes, defaultEdgeColor, defaultEdgeType, preventEdgeReplacement, animationsEnabled, edgeAnimations, edgeLabels, edgeMarkers } = get();
      
      // Validate source and target nodes exist
      const sourceNode = nodes.find(n => n.id === sourceId);
      const targetNode = nodes.find(n => n.id === targetId);
      
      if (!sourceNode) {
        console.error(' Source node not found:', sourceId);
        return null;
      }
      
      if (!targetNode) {
        console.error(' Target node not found:', targetId);
        return null;
      }
      
      if (sourceId === targetId) {
        console.error(' Cannot connect node to itself:', sourceId);
        return null;
      }
      
      // Check for existing connection if prevention is enabled
      if (preventEdgeReplacement && get().checkExistingConnection(sourceId, targetId)) {
        console.log('⚠️ Connection already exists, skipping duplicate edge creation');
        return null;
      }
      
      try {
        const newEdge = createEdge(sourceId, targetId, defaultEdgeColor, defaultEdgeType, nodes, animationsEnabled, edgeAnimations, edgeLabels, edgeMarkers);
        console.log(' Creating new edge:', sourceId, '->', targetId, newEdge);
        
        set((state) => {
          // Filter out any temp edges first
          const permanentEdges = state.edges.filter(e => e.className !== 'temp');
          const newState = {
            edges: [...permanentEdges, newEdge],
          };
          console.log('📊 Updated edges array:', newState.edges.length, 'edges');
          return newState;
        });
        
        // Auto-save after edge creation
        setTimeout(() => {
          get().autoSave();
        }, 500);
        
        return newEdge;
      } catch (error) {
        console.error(' Error creating edge:', error);
        return null;
      }
    },

    deleteEdge: (edgeId: string) => {
      console.log('Deleting edge:', edgeId);
      set((state) => ({
        edges: state.edges.filter((edge) => edge.id !== edgeId),
      }));
    },
    
    // Advanced connection management functions
    setPreventEdgeReplacement: (prevent: boolean) => {
      set({ preventEdgeReplacement: prevent });
    },
    
    checkExistingConnection: (sourceId: string, targetId: string) => {
      const { edges } = get();
      // Only check permanent edges, ignore temp edges
      return edges.some(edge => 
        edge.className !== 'temp' && (
          (edge.source === sourceId && edge.target === targetId) ||
          (edge.source === targetId && edge.target === sourceId) // Check bidirectional
        )
      );
    },
    
    forceConnection: (sourceId: string, targetId: string) => {
      const { nodes, defaultEdgeColor, defaultEdgeType, animationsEnabled, edgeAnimations, edgeLabels, edgeMarkers } = get();
      
      console.log('🔧 Force connecting:', sourceId, '->', targetId);
      
      // Validate nodes exist
      const sourceNode = nodes.find(n => n.id === sourceId);
      const targetNode = nodes.find(n => n.id === targetId);
      
      if (!sourceNode || !targetNode) {
        console.error(' Force connection failed: Invalid nodes');
        return;
      }
      
      // Remove any existing connections between these nodes (including temp edges)
      set((state) => ({
        edges: state.edges.filter(edge => 
          !((edge.source === sourceId && edge.target === targetId) ||
            (edge.source === targetId && edge.target === sourceId))
        )
      }));
      
      // Create new connection
      try {
        const newEdge = createEdge(sourceId, targetId, defaultEdgeColor, defaultEdgeType, nodes, animationsEnabled, edgeAnimations, edgeLabels, edgeMarkers);
        console.log('🔧 Force creating connection:', sourceId, '->', targetId);
        
        set((state) => ({
          edges: [...state.edges, newEdge],
        }));
        
        console.log(' Force connection successful');
      } catch (error) {
        console.error(' Force connection failed:', error);
      }
    },

    updateEdgeData: (edgeId: string, data: Partial<any>) => {
      set((state) => ({
        edges: state.edges.map((edge) =>
          edge.id === edgeId
            ? { 
                ...edge, 
                data: { ...edge.data, ...data },
                // Also update top-level properties that React Flow might need
                animated: data.animated !== undefined ? data.animated : edge.animated,
                style: data.style || edge.style,
              }
            : edge
        ),
      }));
    },

    refreshConnectionHandles: () => {
      const { nodes, edges } = get();
      const updatedEdges = edges.map(edge => {
        const sourceNode = nodes.find(n => n.id === edge.source);
        const targetNode = nodes.find(n => n.id === edge.target);
        
        if (sourceNode && targetNode) {
          const handles = getOptimalHandles(sourceNode, targetNode);
          return {
            ...edge,
            sourceHandle: handles.sourceHandle,
            targetHandle: handles.targetHandle,
          };
        }
        return edge;
      });
      
      set({ edges: updatedEdges });
    },

    // Data management
    resetMindMap: () => {
      set({
        nodes: initialNodes,
        edges: initialEdges,
        selectedNodeId: null,
      });
    },

    loadMindMap: (nodes: Node<MindMapNodeData>[], edges: Edge<MindMapEdgeData>[]) => {
      // Validate and enrich loaded data with metadata if missing
      const enrichedNodes = nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          metadata: {
            // Preserve existing metadata
            ...node.data.metadata,
            // Ensure core metadata exists
            createdAt: node.data.metadata?.createdAt || new Date().toISOString(),
            lastModified: new Date().toISOString(),
            version: String((parseInt(node.data.metadata?.version || '0') || 0) + 1),
            // Ensure arrays exist
            tags: node.data.metadata?.tags || [],
            parentNodes: node.data.metadata?.parentNodes || [],
            childNodes: node.data.metadata?.childNodes || [],
            relatedNodes: node.data.metadata?.relatedNodes || [],
            attachments: node.data.metadata?.attachments || [],
            customFields: node.data.metadata?.customFields || {},
          }
        }
      }));
      
      const enrichedEdges = edges.map(edge => ({
        ...edge,
        data: {
          // Preserve existing data
          ...edge.data,
          // Ensure core metadata exists
          createdAt: edge.data?.createdAt || new Date().toISOString(),
          lastModified: new Date().toISOString(),
          // Ensure default values
          relationshipType: edge.data?.relationshipType || 'parent-child',
          strength: edge.data?.strength || 1.0,
          customFields: edge.data?.customFields || {},
        }
      }));
      
      set({
        nodes: enrichedNodes,
        edges: enrichedEdges,
        selectedNodeId: null,
      });
      
      console.log('Mind map loaded with metadata:', { 
        nodes: enrichedNodes.length, 
        edges: enrichedEdges.length 
      });
    },

    exportMindMap: () => {
      const { nodes, edges } = get();
      return { nodes, edges };
    },

    // UI state management
    setSelectedNodeId: (nodeId: string | null) => {
      set({ selectedNodeId: nodeId });
    },

    setIsEditing: (editing: boolean) => {
      set({ isEditing: editing });
    },

    // Collaboration features
    setCollaborationMode: (mode: boolean) => {
      set({ isCollaborationMode: mode });
    },

    addCollaborator: (userId: string) => {
      set((state) => ({
        collaborators: [...state.collaborators, userId],
      }));
    },

    removeCollaborator: (userId: string) => {
      set((state) => ({
        collaborators: state.collaborators.filter((id) => id !== userId),
      }));
    },

    // Theme actions
    setColorMode: (mode: 'light' | 'dark' | 'system') => {
      set({ colorMode: mode });
    },

    setBackgroundPattern: (pattern: 'dots' | 'lines' | 'cross' | 'none') => {
      set({ backgroundPattern: pattern });
    },

    setBackgroundGap: (gap: number) => {
      set({ backgroundGap: gap });
    },

    setBackgroundSize: (size: number) => {
      set({ backgroundSize: size });
    },

    // Layout actions
    setLayoutEngine: (engine: 'manual' | 'dagre' | 'elkjs' | 'force') => {
      set({ layoutEngine: engine });
    },

    toggleAutoLayout: () => {
      set((state) => ({ autoLayout: !state.autoLayout }));
    },

    toggleSnapToGrid: () => {
      set((state) => ({ snapToGrid: !state.snapToGrid }));
    },

    setGridSize: (size: number) => {
      set({ gridSize: size });
    },

    applyLayout: () => {
      const { nodes, edges, layoutEngine } = get();
      try {
        const { layoutEngines } = require('./utils/layoutUtils');
        
        let layoutedElements;
        switch (layoutEngine) {
          case 'dagre':
            layoutedElements = layoutEngines.dagre(nodes, edges, {
              direction: 'TB',
              nodeWidth: 200,
              nodeHeight: 100,
            });
            break;
          case 'force':
            layoutedElements = layoutEngines.force(nodes, edges, 150);
            break;
          case 'elkjs':
            // For now, use dagre as fallback for ELK
            layoutedElements = layoutEngines.dagre(nodes, edges, {
              direction: 'LR',
              nodeWidth: 220,
              nodeHeight: 120,
            });
            break;
          default:
            console.log('Manual layout - no automatic positioning');
            return;
        }
        
        set({
          nodes: layoutedElements.nodes,
          edges: layoutedElements.edges
        });
      } catch (error) {
        console.error('Error applying layout:', error);
      }
    },

    // Animation actions
    toggleAnimations: () => {
      set((state) => ({ animationsEnabled: !state.animationsEnabled }));
    },

    setAnimationDuration: (duration: number) => {
      set({ animationDuration: duration });
    },

    // Export actions
    setExportFormat: (format: 'png' | 'jpg' | 'svg' | 'json') => {
      set({ exportFormat: format });
    },

    setExportQuality: (quality: number) => {
      set({ exportQuality: quality });
    },

    downloadAsImage: async () => {
      const { exportFormat, exportQuality } = get();
      try {
        const { exportMindMapAsImage, getExportElement } = await import('../shared/exportUtils');
        const element = getExportElement();
        if (!element) {
          throw new Error('React Flow element not found');
        }
        await exportMindMapAsImage(element, {
          format: exportFormat as 'png' | 'jpg',
          quality: exportQuality,
          filename: `mindmap-${Date.now()}`
        });
      } catch (error) {
        console.error('Error downloading image:', error);
        alert('Failed to export image. Please try again.');
      }
    },

    downloadAsSVG: async () => {
      try {
        const { exportMindMapAsSVG, getExportElement } = await import('../shared/exportUtils');
        const element = getExportElement();
        if (!element) {
          throw new Error('React Flow element not found');
        }
        await exportMindMapAsSVG(element, `mindmap-${Date.now()}`);
      } catch (error) {
        console.error('Error downloading SVG:', error);
        alert('Failed to export SVG. Please try again.');
      }
    },

    downloadAsJSON: () => {
      try {
        const { exportMindMapAsJSON } = require('../shared/exportUtils');
        const { nodes, edges } = get();
        exportMindMapAsJSON(nodes, edges, `mindmap-${Date.now()}`);
      } catch (error) {
        console.error('Error downloading JSON:', error);
        alert('Failed to export JSON. Please try again.');
      }
    },

    // Controls actions
    toggleMiniMap: () => {
      set((state) => ({ showMiniMap: !state.showMiniMap }));
    },

    toggleControls: () => {
      set((state) => ({ showControls: !state.showControls }));
    },

    toggleBackground: () => {
      set((state) => ({ showBackground: !state.showBackground }));
    },

    toggleSidebar: () => {
      set((state) => ({ showSidebar: !state.showSidebar }));
    },

    setPanOnDrag: (enabled: boolean) => {
      set({ panOnDrag: enabled });
    },

    setZoomOnScroll: (enabled: boolean) => {
      set({ zoomOnScroll: enabled });
    },

    setZoomOnPinch: (enabled: boolean) => {
      set({ zoomOnPinch: enabled });
    },

    setZoomOnDoubleClick: (enabled: boolean) => {
      set({ zoomOnDoubleClick: enabled });
    },

    setPreventScrolling: (enabled: boolean) => {
      set({ preventScrolling: enabled });
    },
    
    // Node and Edge Advanced Actions
    setDefaultEdgeType: (type: 'default' | 'straight' | 'step' | 'smoothstep' | 'bezier') => {
      set({ defaultEdgeType: type });
    },
    
    setDefaultEdgeColor: (color: string) => {
      set({ defaultEdgeColor: color });
    },
    
    toggleNodeHandles: () => {
      set((state) => ({ showNodeHandles: !state.showNodeHandles }));
    },
    
    toggleNodeResizable: () => {
      set((state) => ({ nodeResizable: !state.nodeResizable }));
    },
    
    toggleNodeRotatable: () => {
      set((state) => ({ nodeRotatable: !state.nodeRotatable }));
    },
    
    toggleProximityConnect: () => {
      set((state) => ({ proximityConnect: !state.proximityConnect }));
    },
    
    setProximityRadius: (radius: number) => {
      set({ proximityRadius: radius });
    },
    
    toggleEdgeAnimations: () => {
      set((state) => ({ edgeAnimations: !state.edgeAnimations }));
    },
    
    toggleEdgeLabels: () => {
      set((state) => ({ edgeLabels: !state.edgeLabels }));
    },
    
    toggleEdgeMarkers: () => {
      set((state) => ({ edgeMarkers: !state.edgeMarkers }));
    },
    
    toggleMultiConnect: () => {
      set((state) => ({ multiConnect: !state.multiConnect }));
    },
    
    toggleReconnectEdges: () => {
      set((state) => ({ reconnectEdges: !state.reconnectEdges }));
    },
    
    toggleDeleteEdgeOnDrop: () => {
      set((state) => ({ deleteEdgeOnDrop: !state.deleteEdgeOnDrop }));
    },
    
    toggleFloatingEdges: () => {
      set((state) => ({ floatingEdges: !state.floatingEdges }));
    },
    
    toggleCustomConnectionLine: () => {
      set((state) => ({ customConnectionLine: !state.customConnectionLine }));
    },
    
    toggleIntersectionHighlight: () => {
      set((state) => ({ intersectionHighlight: !state.intersectionHighlight }));
    },
    
    // Quick Add Node Functions
    addEducationNode: () => {
      const { nodes, addNode } = get();
      const position = { x: 100 + nodes.length * 50, y: 100 + nodes.length * 50 };
      addNode({
        label: 'Education Node',
        category: 'education',
        description: 'Learning concept or educational content',
        icon: '🎓',
        color: '#3B82F6',
      }, position);
    },
    
    addTechnologyNode: () => {
      const { nodes, addNode } = get();
      const position = { x: 200 + nodes.length * 50, y: 100 + nodes.length * 50 };
      addNode({
        label: 'Technology Node',
        category: 'technology',
        description: 'Technical solution or tool',
        icon: '💻',
        color: '#10B981',
      }, position);
    },
    
    addAINode: () => {
      const { nodes, addNode } = get();
      const position = { x: 300 + nodes.length * 50, y: 100 + nodes.length * 50 };
      addNode({
        label: 'AI/ML Node',
        category: 'ai',
        description: 'Artificial Intelligence or Machine Learning',
        icon: '🤖',
        color: '#8B5CF6',
      }, position);
    },

    // Save/Load functionality with localStorage
    saveMindMapToStorage: (name: string) => {
      const { nodes, edges } = get();
      const mindMapData = {
        name,
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString(),
        nodes,
        edges,
        metadata: {
          nodeCount: nodes.length,
          edgeCount: edges.length,
          version: '1.0.0',
        }
      };
      
      try {
        const savedMaps = JSON.parse(localStorage.getItem('mindMaps') || '{}');
        savedMaps[name] = mindMapData;
        localStorage.setItem('mindMaps', JSON.stringify(savedMaps));
        console.log(`Mind map "${name}" saved successfully`);
      } catch (error) {
        console.error('Failed to save mind map:', error);
      }
    },

    loadMindMapFromStorage: (name: string) => {
      try {
        const savedMaps = JSON.parse(localStorage.getItem('mindMaps') || '{}');
        const mindMapData = savedMaps[name];
        
        if (mindMapData) {
          get().loadMindMap(mindMapData.nodes, mindMapData.edges);
          console.log(`Mind map "${name}" loaded successfully`);
          return true;
        } else {
          console.warn(`Mind map "${name}" not found`);
          return false;
        }
      } catch (error) {
        console.error('Failed to load mind map:', error);
        return false;
      }
    },

    getSavedMindMaps: () => {
      try {
        const savedMaps = JSON.parse(localStorage.getItem('mindMaps') || '{}');
        return Object.keys(savedMaps);
      } catch (error) {
        console.error('Failed to get saved mind maps:', error);
        return [];
      }
    },

    deleteSavedMindMap: (name: string) => {
      try {
        const savedMaps = JSON.parse(localStorage.getItem('mindMaps') || '{}');
        delete savedMaps[name];
        localStorage.setItem('mindMaps', JSON.stringify(savedMaps));
        console.log(`Mind map "${name}" deleted successfully`);
      } catch (error) {
        console.error('Failed to delete mind map:', error);
      }
    },

    loadDummyData: () => {
      // Import and load dummy data
      import('../data/dummyMindMapData').then(module => {
        const { dummyMindMapData } = module;
        get().loadMindMap(dummyMindMapData.nodes, dummyMindMapData.edges);
        console.log('Dummy data loaded successfully');
      }).catch(error => {
        console.error('Failed to load dummy data:', error);
      });
    },

    // Auto-save functionality
    autoSave: () => {
      try {
        const { nodes, edges } = get();
        const autoSaveData = {
          name: 'auto-save',
          createdAt: new Date().toISOString(),
          lastModified: new Date().toISOString(),
          nodes,
          edges,
          metadata: {
            nodeCount: nodes.length,
            edgeCount: edges.length,
            version: '1.0.0',
            autoSave: true,
          }
        };
        
        localStorage.setItem('mindMap-autoSave', JSON.stringify(autoSaveData));
        console.log('📱 Auto-saved mind map with', nodes.length, 'nodes and', edges.length, 'edges');
      } catch (error) {
        console.error(' Auto-save failed:', error);
      }
    },

    loadAutoSave: () => {
      try {
        const autoSaveData = localStorage.getItem('mindMap-autoSave');
        if (autoSaveData) {
          const data = JSON.parse(autoSaveData);
          get().loadMindMap(data.nodes, data.edges);
          console.log('📱 Auto-save loaded successfully');
          return true;
        }
        return false;
      } catch (error) {
        console.error(' Failed to load auto-save:', error);
        return false;
      }
    },
  }),
  Object.is
);

// Selector for accessing specific parts of the state
export const mindMapSelector = (state: MindMapState) => ({
  nodes: state.nodes,
  edges: state.edges,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
});

export type { Node, Edge } from '@xyflow/react';
