import React from 'react';
import { useMindMapStore } from '../stores/mindMapStore';

const QuickAddNodes: React.FC = () => {
  const {
    addEducationNode,
    addTechnologyNode,
    addAINode,
  } = useMindMapStore();

  const quickNodeTypes = [
    {
      name: 'Education',
      icon: '🎓',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      description: 'Learning concepts',
      action: addEducationNode,
    },
    {
      name: 'Technology',
      icon: '💻',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      description: 'Tech solutions',
      action: addTechnologyNode,
    },
    {
      name: 'AI/ML',
      icon: '🤖',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      description: 'AI algorithms',
      action: addAINode,
    },
  ];

  return (
    <div>
      <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
        ⚡ Quick Add Nodes
        <span className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded-full">Fast</span>
      </h4>
      
      <div className="grid grid-cols-1 gap-2">
        {quickNodeTypes.map((nodeType) => (
          <button
            key={nodeType.name}
            onClick={nodeType.action}
            className={`
              group flex items-center gap-3 p-3 rounded-lg text-white
              ${nodeType.color} ${nodeType.hoverColor}
              transform hover:scale-105 transition-all duration-200
              shadow-md hover:shadow-lg
            `}
          >
            <span className="text-lg group-hover:scale-110 transition-transform">
              {nodeType.icon}
            </span>
            <div className="flex-1 text-left">
              <div className="text-sm font-medium">{nodeType.name}</div>
              <div className="text-xs opacity-90">{nodeType.description}</div>
            </div>
            <span className="text-xs opacity-75 group-hover:opacity-100">+</span>
          </button>
        ))}
      </div>
      
      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
          <div>🎯 <strong>Tip:</strong> Nodes auto-position</div>
          <div>✏️ <strong>Edit:</strong> Double-click any node</div>
          <div>🔗 <strong>Connect:</strong> Drag between handles</div>
        </div>
      </div>
    </div>
  );
};

export default QuickAddNodes;
