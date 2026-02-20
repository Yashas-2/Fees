import React from 'react';
import { useMindMapStore } from '../stores/mindMapStore';
import NodeEdgeControls from './NodeEdgeControls';

const LeftSidebar: React.FC = () => {
  const {
    // Theme state
    colorMode,
    backgroundPattern,
    backgroundGap,
    backgroundSize,
    
    // Layout state
    layoutEngine,
    autoLayout,
    snapToGrid,
    gridSize,
    
    // Animation state
    animationsEnabled,
    animationDuration,
    
    // Export state
    exportFormat,
    exportQuality,
    
    // Controls state
    showMiniMap,
    showControls,
    showBackground,
    panOnDrag,
    zoomOnScroll,
    zoomOnPinch,
    zoomOnDoubleClick,
    preventScrolling,
    
    // Actions
    setColorMode,
    setBackgroundPattern,
    setBackgroundGap,
    setBackgroundSize,
    setLayoutEngine,
    toggleAutoLayout,
    toggleSnapToGrid,
    setGridSize,
    applyLayout,
    toggleAnimations,
    setAnimationDuration,
    setExportFormat,
    setExportQuality,
    downloadAsImage,
    downloadAsSVG,
    downloadAsJSON,
    toggleMiniMap,
    toggleControls,
    toggleBackground,
    setPanOnDrag,
    setZoomOnScroll,
    setZoomOnPinch,
    setZoomOnDoubleClick,
    setPreventScrolling,
    addNode,
    refreshConnectionHandles,
    loadMindMap,
    
    // Advanced connection management
    preventEdgeReplacement,
    setPreventEdgeReplacement,
  } = useMindMapStore();

  return (
    <div className="sidebar fixed left-0 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg z-10 overflow-y-auto" style={{ top: '5.5rem', height: 'calc(100vh - 5.5rem)' }}>
      <div className="p-4 space-y-6">
        
        {/* Enhanced Node Types */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">📋 Node Types</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { type: 'course', icon: '📚', label: 'Course', color: '#8B5CF6' },
              { type: 'lesson', icon: '🎓', label: 'Lesson', color: '#3B82F6' },
              { type: 'test', icon: '📝', label: 'Test', color: '#EF4444' },
              { type: 'quiz', icon: '❓', label: 'Quiz', color: '#EC4899' },
              { type: 'assignment', icon: '📋', label: 'Assignment', color: '#F59E0B' },
              { type: 'user', icon: '👤', label: 'User', color: '#10B981' },
              { type: 'resource', icon: '📚', label: 'Resource', color: '#6366F1' },
              { type: 'assessment', icon: '📊', label: 'Assessment', color: '#06B6D4' },
            ].map(({ type, icon, label, color }) => (
              <div
                key={type}
                className="p-2 border border-gray-200 dark:border-gray-600 rounded-lg cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.setData('application/reactflow', type);
                  event.dataTransfer.effectAllowed = 'move';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  addNode(
                    { 
                      label: `New ${label}`,
                      nodeType: type as any,
                      category: type as any,
                      icon: icon,
                      color: color,
                      heading: `${label} Title`,
                      description: `This is a new ${label.toLowerCase()}`,
                      bulletPoints: [],
                      status: 'draft',
                      priority: 'medium'
                    },
                    { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 }
                  );
                }}
                style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
                title={`Drag to canvas or click to add ${label}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{icon}</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{label}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Drag to canvas or click to add. Each type has specialized fields and features.
          </p>
        </div>

        {/* Enhanced Quick Add */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">⚡ Quick Actions</h4>
          <div className="space-y-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addNode(
                  { 
                    label: 'Enhanced Node', 
                    nodeType: 'default',
                    category: 'education',
                    heading: 'Node Title',
                    description: 'Click to expand and see enhanced features',
                    bulletPoints: ['Feature 1', 'Feature 2', 'Feature 3'],
                    icon: '📄',
                    status: 'draft',
                    priority: 'medium'
                  },
                  { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 }
                );
              }}
              className="w-full px-3 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span className="text-sm">✨</span>
              Enhanced Node
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                addNode(
                  { 
                    label: 'Simple Node', 
                    nodeType: 'default',
                    category: 'education',
                    icon: '📝'
                  },
                  { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 }
                );
              }}
              className="w-full px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span className="text-sm">📝</span>
              Simple Node
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Double-click any node to edit. Click expand button (📋) to see all features.
          </p>
        </div>
        
        {/* Smart Connections */}
        {/* <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">🔗 Smart Connections</h4>
          <div className="space-y-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                refreshConnectionHandles();
              }}
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg"
            >
              🔄 Optimize All Connections
            </button>
            
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={preventEdgeReplacement} 
                onChange={(e) => setPreventEdgeReplacement(e.target.checked)}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-600 dark:text-gray-400">Prevent Duplicate Connections</label>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Automatically adjusts all connections to use the best handle positions. Enable duplicate prevention to avoid creating multiple edges between the same nodes.
            </p>
          </div>
        </div> */}
        
        {/* Node & Edge Advanced Controls */}
        <NodeEdgeControls />
        
        {/* Theme Controls */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">🎨 Theme & Appearance</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Color Mode</label>
              <select 
                value={colorMode} 
                onChange={(e) => setColorMode(e.target.value as 'light' | 'dark' | 'system')}
                className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Background Pattern</label>
              <select 
                value={backgroundPattern} 
                onChange={(e) => setBackgroundPattern(e.target.value as 'dots' | 'lines' | 'cross' | 'none')}
                className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="dots">Dots</option>
                <option value="lines">Lines</option>
                <option value="cross">Cross</option>
                <option value="none">None</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Gap: {backgroundGap}</label>
                <input 
                  type="range" 
                  min="10" 
                  max="50" 
                  value={backgroundGap} 
                  onChange={(e) => setBackgroundGap(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Size: {backgroundSize}</label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="3" 
                  step="0.1"
                  value={backgroundSize} 
                  onChange={(e) => setBackgroundSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Layout Controls */}
        {/* <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">📐 Layout & Positioning</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Layout Engine</label>
              <select 
                value={layoutEngine} 
                onChange={(e) => setLayoutEngine(e.target.value as 'manual' | 'dagre' | 'elkjs' | 'force')}
                className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="manual">Manual</option>
                <option value="dagre">Dagre (Hierarchical)</option>
                <option value="elkjs">ELK.js (Advanced)</option>
                <option value="force">Force (Physics)</option>
              </select>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  applyLayout();
                }}
                className="flex-1 px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Apply Layout
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleAutoLayout();
                }}
                className={`flex-1 px-3 py-2 text-sm rounded ${autoLayout ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                Auto Layout
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={snapToGrid} 
                onChange={toggleSnapToGrid}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-600 dark:text-gray-400">Snap to Grid</label>
            </div>
            
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Grid Size: {gridSize}</label>
              <input 
                type="range" 
                min="10" 
                max="50" 
                value={gridSize} 
                onChange={(e) => setGridSize(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div> */}

        {/* Animation Controls */}
        {/* <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">✨ Animations</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={animationsEnabled} 
                onChange={toggleAnimations}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-600 dark:text-gray-400">Enable Animations</label>
            </div>
            
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Duration: {animationDuration}ms</label>
              <input 
                type="range" 
                min="100" 
                max="1000" 
                value={animationDuration} 
                onChange={(e) => setAnimationDuration(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div> */}

        {/* Export Controls */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">📤 Export & Save</h4>
          <div className="space-y-3">
            <div className="flex gap-2">
              <select 
                value={exportFormat} 
                onChange={(e) => setExportFormat(e.target.value as 'png' | 'jpg' | 'svg' | 'json')}
                className="flex-1 p-2 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="png">PNG</option>
                <option value="jpg">JPG</option>
                <option value="svg">SVG</option>
                <option value="json">JSON</option>
              </select>
              
              {(exportFormat === 'png' || exportFormat === 'jpg') && (
                <div className="flex-1">
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Quality: {exportQuality}</label>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="1" 
                    step="0.1"
                    value={exportQuality} 
                    onChange={(e) => setExportQuality(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  downloadAsImage();
                }}
                className="px-2 py-2 text-sm bg-purple-500 text-white rounded hover:bg-purple-600"
              >
                📸 Image
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  downloadAsSVG();
                }}
                className="px-2 py-2 text-sm bg-indigo-500 text-white rounded hover:bg-indigo-600"
              >
                🎨 SVG
              </button>
            </div>
            
            {/* Enhanced JSON Export/Import */}
            <div className="space-y-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  downloadAsJSON();
                }}
                className="w-full px-3 py-2 text-sm bg-green-500 text-white rounded hover:bg-green-600 font-medium"
              >
                � Save Mind Map (JSON)
              </button>
              
              <input
                type="file"
                accept=".json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      try {
                        const content = event.target?.result as string;
                        const data = JSON.parse(content);
                        if (data.nodes && data.edges) {
                          loadMindMap(data.nodes, data.edges);
                          alert('Mind map loaded successfully!');
                        } else {
                          alert('Invalid mind map file format.');
                        }
                      } catch (error) {
                        alert('Error loading mind map file.');
                        console.error('Load error:', error);
                      }
                    };
                    reader.readAsText(file);
                  }
                  // Reset input
                  e.target.value = '';
                }}
                className="hidden"
                id="mindmap-file-input"
              />
              <label
                htmlFor="mindmap-file-input"
                className="w-full px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 font-medium cursor-pointer block text-center"
              >
                📁 Load Mind Map (JSON)
              </label>
            </div>
          </div>
        </div>

        {/* UI Controls */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">🎛️ UI Controls</h4>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMiniMap();
                }}
                className={`px-3 py-2 rounded ${showMiniMap ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                🗺️ MiniMap
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleControls();
                }}
                className={`px-3 py-2 rounded ${showControls ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                🎮 Controls
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleBackground();
                }}
                className={`px-3 py-2 rounded col-span-2 ${showBackground ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                🖼️ Background
              </button>
            </div>
          </div>
        </div>

        {/* Interaction Controls */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">🖱️ Interactions</h4>
          <div className="space-y-2">
            {[
              { label: 'Pan on Drag', value: panOnDrag, setter: setPanOnDrag },
              { label: 'Zoom on Scroll', value: zoomOnScroll, setter: setZoomOnScroll },
              { label: 'Zoom on Pinch', value: zoomOnPinch, setter: setZoomOnPinch },
              { label: 'Zoom on Double Click', value: zoomOnDoubleClick, setter: setZoomOnDoubleClick },
              { label: 'Prevent Scrolling', value: preventScrolling, setter: setPreventScrolling },
            ].map(({ label, value, setter }) => (
              <div key={label} className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={value} 
                  onChange={(e) => setter(e.target.checked)}
                  className="w-4 h-4"
                />
                <label className="text-sm text-gray-600 dark:text-gray-400">{label}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Demo */}
        {/* <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-lg">
          <h4 className="font-medium mb-2">🎭 Feature Showcase</h4>
          <p className="text-sm mb-3 opacity-90">
            Experience live demonstrations of all React Flow capabilities
          </p>
          <button className="w-full px-4 py-2 bg-white text-purple-600 rounded hover:bg-gray-100 font-medium">
            🚀 Start Demo
          </button>
        </div> */}

      </div>
    </div>
  );
};

export default LeftSidebar;
