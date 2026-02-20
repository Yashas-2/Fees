import React from 'react';
import { useMindMapStore } from '../stores/mindMapStore';

const NodeEdgeControls: React.FC = () => {
  const {
    // Node Controls
    showNodeHandles,
    nodeResizable,
    nodeRotatable,
    proximityConnect,
    proximityRadius,
    
    // Edge Controls
    defaultEdgeType,
    defaultEdgeColor,
    edgeAnimations,
    edgeLabels,
    edgeMarkers,
    multiConnect,
    reconnectEdges,
    deleteEdgeOnDrop,
    floatingEdges,
    customConnectionLine,
    intersectionHighlight,
    
    // Actions
    toggleNodeHandles,
    toggleNodeResizable,
    toggleNodeRotatable,
    toggleProximityConnect,
    setProximityRadius,
    setDefaultEdgeType,
    setDefaultEdgeColor,
    toggleEdgeAnimations,
    toggleEdgeLabels,
    toggleEdgeMarkers,
    toggleMultiConnect,
    toggleReconnectEdges,
    toggleDeleteEdgeOnDrop,
    toggleFloatingEdges,
    toggleCustomConnectionLine,
    toggleIntersectionHighlight,
  } = useMindMapStore();

  return (
    <div className="space-y-6">
      {/* Node Controls */}
      <div>
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          🔵 Node Controls
          <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full">Advanced</span>
        </h4>
        
        <div className="space-y-3">
          {/* Node Features */}
          <div className="grid grid-cols-1 gap-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleNodeHandles();
              }}
              className={`px-3 py-2 text-sm rounded transition-all ${
                showNodeHandles 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              🎯 {showNodeHandles ? 'Hide' : 'Show'} Node Handles
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleNodeResizable();
              }}
              className={`px-3 py-2 text-sm rounded transition-all ${
                nodeResizable 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              📐 {nodeResizable ? 'Disable' : 'Enable'} Node Resizer
            </button>
            
            {/* <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleNodeRotatable();
              }}
              className={`px-3 py-2 text-sm rounded transition-all ${
                nodeRotatable 
                  ? 'bg-orange-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              🔄 {nodeRotatable ? 'Disable' : 'Enable'} Rotatable Nodes
            </button> */}
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleProximityConnect();
              }}
              className={`px-3 py-2 text-sm rounded transition-all ${
                proximityConnect 
                  ? 'bg-teal-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              🎯 {proximityConnect ? 'Disable' : 'Enable'} Proximity Connect
            </button>
          </div>
          
          {/* Proximity Radius */}
          {proximityConnect && (
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Proximity Radius: {proximityRadius}px
              </label>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={proximityRadius} 
                onChange={(e) => setProximityRadius(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* Edge Controls
      <div>
        <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          ↗️ Edge Controls
          <span className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-2 py-1 rounded-full">Professional</span>
        </h4>
        
        <div className="space-y-3">

          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Default Edge Type</label>
            <select 
              value={defaultEdgeType} 
              onChange={(e) => setDefaultEdgeType(e.target.value as any)}
              className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="smoothstep">🌊 Smooth Step (Curved)</option>
              <option value="straight">➖ Straight</option>
              <option value="step">📐 Step</option>
              <option value="bezier">🎨 Bezier</option>
              <option value="default">🔧 Default</option>
            </select>
          </div>
          

          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-2">Edge Colors</label>
            <div className="grid grid-cols-6 gap-1">
              {[
                { color: '#3B82F6', name: 'Blue' },
                { color: '#10B981', name: 'Green' },
                { color: '#8B5CF6', name: 'Purple' },
                { color: '#F59E0B', name: 'Orange' },
                { color: '#EF4444', name: 'Red' },
                { color: '#06B6D4', name: 'Cyan' },
                { color: '#84CC16', name: 'Lime' },
                { color: '#F97316', name: 'Amber' },
                { color: '#EC4899', name: 'Pink' },
                { color: '#6B7280', name: 'Gray' },
                { color: '#000000', name: 'Black' },
                { color: '#FFFFFF', name: 'White' },
              ].map((colorOption) => (
                <button
                  key={colorOption.color}
                  title={`${colorOption.name} Edge`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDefaultEdgeColor(colorOption.color);
                  }}
                  className={`
                    w-6 h-6 rounded border-2 hover:scale-110 transition-transform
                    ${defaultEdgeColor === colorOption.color 
                      ? 'border-blue-500 ring-2 ring-blue-300' 
                      : 'border-gray-300 dark:border-gray-600'
                    }
                  `}
                />
              ))}
            </div>
          </div>
          

          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleEdgeAnimations();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                edgeAnimations 
                  ? 'bg-green-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              ✨ Animations
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleEdgeLabels();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                edgeLabels 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🏷️ Labels
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleEdgeMarkers();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                edgeMarkers 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              ➤ Markers
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleMultiConnect();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                multiConnect 
                  ? 'bg-orange-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🔗 Multi Connect
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleReconnectEdges();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                reconnectEdges 
                  ? 'bg-teal-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🔄 Reconnect
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleDeleteEdgeOnDrop();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                deleteEdgeOnDrop 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🗑️ Delete Drop
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleFloatingEdges();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                floatingEdges 
                  ? 'bg-indigo-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🎈 Floating
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleCustomConnectionLine();
              }}
              className={`px-2 py-2 text-xs rounded transition-all ${
                customConnectionLine 
                  ? 'bg-pink-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              🎨 Custom Line
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleIntersectionHighlight();
              }}
              className={`px-2 py-2 text-xs rounded col-span-2 transition-all ${
                intersectionHighlight 
                  ? 'bg-yellow-500 text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              ⚡ Intersection Highlight
            </button>
          </div>
        </div>
      </div> */}

      {/* Feature Info */}
      {/* <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
        <h5 className="font-medium text-xs text-blue-800 dark:text-blue-300 mb-2">🚀 Advanced Features Active</h5>
        <div className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
          <div>• Individual node movement and editing</div>
          <div>• Multi-type edge connections</div>
          <div>• Real-time visual feedback</div>
          <div>• Professional workflow tools</div>
        </div>
      </div> */}
    </div>
  );
};

export default NodeEdgeControls;
