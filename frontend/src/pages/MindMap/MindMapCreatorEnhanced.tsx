import React, { useCallback, useRef, useState, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  addEdge,
  Connection,
  Edge,
  BackgroundVariant,
  useReactFlow,
  ConnectionLineType,
  OnConnectStart,
  OnConnectEnd,
  useStoreApi,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useMindMapStore } from './stores/mindMapStore';
import AdvancedNode from './components/AdvancedNode';
import AdvancedEdge from './components/AdvancedEdge';
import LeftSidebar from './components/LeftSidebar';
import FeatureShowcase from './components/FeatureShowcase';
import EdgeContextMenu from './components/EdgeContextMenu';
import RightPropertyPanel from './components/RightPropertyPanel';

const nodeTypes = {
  mindmap: AdvancedNode,
};

const edgeTypes = {
  default: AdvancedEdge,
  mindmap: AdvancedEdge,
  bezier: AdvancedEdge,
  straight: AdvancedEdge,
  step: AdvancedEdge,
  smoothstep: AdvancedEdge,
};

const MindMapCreatorEnhanced: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition, getZoom, getInternalNode } = useReactFlow();
  const store = useStoreApi();
  
  const {
    // State
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    
    // Theme state
    colorMode,
    backgroundPattern,
    backgroundGap,
    backgroundSize,
    
    // Controls state
    showMiniMap,
    showControls,
    showBackground,
    showSidebar,
    panOnDrag,
    zoomOnScroll,
    zoomOnPinch,
    zoomOnDoubleClick,
    preventScrolling,
    snapToGrid,
    gridSize,
    animationsEnabled,
    
    // Advanced Node & Edge Controls
    defaultEdgeType,
    edgeAnimations,
    edgeLabels,
    edgeMarkers,
    showNodeHandles,
    multiConnect,
    reconnectEdges,
    proximityConnect,
    proximityRadius,
    
    // Actions
    addNode,
    addEdge,
    deleteNode,
    deleteEdge,
    setSelectedNodeId,
    toggleSidebar,
    
    // Save/Load actions
    saveMindMapToStorage,
    loadMindMapFromStorage,
    getSavedMindMaps,
    loadDummyData,
    autoSave,
    loadAutoSave,
  } = useMindMapStore();

  // Simplified proximity connect state
  const MIN_DISTANCE = proximityRadius || 150;

  const navigateToView = (view: string) => {
    // Simple navigation logic
    if (view === 'dashboard') {
      window.location.hash = '#/mindmap';
    }
  };

  // Edge context menu state
  const [showEdgeContextMenu, setShowEdgeContextMenu] = useState(false);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });

  // Right property panel state
  const [showPropertyPanel, setShowPropertyPanel] = useState(true);
  const [selectedElementType, setSelectedElementType] = useState<'node' | 'edge' | null>(null);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [selectedElementData, setSelectedElementData] = useState<any>(null);

  // Connection state tracking to prevent edge deletion during manual connections
  const [isManuallyConnecting, setIsManuallyConnecting] = useState(false);

  // Enhanced selection state for multi-selection and group operations
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [selectedEdges, setSelectedEdges] = useState<string[]>([]);

  // Enhanced keyboard event handling for multi-selection and bulk operations
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when user is typing in input fields
      const activeElement = document.activeElement as HTMLElement;
      const isInputField = activeElement && (
        activeElement.tagName === 'INPUT' || 
        activeElement.tagName === 'TEXTAREA' || 
        activeElement.contentEditable === 'true'
      );
      
      if (isInputField) return;

      // Handle multi-selection shortcuts
      if (event.key === 'a' && (event.ctrlKey || event.metaKey)) {
        // Ctrl+A / Cmd+A: Select all nodes and edges
        event.preventDefault();
        const allNodeIds = nodes.map(node => node.id);
        const allEdgeIds = edges.map(edge => edge.id);
        setSelectedNodes(allNodeIds);
        setSelectedEdges(allEdgeIds);
        
        // Update React Flow selection state
        const updatedNodes = nodes.map(node => ({ ...node, selected: true }));
        const updatedEdges = edges.map(edge => ({ ...edge, selected: true }));
        onNodesChange(updatedNodes.map(node => ({ type: 'select', id: node.id, selected: true })));
        onEdgesChange(updatedEdges.map(edge => ({ type: 'select', id: edge.id, selected: true })));
        
        console.log('🎯 Selected all:', allNodeIds.length, 'nodes and', allEdgeIds.length, 'edges');
        return;
      }

      // Handle escape key to clear selection
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedNodes([]);
        setSelectedEdges([]);
        
        // Clear React Flow selection
        onNodesChange(nodes.map(node => ({ type: 'select', id: node.id, selected: false })));
        onEdgesChange(edges.map(edge => ({ type: 'select', id: edge.id, selected: false })));
        
        console.log('🚫 Cleared all selections');
        return;
      }
      
      // Handle delete operations for selected items
      if ((event.key === 'Delete' || event.key === 'Backspace')) {
        event.preventDefault();
        
        // Get currently selected nodes and edges from React Flow state
        const reactFlowSelectedNodes = nodes.filter(node => node.selected);
        const reactFlowSelectedEdges = edges.filter(edge => edge.selected);
        
        // Combine with our local selection state
        const allSelectedNodes = [...new Set([...selectedNodes, ...reactFlowSelectedNodes.map(n => n.id)])];
        const allSelectedEdges = [...new Set([...selectedEdges, ...reactFlowSelectedEdges.map(e => e.id)])];
        
        if (allSelectedNodes.length > 0 || allSelectedEdges.length > 0) {
          const confirmMessage = `Delete ${allSelectedNodes.length} node(s) and ${allSelectedEdges.length} edge(s)?`;
          
          if (confirm(confirmMessage)) {
            // Delete selected nodes
            allSelectedNodes.forEach(nodeId => {
              deleteNode(nodeId);
            });
            
            // Delete selected edges
            allSelectedEdges.forEach(edgeId => {
              deleteEdge(edgeId);
            });
            
            // Clear selection state
            setSelectedNodes([]);
            setSelectedEdges([]);
            
            console.log('🗑️ Bulk deleted:', allSelectedNodes.length, 'nodes and', allSelectedEdges.length, 'edges');
          }
        }
        return;
      }

      // Handle group operations
      if (event.key === 'g' && (event.ctrlKey || event.metaKey)) {
        // Ctrl+G / Cmd+G: Group selected nodes
        event.preventDefault();
        const selectedNodesList = nodes.filter(node => node.selected || selectedNodes.includes(node.id));
        
        if (selectedNodesList.length > 1) {
          console.log('👥 Grouping', selectedNodesList.length, 'nodes (feature can be implemented)');
          // TODO: Implement grouping logic
          alert(`Grouping ${selectedNodesList.length} nodes (feature ready for implementation)`);
        }
        return;
      }

      // Handle duplicate/copy operations
      if (event.key === 'd' && (event.ctrlKey || event.metaKey)) {
        // Ctrl+D / Cmd+D: Duplicate selected nodes
        event.preventDefault();
        const selectedNodesList = nodes.filter(node => node.selected || selectedNodes.includes(node.id));
        
        if (selectedNodesList.length > 0) {
          selectedNodesList.forEach(node => {
            const newPosition = {
              x: node.position.x + 50,
              y: node.position.y + 50
            };
            addNode(node.data, newPosition);
          });
          
          console.log('📋 Duplicated', selectedNodesList.length, 'nodes');
        }
        return;
      }
    };

    // Add event listener to document
    document.addEventListener('keydown', handleKeyDown);
    
    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [nodes, edges, selectedNodes, selectedEdges, deleteNode, deleteEdge, onNodesChange, onEdgesChange, addNode]);

  // Auto-load on mount with auto-save recovery
  useEffect(() => {
    console.log('🚀 MindMapCreatorEnhanced mounted, checking for auto-save data...');
    loadAutoSave();
  }, [loadAutoSave]);

  // Debug: Monitor edges array and test all functionality
  useEffect(() => {
    console.log('Edges updated:', edges.length, edges);
    
    // Log connection capabilities
    console.log('Connection settings:', {
      multiConnect,
      reconnectEdges,
      proximityConnect,
      proximityRadius,
      showNodeHandles,
      preventScrolling,
      zoomOnScroll,
      zoomOnPinch,
      zoomOnDoubleClick
    });
  }, [edges, multiConnect, reconnectEdges, proximityConnect, proximityRadius, showNodeHandles, preventScrolling, zoomOnScroll, zoomOnPinch, zoomOnDoubleClick]);



  // Simplified proximity connect helper function - based on React Flow example
  const getClosestEdge = useCallback((node: any) => {
    if (!proximityConnect) return null;
    
    const { nodeLookup } = store.getState();
    const internalNode = getInternalNode(node.id);

    if (!internalNode) return null;

    const closestNode = Array.from(nodeLookup.values()).reduce(
      (res, n) => {
        if (n.id !== internalNode.id) {
          const dx = n.internals.positionAbsolute.x - internalNode.internals.positionAbsolute.x;
          const dy = n.internals.positionAbsolute.y - internalNode.internals.positionAbsolute.y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < res.distance && d < MIN_DISTANCE) {
            res.distance = d;
            res.node = n;
          }
        }

        return res;
      },
      {
        distance: Number.MAX_VALUE,
        node: null as any,
      },
    );

    if (!closestNode.node) {
      return null;
    }

    const closeNodeIsSource =
      closestNode.node.internals.positionAbsolute.x < internalNode.internals.positionAbsolute.x;

    return {
      id: closeNodeIsSource
        ? `${closestNode.node.id}-${node.id}`
        : `${node.id}-${closestNode.node.id}`,
      source: closeNodeIsSource ? closestNode.node.id : node.id,
      target: closeNodeIsSource ? node.id : closestNode.node.id,
    };
  }, [store, getInternalNode, MIN_DISTANCE, proximityConnect]);

  // Enhanced node drag handlers - NEVER delete permanent edges, respect manual connection state
  const onNodeDrag = useCallback(
    (_, node: any) => {
      // Skip proximity logic if we're manually connecting
      if (!proximityConnect || isManuallyConnecting) {
        console.log('⏭️ Skipping proximity logic during manual connection or when disabled');
        return;
      }
      
      console.log('🔄 Node drag detected for:', node.id);
      
      const closeEdge = getClosestEdge(node);
      const currentEdges = store.getState().edges;
      
      // CRITICAL: Separate permanent and temp edges - NEVER touch permanent edges
      const permanentEdges = currentEdges.filter((e) => !e.className || e.className !== 'temp');
      const tempEdges = currentEdges.filter((e) => e.className === 'temp');

      console.log('📊 Edge analysis:', {
        total: currentEdges.length,
        permanent: permanentEdges.length,
        temp: tempEdges.length,
        isManuallyConnecting
      });

      // ONLY remove temp edges - permanent edges are untouchable
      if (tempEdges.length > 0) {
        console.log('🗑️ Removing temp edges only:', tempEdges.map(e => e.id));
        const removeChanges = tempEdges.map(e => ({ type: 'remove' as const, id: e.id }));
        onEdgesChange(removeChanges);
      }

      // Add new temp edge if close enough and no permanent connection exists
      if (closeEdge) {
        const existingConnection = permanentEdges.find(
          (edge) => (edge.source === closeEdge.source && edge.target === closeEdge.target) ||
                   (edge.source === closeEdge.target && edge.target === closeEdge.source)
        );
        
        if (!existingConnection) {
          console.log('➕ Adding temp edge preview:', closeEdge.source, '->', closeEdge.target);
          const tempEdge = {
            ...closeEdge,
            className: 'temp',
            animated: true,
            style: { stroke: '#10b981', strokeWidth: 2, strokeDasharray: '5,5' },
            type: 'default',
          };
          
          // Add temp edge safely
          setTimeout(() => {
            onEdgesChange([{ type: 'add', item: tempEdge }]);
          }, 10);
        }
      }
    },
    [proximityConnect, isManuallyConnecting, getClosestEdge, onEdgesChange, store],
  );

  const onNodeDragStop = useCallback(
    (_, node: any) => {
      console.log('🛑 Node drag stopped for:', node.id, 'Manual connecting:', isManuallyConnecting);
      
      const currentEdges = store.getState().edges;
      
      // CRITICAL: Always clean up temp edges first - but NEVER touch permanent edges
      const permanentEdges = currentEdges.filter(e => !e.className || e.className !== 'temp');
      const tempEdges = currentEdges.filter(e => e.className === 'temp');

      console.log('🧹 Cleaning up after drag stop:', {
        permanentEdges: permanentEdges.length,
        tempEdges: tempEdges.length,
        isManuallyConnecting
      });

      // Always remove ALL temporary edges - they should never become permanent automatically
      if (tempEdges.length > 0) {
        console.log('🗑️ Removing temp edges:', tempEdges.map(e => e.id));
        const removeChanges = tempEdges.map(e => ({ type: 'remove' as const, id: e.id }));
        onEdgesChange(removeChanges);
      }

      // Only create proximity connection if enabled, not manually connecting, and we have a close edge
      if (proximityConnect && !isManuallyConnecting) {
        const closeEdge = getClosestEdge(node);
        
        if (closeEdge) {
          // Check for existing permanent connections (bidirectional check)
          const existingConnection = permanentEdges.find(
            (edge) => (edge.source === closeEdge.source && edge.target === closeEdge.target) ||
                     (edge.source === closeEdge.target && edge.target === closeEdge.source)
          );
          
          if (!existingConnection) {
            // Create permanent connection using store method
            setTimeout(() => {
              console.log('🔗 Creating proximity connection:', closeEdge.source, '->', closeEdge.target);
              const result = addEdge(closeEdge.source, closeEdge.target);
              if (result) {
                console.log(' Proximity connection created successfully:', result.id);
              } else {
                console.warn('⚠️ Proximity connection failed, trying force connection...');
                const { forceConnection } = useMindMapStore.getState();
                forceConnection(closeEdge.source, closeEdge.target);
              }
            }, 100);
          } else {
            console.log('ℹ️ Proximity connection already exists, skipping');
          }
        }
      } else if (isManuallyConnecting) {
        console.log('⏭️ Skipping proximity connection due to manual connection in progress');
      }
    },
    [proximityConnect, isManuallyConnecting, getClosestEdge, onEdgesChange, addEdge, store],
  );

  // Enhanced connection handlers for better edge management
  const onConnectStart: OnConnectStart = useCallback((event, { nodeId, handleId }) => {
    console.log('🚀 Connection started from node:', nodeId, 'handle:', handleId);
    
    // Mark that we're manually connecting to prevent interference
    setIsManuallyConnecting(true);
    
    // Set the source node as selected
    setSelectedNodeId(nodeId);
    
    // Clear any temp edges to prevent interference with manual connections
    const currentEdges = store.getState().edges;
    const tempEdges = currentEdges.filter(e => e.className === 'temp');
    
    if (tempEdges.length > 0) {
      console.log('🧹 Clearing temp edges for clean manual connection');
      const removeChanges = tempEdges.map(e => ({ type: 'remove' as const, id: e.id }));
      onEdgesChange(removeChanges);
    }
  }, [setSelectedNodeId, store, onEdgesChange]);

  const onConnectEnd: OnConnectEnd = useCallback(() => {
    console.log('🏁 Connection ended');
    
    // Reset manual connection state after a delay to allow onConnect to complete
    setTimeout(() => {
      setIsManuallyConnecting(false);
      console.log('🔓 Manual connection state cleared');
    }, 100);
  }, []);

  const onConnect = useCallback(
    (params: Connection) => {
      console.log('🔗 onConnect called with params:', params, 'Manual connecting:', isManuallyConnecting);
      
      if (!params.source || !params.target) {
        console.warn(' Connection params missing source or target:', params);
        return;
      }

      if (params.source === params.target) {
        console.warn(' Cannot connect node to itself');
        return;
      }

      console.log(' Adding edge via onConnect:', params.source, '->', params.target);
      
      // Always try to create the connection - disable duplicate prevention temporarily for manual connections
      const { preventEdgeReplacement, setPreventEdgeReplacement } = useMindMapStore.getState();
      const originalPreventSetting = preventEdgeReplacement;
      
      // Temporarily disable duplicate prevention for manual connections
      if (isManuallyConnecting) {
        setPreventEdgeReplacement(false);
        console.log('🔓 Temporarily disabled duplicate prevention for manual connection');
      }
      
      const result = addEdge(params.source, params.target);
      
      // Restore original setting
      if (isManuallyConnecting) {
        setPreventEdgeReplacement(originalPreventSetting);
        console.log('🔒 Restored duplicate prevention setting');
      }
      
      if (result) {
        console.log(' Edge created successfully:', result.id);
      } else {
        console.warn('⚠️ Edge creation failed, trying force connection...');
        // Force connection as last resort
        const { forceConnection } = useMindMapStore.getState();
        forceConnection(params.source, params.target);
        console.log('🔧 Force connection attempted');
      }
    },
    [addEdge, isManuallyConnecting]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type || !reactFlowWrapper.current) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      // Adjust position to account for left sidebar (320px width when visible)
      const sidebarOffset = showSidebar ? 320 : 0;
      const position = {
        x: event.clientX - reactFlowBounds.left - sidebarOffset,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNodeData = {
        label: `New ${type} Node`,
        category: type as any,
        description: `This is a new ${type} node`,
        icon: getNodeIcon(type),
        color: getNodeColor(type),
      };

      addNode(newNodeData, position);
    },
    [addNode, showSidebar]
  );

  const getNodeIcon = (type: string) => {
    const icons: Record<string, string> = {
      education: '🎓',
      technology: '💻',
      ai: '🤖',
      method: '⚙️',
      resource: '📚',
      assessment: '📊',
      course: '📚',
      test: '📝',
      user: '👤',
      assignment: '📋',
      lesson: '🎓',
      quiz: '❓',
      default: '📄',
    };
    return icons[type] || '💡';
  };

  const getNodeColor = (type: string) => {
    const colors: Record<string, string> = {
      education: '#3B82F6',
      technology: '#10B981',
      ai: '#8B5CF6',
      method: '#F59E0B',
      resource: '#EF4444',
      assessment: '#06B6D4',
      course: '#8B5CF6',
      test: '#EF4444',
      user: '#10B981',
      assignment: '#F59E0B',
      lesson: '#3B82F6',
      quiz: '#EC4899',
      default: '#6B7280',
    };
    return colors[type] || '#6B7280';
  };

  // Enhanced node click handler with multi-selection support
  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: any) => {
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;
      const isShift = event.shiftKey;
      
      console.log('🖱️ Node clicked:', node.id, { ctrl: isCtrlOrCmd, shift: isShift });
      
      if (isCtrlOrCmd) {
        // Ctrl/Cmd+Click: Toggle selection
        event.stopPropagation();
        
        if (selectedNodes.includes(node.id)) {
          // Remove from selection
          setSelectedNodes(prev => prev.filter(id => id !== node.id));
          onNodesChange([{ type: 'select', id: node.id, selected: false }]);
          console.log('➖ Removed from selection:', node.id);
        } else {
          // Add to selection
          setSelectedNodes(prev => [...prev, node.id]);
          onNodesChange([{ type: 'select', id: node.id, selected: true }]);
          console.log('➕ Added to selection:', node.id);
        }
      } else if (isShift && selectedNodes.length > 0) {
        // Shift+Click: Range selection (select all nodes between last selected and current)
        event.stopPropagation();
        
        const lastSelectedNode = nodes.find(n => n.id === selectedNodes[selectedNodes.length - 1]);
        if (lastSelectedNode) {
          // Simple range selection based on position proximity
          const startX = Math.min(lastSelectedNode.position.x, node.position.x);
          const endX = Math.max(lastSelectedNode.position.x, node.position.x);
          const startY = Math.min(lastSelectedNode.position.y, node.position.y);
          const endY = Math.max(lastSelectedNode.position.y, node.position.y);
          
          const nodesInRange = nodes.filter(n => 
            n.position.x >= startX && n.position.x <= endX &&
            n.position.y >= startY && n.position.y <= endY
          );
          
          const rangeNodeIds = nodesInRange.map(n => n.id);
          const newSelection = [...new Set([...selectedNodes, ...rangeNodeIds])];
          
          setSelectedNodes(newSelection);
          
          // Update React Flow selection
          const selectChanges = nodesInRange.map(n => ({ type: 'select' as const, id: n.id, selected: true }));
          onNodesChange(selectChanges);
          
          console.log('📐 Range selected:', rangeNodeIds.length, 'nodes');
        }
      } else {
        // Regular click: Single selection
        setSelectedNodeId(node.id);
        
        // Clear multi-selection and select only this node
        setSelectedNodes([node.id]);
        
        // Clear all selections first, then select this node
        const clearChanges = nodes.map(n => ({ type: 'select' as const, id: n.id, selected: false }));
        const selectChange = { type: 'select' as const, id: node.id, selected: true };
        onNodesChange([...clearChanges, selectChange]);
        
        // Update property panel
        setSelectedElementType('node');
        setSelectedElementId(node.id);
        setSelectedElementData(node.data);
        setShowPropertyPanel(true);
        
        console.log('🎯 Single selected:', node.id);
      }
      
      // Close edge context menu when clicking on nodes
      setShowEdgeContextMenu(false);
    },
    [selectedNodes, nodes, setSelectedNodeId, onNodesChange]
  );

  // Enhanced edge click handler with multi-selection support
  const onEdgeClick = useCallback(
    (event: React.MouseEvent, edge: any) => {
      event.stopPropagation();
      
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;
      
      console.log('🔗 Edge clicked:', edge.id, { ctrl: isCtrlOrCmd });
      
      if (isCtrlOrCmd) {
        // Ctrl/Cmd+Click: Toggle edge selection
        if (selectedEdges.includes(edge.id)) {
          // Remove from selection
          setSelectedEdges(prev => prev.filter(id => id !== edge.id));
          onEdgesChange([{ type: 'select', id: edge.id, selected: false }]);
          console.log('➖ Removed edge from selection:', edge.id);
        } else {
          // Add to selection
          setSelectedEdges(prev => [...prev, edge.id]);
          onEdgesChange([{ type: 'select', id: edge.id, selected: true }]);
          console.log('➕ Added edge to selection:', edge.id);
        }
      } else {
        // Regular click: Single edge selection
        setSelectedEdgeId(edge.id);
        
        // Clear multi-selection and select only this edge
        setSelectedEdges([edge.id]);
        
        // Clear all edge selections first, then select this edge
        const clearChanges = edges.map(e => ({ type: 'select' as const, id: e.id, selected: false }));
        const selectChange = { type: 'select' as const, id: edge.id, selected: true };
        onEdgesChange([...clearChanges, selectChange]);
        
        // Update property panel
        setSelectedElementType('edge');
        setSelectedElementId(edge.id);
        setSelectedElementData(edge.data);
        setShowPropertyPanel(true);
        
        console.log('🎯 Single edge selected:', edge.id);
      }
    },
    [selectedEdges, edges, onEdgesChange]
  );

  const onEdgeContextMenu = useCallback(
    (event: React.MouseEvent, edge: any) => {
      event.preventDefault();
      setSelectedEdgeId(edge.id);
      
      // Update property panel
      setSelectedElementType('edge');
      setSelectedElementId(edge.id);
      setSelectedElementData(edge.data);
      setShowPropertyPanel(true);
      
      setContextMenuPosition({
        x: event.clientX,
        y: event.clientY,
      });
      // setShowEdgeContextMenu(true); // Use property panel instead
    },
    []
  );

  // Enhanced pane click handler with box selection support
  const handlePaneClick = useCallback((event: React.MouseEvent) => {
    // Only clear selection if not holding Ctrl/Cmd and not starting a box selection
    const isCtrlOrCmd = event.ctrlKey || event.metaKey;
    
    if (!isCtrlOrCmd) {
      setShowEdgeContextMenu(false);
      setSelectedNodeId(null);
      
      // Clear all selections
      setSelectedNodes([]);
      setSelectedEdges([]);
      
      // Clear React Flow selections
      const clearNodeChanges = nodes.map(node => ({ type: 'select' as const, id: node.id, selected: false }));
      const clearEdgeChanges = edges.map(edge => ({ type: 'select' as const, id: edge.id, selected: false }));
      
      if (clearNodeChanges.length > 0) onNodesChange(clearNodeChanges);
      if (clearEdgeChanges.length > 0) onEdgesChange(clearEdgeChanges);
      
      // Clear property panel selection when clicking on empty space
      setSelectedElementType(null);
      setSelectedElementId(null);
      setSelectedElementData(null);
      
      console.log('🚫 Cleared selections on pane click');
    }
  }, [setSelectedNodeId, nodes, edges, onNodesChange, onEdgesChange]);

  const getBackgroundVariant = (): BackgroundVariant => {
    switch (backgroundPattern) {
      case 'dots': return BackgroundVariant.Dots;
      case 'lines': return BackgroundVariant.Lines;
      case 'cross': return BackgroundVariant.Cross;
      default: return BackgroundVariant.Dots;
    }
  };

  return (
    <div className={`h-screen w-full flex flex-col ${colorMode === 'dark' ? 'dark' : ''}`}>
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              🧠 Enhanced Mind Map Creator
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Save/Load Controls */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                autoSave();
                alert('Mind map auto-saved successfully!');
              }}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-2 px-3 py-1 rounded-lg border border-blue-200 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-700"
            >
              ⚡ Quick Save
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                const name = prompt('Enter mind map name:');
                if (name) {
                  saveMindMapToStorage(name);
                  alert(`Mind map "${name}" saved successfully!`);
                }
              }}
              className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 flex items-center gap-2 px-3 py-1 rounded-lg border border-green-200 dark:border-green-600 hover:bg-green-50 dark:hover:bg-green-700"
            >
              💾 Save As
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                const savedMaps = getSavedMindMaps();
                if (savedMaps.length === 0) {
                  alert('No saved mind maps found');
                  return;
                }
                const mapList = savedMaps.map((name, i) => `${i + 1}. ${name}`).join('\n');
                const selected = prompt(`Select mind map to load:\n${mapList}\n\nEnter name:`);
                if (selected && savedMaps.includes(selected)) {
                  if (loadMindMapFromStorage(selected)) {
                    alert(`Mind map "${selected}" loaded successfully!`);
                  } else {
                    alert('Failed to load mind map');
                  }
                }
              }}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-2 px-3 py-1 rounded-lg border border-blue-200 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-700"
            >
              📁 Load
            </button>
            {/* <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm('Load demo mind map? This will replace current content.')) {
                  loadDummyData();
                  alert('Demo mind map loaded successfully!');
                }
              }}
              className="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 flex items-center gap-2 px-3 py-1 rounded-lg border border-purple-200 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-700"
            >
              🎯 Demo
            </button> */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSidebar();
              }}
              className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {showSidebar ? '⬅️ Hide Controls' : '➡️ Show Controls'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowPropertyPanel(!showPropertyPanel);
              }}
              className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {showPropertyPanel ? '➡️ Hide Properties' : '⬅️ Show Properties'}
            </button>



          </div>
        </div>
      </div>

      {/* Left Sidebar - Positioned Absolutely */}
      {showSidebar && <LeftSidebar />}

      {/* Main Content with Responsive Left Sidebar */}
      <div className="flex-1 flex relative bg-gradient-to-br from-slate-100 via-gray-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Mind Map Canvas - Responsive Width */}
        <div className={`flex-1 ${showSidebar ? 'ml-80' : 'ml-0'} ${showPropertyPanel ? 'mr-80' : 'mr-0'} relative transition-all duration-300 p-6`}>
          {/* Paper-like Mind Map Container */}
          <div className="w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-gray-200 dark:border-gray-600 overflow-hidden relative ring-1 ring-gray-200 dark:ring-gray-700 ring-opacity-50">
            {/* Subtle paper texture overlay */}
            <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none bg-gradient-to-br from-gray-50 via-transparent to-gray-100 dark:from-gray-700 dark:via-transparent dark:to-gray-600"></div>
            {/* Paper corner fold effect */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-gray-100 to-transparent dark:from-gray-700 dark:to-transparent opacity-30 pointer-events-none"></div>
            <div ref={reactFlowWrapper} className="w-full h-full react-flow-wrapper relative z-10">
              <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onConnectStart={onConnectStart}
              onConnectEnd={onConnectEnd}
              onNodeDrag={onNodeDrag}
              onNodeDragStop={onNodeDragStop}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onNodeClick={onNodeClick}
              onEdgeClick={onEdgeClick}
              onEdgeContextMenu={onEdgeContextMenu}
              onPaneClick={handlePaneClick}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              
              // Theme
              colorMode={colorMode}
              
              // Interaction settings
              panOnDrag={panOnDrag}
              zoomOnScroll={zoomOnScroll}
              zoomOnPinch={zoomOnPinch}
              zoomOnDoubleClick={zoomOnDoubleClick}
              preventScrolling={preventScrolling}
              
              // Infinite zoom settings
              minZoom={0.01}  // Very small for infinite zoom out
              maxZoom={50}    // Very large for infinite zoom in
              
              // Grid and snapping
              snapToGrid={snapToGrid}
              snapGrid={[gridSize, gridSize]}
              
              // Visual settings
              fitView
              attributionPosition="bottom-left"
              
              // Enhanced selection settings
              selectNodesOnDrag={false} // We handle custom selection
              selectionOnDrag={true}    // Enable built-in selection box
              multiSelectionKeyCode={['Control', 'Meta']} // Ctrl/Cmd for multi-selection
              deleteKeyCode={null}      // We handle deletion in useEffect
              
              // Advanced Edge settings
              defaultEdgeOptions={{
                animated: edgeAnimations && animationsEnabled, // Only animate when both are enabled
                type: defaultEdgeType, // Use the store's edge type
                style: { 
                  strokeWidth: 3, // Make edges more visible
                  stroke: colorMode === 'dark' ? '#9CA3AF' : '#6B7280'
                },
                // Only show marker/arrow when edgeMarkers is enabled
                ...(edgeMarkers && {
                  markerEnd: {
                    type: 'arrowclosed',
                    color: colorMode === 'dark' ? '#9CA3AF' : '#6B7280'
                  }
                })
              }}
              
              // Connection settings
              connectionLineStyle={{ 
                stroke: '#3b82f6', 
                strokeWidth: 3,
                strokeDasharray: '8,4'
              }}
              connectionLineType={defaultEdgeType as any}
              
              // Advanced features for better connection reliability
              nodesDraggable={true}
              nodesConnectable={true}
              elementsSelectable={true}
              edgesReconnectable={reconnectEdges}
              reconnectRadius={proximityRadius}
              connectOnClick={true}  // Enable click to connect
            >
              {/* Background Component */}
              {showBackground && backgroundPattern !== 'none' && (
                <Background
                  variant={getBackgroundVariant()}
                  gap={backgroundGap}
                  size={backgroundSize}
                  className="opacity-50 dark:opacity-30"
                  color={colorMode === 'dark' ? '#374151' : '#e5e7eb'}
                />
              )}

              {/* Zoom and Fit Controls - Bottom Right */}
              {showControls && (
                <Controls
                  position="bottom-right"
                  showZoom={true}
                  showFitView={true}
                  showInteractive={true}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
                />
              )}

              {/* MiniMap - Top Right */}
              {showMiniMap && (
                <MiniMap
                  position="top-right"
                  nodeStrokeColor={(n: any) => {
                    if (n.data?.category === 'education') return '#3B82F6';
                    if (n.data?.category === 'technology') return '#10B981';
                    if (n.data?.category === 'ai') return '#8B5CF6';
                    if (n.data?.category === 'method') return '#F59E0B';
                    if (n.data?.category === 'resource') return '#EF4444';
                    if (n.data?.category === 'assessment') return '#06B6D4';
                    return '#6B7280';
                  }}
                  nodeColor={(n: any) => n.data?.color || '#ffffff'}
                  nodeBorderRadius={8}
                  maskColor={colorMode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.1)'}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
                />
              )}

              {/* Selection Toolbar - appears when multiple items are selected */}
              {(selectedNodes.length > 1 || selectedEdges.length > 0 || (selectedNodes.length > 0 && selectedEdges.length > 0)) && (
                <Panel position="top-center" className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-2">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900 rounded text-sm font-medium text-blue-700 dark:text-blue-300">
                      <span>📊</span>
                      <span>{selectedNodes.length} nodes, {selectedEdges.length} edges</span>
                    </div>
                    
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
                    
                    {/* Bulk Actions */}
                    <button
                      onClick={() => {
                        const nodesToDuplicate = nodes.filter(node => selectedNodes.includes(node.id));
                        nodesToDuplicate.forEach(node => {
                          const newPosition = {
                            x: node.position.x + 50,
                            y: node.position.y + 50
                          };
                          addNode(node.data, newPosition);
                        });
                        console.log('📋 Duplicated', nodesToDuplicate.length, 'selected nodes');
                      }}
                      className="px-2 py-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900 rounded flex items-center gap-1"
                      title="Duplicate selected nodes"
                    >
                      📋 Duplicate
                    </button>
                    
                    <button
                      onClick={() => {
                        if (selectedNodes.length > 1) {
                          alert(`Group ${selectedNodes.length} nodes (feature ready for implementation)`);
                          console.log('👥 Group nodes:', selectedNodes);
                        }
                      }}
                      className="px-2 py-1 text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900 rounded flex items-center gap-1"
                      title="Group selected nodes"
                      disabled={selectedNodes.length < 2}
                    >
                      👥 Group
                    </button>
                  </div>
                </Panel>
              )}

            </ReactFlow>
          </div>
        </div>
      </div>

        {/* Edge Context Menu */}
        {showEdgeContextMenu && selectedEdgeId && (
          <EdgeContextMenu
            edgeId={selectedEdgeId}
            position={contextMenuPosition}
            onClose={() => setShowEdgeContextMenu(false)}
            edgeData={edges.find(edge => edge.id === selectedEdgeId)?.data || {}}
          />
        )}
      </div>

      {/* Right Property Panel - Positioned Absolutely */}
      <RightPropertyPanel
        isOpen={showPropertyPanel}
        onClose={() => setShowPropertyPanel(false)}
        selectedType={selectedElementType}
        selectedId={selectedElementId}
        selectedData={selectedElementData}
        nodes={nodes}
        edges={edges}
      />
    </div>
  );
};

export default MindMapCreatorEnhanced;
