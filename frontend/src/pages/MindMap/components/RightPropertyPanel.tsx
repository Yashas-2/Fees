import React from 'react';
import EdgePropertyEditor from './EdgePropertyEditor';
import NodePropertyEditor from './NodePropertyEditor';

interface RightPropertyPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedType: 'node' | 'edge' | null;
  selectedId: string | null;
  selectedData: any;
  nodes: any[];
  edges: any[];
}

const RightPropertyPanel: React.FC<RightPropertyPanelProps> = ({
  isOpen,
  onClose,
  selectedType,
  selectedId,
  selectedData,
  nodes,
  edges,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed right-0 w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-lg z-30 flex flex-col" style={{ top: '5.5rem', height: 'calc(100vh - 5.5rem)' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {selectedType === 'edge' ? '🔗 Edge Properties' : '📦 Node Properties'}
        </h2>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          title="Close Properties Panel"
        >
          ✕
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {selectedType === 'edge' && selectedId && (
          <EdgePropertyEditor
            edgeId={selectedId}
            edgeData={edges.find(edge => edge.id === selectedId)?.data || {}}
            isPanel={true}
          />
        )}
        
        {selectedType === 'node' && selectedId && (
          <NodePropertyEditor
            nodeId={selectedId}
            nodeData={nodes.find(node => node.id === selectedId)?.data || {}}
            isPanel={true}
          />
        )}

        {!selectedType && (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-lg font-medium mb-2">Select an Element</h3>
            <p className="text-sm">
              Click on a node or edge to edit its properties here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RightPropertyPanel;
