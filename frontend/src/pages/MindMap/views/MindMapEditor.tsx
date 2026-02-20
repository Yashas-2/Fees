import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  Connection,
  Edge,
  BackgroundVariant,
  Panel,
  useReactFlow,
  ConnectionLineType,
  OnConnectStart,
  OnConnectEnd,
} from '@xyflow/react';
import { useMindMapStore } from '../stores/mindMapStore';
import AdvancedNode from '../components/AdvancedNode';
import AdvancedEdge from '../components/AdvancedEdge';
import LeftSidebar from '../components/LeftSidebar';
import FeatureShowcase from '../components/FeatureShowcase';

const nodeTypes = {
  mindmap: AdvancedNode,
};

const edgeTypes = {
  mindmap: AdvancedEdge,
};

const MindMapCreatorEnhanced: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();
  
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
    showNodeHandles,
    multiConnect,
    reconnectEdges,
    proximityConnect,
    proximityRadius,
    
    // Actions
    addNode,
    addEdge,
    setSelectedNodeId,
    toggleSidebar,
  } = useMindMapStore();

  const navigateToView = (view: string) => {
    // Simple navigation logic
    if (view === 'dashboard') {
      window.location.hash = '#/mindmap';
    }
  };

  // Proximity connection state
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStart, setConnectionStart] = useState<{ nodeId: string; handleId: string; position: { x: number; y: number } } | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [nearbyNode, setNearbyNode] = useState<string | null>(null);

  // Mouse tracking for proximity connections
  const handleMouseMove = useCallback((event: React.MouseEvent) => {
    if (!proximityConnect || !isConnecting) return;
    
    const bounds = reactFlowWrapper.current?.getBoundingClientRect();
    if (!bounds) return;
    
    const position = screenToFlowPosition({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
    
    setMousePosition(position);
    
    // Find nearby nodes
    const nearby = nodes.find(node => {
      const distance = Math.sqrt(
        Math.pow(position.x - (node.position.x + (node.width || 200) / 2), 2) +
        Math.pow(position.y - (node.position.y + (node.height || 100) / 2), 2)
      );
      return distance <= proximityRadius && node.id !== connectionStart?.nodeId;
    });
    
    setNearbyNode(nearby?.id || null);
  }, [proximityConnect, isConnecting, nodes, connectionStart, proximityRadius, screenToFlowPosition]);

  // Handle connection start
  const onConnectStart: OnConnectStart = useCallback((event, { nodeId, handleId }) => {
    if (!proximityConnect) return;
    
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    
    setIsConnecting(true);
    setConnectionStart({
      nodeId,
      handleId,
      position: { x: node.position.x, y: node.position.y }
    });
  }, [proximityConnect, nodes]);

  // Handle connection end
  const onConnectEnd: OnConnectEnd = useCallback((event) => {
    if (!proximityConnect || !isConnecting || !connectionStart || !nearbyNode) {
      setIsConnecting(false);
      setConnectionStart(null);
      setNearbyNode(null);
      return;
    }
    
    // Create connection
    addEdge(connectionStart.nodeId, nearbyNode);
    
    setIsConnecting(false);
    setConnectionStart(null);
    setNearbyNode(null);
  }, [proximityConnect, isConnecting, connectionStart, nearbyNode, addEdge]);

  const onConnect = useCallback(
    (params: Connection) => {
      if (params.source && params.target) {
        addEdge(params.source, params.target);
      }
    },
    [addEdge]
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
    };
    return colors[type] || '#6B7280';
  };

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: any) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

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
            <button
              onClick={() => navigateToView('dashboard')}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-2"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              🧠 Enhanced Mind Map Creator
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSidebar}
              className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {showSidebar ? '⬅️ Hide Controls' : '➡️ Show Controls'}
            </button>
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              🚀 ALL React Flow Features
            </div>
          </div>
        </div>
      </div>

      {/* Main Content with Responsive Left Sidebar */}
      <div className="flex-1 flex relative bg-gray-50 dark:bg-gray-900">
        {/* Left Sidebar - Conditionally Rendered */}
        {showSidebar && <LeftSidebar />}
        
        {/* Mind Map Canvas - Responsive Width */}
        <div className={`flex-1 ${showSidebar ? 'ml-80' : 'ml-0'} relative transition-all duration-300`}>
          <div ref={reactFlowWrapper} className="w-full h-full react-flow-wrapper">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onConnectStart={onConnectStart}
              onConnectEnd={onConnectEnd}
              onMouseMove={handleMouseMove}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onNodeClick={onNodeClick}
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
              
              // Grid and snapping
              snapToGrid={snapToGrid}
              snapGrid={[gridSize, gridSize]}
              
              // Visual settings
              fitView
              attributionPosition="bottom-left"
              
              // Advanced Edge settings
              defaultEdgeOptions={{
                animated: edgeAnimations || animationsEnabled,
                type: 'mindmap',
                style: { 
                  strokeWidth: 2,
                  stroke: colorMode === 'dark' ? '#6B7280' : '#9CA3AF'
                },
              }}
              
              // Connection settings
              connectionLineStyle={{ stroke: '#b1b1b7', strokeWidth: 2 }}
              connectionLineType={defaultEdgeType as any}
              
              // Advanced features
              nodesDraggable={true}
              nodesConnectable={true}
              elementsSelectable={true}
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

              {/* Proximity Connection Visual Feedback */}
              {proximityConnect && isConnecting && connectionStart && (
                <svg
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 1000,
                  }}
                >
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 10 3.5, 0 7"
                        fill="#3b82f6"
                      />
                    </marker>
                  </defs>
                  <line
                    x1={connectionStart.position.x + 100}
                    y1={connectionStart.position.y + 50}
                    x2={mousePosition.x}
                    y2={mousePosition.y}
                    stroke={nearbyNode ? "#10b981" : "#3b82f6"}
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    markerEnd="url(#arrowhead)"
                  />
                  {nearbyNode && (
                    <circle
                      cx={mousePosition.x}
                      cy={mousePosition.y}
                      r={proximityRadius}
                      fill="rgba(16, 185, 129, 0.1)"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="3,3"
                    />
                  )}
                </svg>
              )}

            </ReactFlow>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindMapCreatorEnhanced;
