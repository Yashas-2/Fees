import React from 'react';
import { Panel } from '@xyflow/react';
import { useMindMapStore } from '../stores/mindMapStore';

const MindMapControls: React.FC = () => {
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
  } = useMindMapStore();

  return (
    <Panel position="top-right" className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 min-w-80 max-h-96 overflow-y-auto">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">🎛️ React Flow Controls</h3>
      
      {/* Theme Controls */}
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">🎨 Theme & Appearance</h4>
        <div className="space-y-2">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Color Mode</label>
            <select 
              value={colorMode} 
              onChange={(e) => setColorMode(e.target.value as 'light' | 'dark' | 'system')}
              className="w-full p-1 text-xs border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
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
              className="w-full p-1 text-xs border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="dots">Dots</option>
              <option value="lines">Lines</option>
              <option value="cross">Cross</option>
              <option value="none">None</option>
            </select>
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1">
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
            <div className="flex-1">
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
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">📐 Layout & Positioning</h4>
        <div className="space-y-2">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Layout Engine</label>
            <select 
              value={layoutEngine} 
              onChange={(e) => setLayoutEngine(e.target.value as 'manual' | 'dagre' | 'elkjs' | 'force')}
              className="w-full p-1 text-xs border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="manual">Manual</option>
              <option value="dagre">Dagre (Hierarchical)</option>
              <option value="elkjs">ELK.js (Advanced)</option>
              <option value="force">Force (Physics)</option>
            </select>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={applyLayout}
              className="flex-1 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Apply Layout
            </button>
            <button 
              onClick={toggleAutoLayout}
              className={`flex-1 px-2 py-1 text-xs rounded ${autoLayout ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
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
            <label className="text-xs text-gray-600 dark:text-gray-400">Snap to Grid</label>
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
      </div>

      {/* Animation Controls */}
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">✨ Animations</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={animationsEnabled} 
              onChange={toggleAnimations}
              className="w-4 h-4"
            />
            <label className="text-xs text-gray-600 dark:text-gray-400">Enable Animations</label>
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
      </div>

      {/* Export Controls */}
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">📤 Export & Download</h4>
        <div className="space-y-2">
          <div className="flex gap-2">
            <select 
              value={exportFormat} 
              onChange={(e) => setExportFormat(e.target.value as 'png' | 'jpg' | 'svg' | 'json')}
              className="flex-1 p-1 text-xs border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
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
          
          <div className="grid grid-cols-3 gap-1">
            <button 
              onClick={downloadAsImage}
              className="px-2 py-1 text-xs bg-purple-500 text-white rounded hover:bg-purple-600"
            >
              📸 Image
            </button>
            <button 
              onClick={downloadAsSVG}
              className="px-2 py-1 text-xs bg-indigo-500 text-white rounded hover:bg-indigo-600"
            >
              🎨 SVG
            </button>
            <button 
              onClick={downloadAsJSON}
              className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
            >
              📄 JSON
            </button>
          </div>
        </div>
      </div>

      {/* UI Controls */}
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">🎛️ UI Controls</h4>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button 
              onClick={toggleMiniMap}
              className={`px-2 py-1 rounded ${showMiniMap ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              🗺️ MiniMap
            </button>
            <button 
              onClick={toggleControls}
              className={`px-2 py-1 rounded ${showControls ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              🎮 Controls
            </button>
            <button 
              onClick={toggleBackground}
              className={`px-2 py-1 rounded ${showBackground ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              🖼️ Background
            </button>
          </div>
        </div>
      </div>

      {/* Interaction Controls */}
      <div className="mb-4">
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">🖱️ Interactions</h4>
        <div className="space-y-1">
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
                className="w-3 h-3"
              />
              <label className="text-xs text-gray-600 dark:text-gray-400">{label}</label>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
};

export default MindMapControls;
