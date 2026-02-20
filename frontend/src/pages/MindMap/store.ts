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
  category: 'education' | 'method' | 'technology' | 'ai' | 'resource' | 'assessment';
  description?: string;
  icon?: string;
  color?: string;
  metadata?: Record<string, any>;
}

// Mind map state interface
export interface MindMapState {
  nodes: Node<MindMapNodeData>[];
  edges: Edge[];
  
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
  updateNodeData: (nodeId: string, data: Partial<MindMapNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (sourceId: string, targetId: string) => void;
  deleteEdge: (edgeId: string) => void;
  
  // Advanced features
  resetMindMap: () => void;
  loadMindMap: (nodes: Node<MindMapNodeData>[], edges: Edge[]) => void;
  exportMindMap: () => { nodes: Node<MindMapNodeData>[]; edges: Edge[] };
  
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
      metadata: nodeData.metadata || {},
    },
    parentId: parentId,
  };
};

// Helper function to create a new edge
const createEdge = (
  sourceId: string, 
  targetId: string, 
  color?: string, 
  edgeType?: string
): Edge => {
  return {
    id: nanoid(),
    source: sourceId,
    target: targetId,
    type: 'mindmap',
    animated: false,
    data: {
      color: color,
      edgeType: edgeType,
    },
  };
};

// Initial mind map data
const initialNodes: Node<MindMapNodeData>[] = [
  {
    id: 'root',
    type: 'mindmap',
    position: { x: 0, y: 0 },
    data: {
      label: 'Interactive Learning Platform',
      category: 'education',
      description: 'Central hub for educational mind mapping',
      icon: '🎓',
      color: '#4F46E5',
    },
  },
];

const initialEdges: Edge[] = [];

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
    animationsEnabled: true,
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
    defaultEdgeType: 'smoothstep',
    defaultEdgeColor: '#6B7280',
    showNodeHandles: true,
    nodeResizable: true,
    nodeRotatable: false,
    proximityConnect: true,
    proximityRadius: 50,
    edgeAnimations: false,
    edgeLabels: true,
    edgeMarkers: true,
    multiConnect: true,
    reconnectEdges: true,
    deleteEdgeOnDrop: false,
    floatingEdges: false,
    customConnectionLine: true,
    intersectionHighlight: true,

    // React Flow change handlers
    onNodesChange: (changes: NodeChange[]) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes) as Node<MindMapNodeData>[],
      });
    },

    onEdgesChange: (changes: EdgeChange[]) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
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

    updateNodeData: (nodeId: string, data: Partial<MindMapNodeData>) => {
      set((state) => ({
        nodes: state.nodes.map((node) =>
          node.id === nodeId
            ? {
                ...node,
                data: { ...node.data, ...data },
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

    // Edge management
    addEdge: (sourceId: string, targetId: string) => {
      const { defaultEdgeColor, defaultEdgeType } = get();
      const newEdge = createEdge(sourceId, targetId, defaultEdgeColor, defaultEdgeType);
      
      set((state) => ({
        edges: [...state.edges, newEdge],
      }));
    },

    deleteEdge: (edgeId: string) => {
      set((state) => ({
        edges: state.edges.filter((edge) => edge.id !== edgeId),
      }));
    },

    // Data management
    resetMindMap: () => {
      set({
        nodes: initialNodes,
        edges: initialEdges,
        selectedNodeId: null,
      });
    },

    loadMindMap: (nodes: Node<MindMapNodeData>[], edges: Edge[]) => {
      set({
        nodes,
        edges,
        selectedNodeId: null,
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
        const { exportMindMapAsImage } = await import('./utils/exportUtils');
        const reactFlowWrapper = document.querySelector('.react-flow-wrapper') as HTMLElement;
        await exportMindMapAsImage(reactFlowWrapper, {
          format: exportFormat as 'png' | 'jpg',
          quality: exportQuality,
          filename: `mindmap-${Date.now()}`
        });
      } catch (error) {
        console.error('Error downloading image:', error);
      }
    },

    downloadAsSVG: async () => {
      try {
        const { exportMindMapAsImage } = await import('./utils/exportUtils');
        const reactFlowWrapper = document.querySelector('.react-flow-wrapper') as HTMLElement;
        await exportMindMapAsImage(reactFlowWrapper, {
          format: 'svg',
          filename: `mindmap-${Date.now()}`
        });
      } catch (error) {
        console.error('Error downloading SVG:', error);
      }
    },

    downloadAsJSON: () => {
      try {
        const { exportMindMapAsJSON } = require('./utils/exportUtils');
        const { nodes, edges } = get();
        exportMindMapAsJSON(nodes, edges, `mindmap-${Date.now()}`);
      } catch (error) {
        console.error('Error downloading JSON:', error);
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
