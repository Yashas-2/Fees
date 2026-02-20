import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Handle, NodeProps, Position } from '@xyflow/react';
import { useMindMapStore, MindMapNodeData } from '../stores/mindMapStore';
import { cn } from '@/lib/utils';
import { GripVertical, Edit2, Trash2, Plus, Eye, EyeOff } from 'lucide-react';

// Category configurations with colors and icons
const categoryConfig = {
  education: {
    color: '#4F46E5', // Indigo
    bgColor: '#EEF2FF',
    borderColor: '#C7D2FE',
    textColor: '#1E1B4B',
    icon: '🎓',
  },
  method: {
    color: '#059669', // Emerald
    bgColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    textColor: '#064E3B',
    icon: '⚙️',
  },
  technology: {
    color: '#DC2626', // Red
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
    textColor: '#7F1D1D',
    icon: '💻',
  },
  ai: {
    color: '#7C3AED', // Violet
    bgColor: '#F3E8FF',
    borderColor: '#DDD6FE',
    textColor: '#3C1A78',
    icon: '🤖',
  },
  resource: {
    color: '#EA580C', // Orange
    bgColor: '#FFF7ED',
    borderColor: '#FED7AA',
    textColor: '#7C2D12',
    icon: '📚',
  },
  assessment: {
    color: '#0891B2', // Cyan
    bgColor: '#ECFEFF',
    borderColor: '#A5F3FC',
    textColor: '#164E63',
    icon: '📊',
  },
};

const MindMapNode: React.FC<NodeProps> = ({ id, data, selected }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  
  // Type cast the data properly
  const nodeData = data as unknown as MindMapNodeData;
  const nodeId = id as string;
  const [inputValue, setInputValue] = useState(nodeData.label);
  
  const { 
    updateNodeData, 
    deleteNode, 
    addNode, 
    setSelectedNodeId, 
    selectedNodeId,
    isEditing,
    setIsEditing 
  } = useMindMapStore();

  const config = categoryConfig[nodeData.category] || categoryConfig.education;
  const isSelected = selectedNodeId === nodeId;
  const isFocused = isEditing && isSelected;

  // Dynamic width calculation based on text length
  useLayoutEffect(() => {
    if (inputRef.current) {
      const minWidth = 120;
      const calculatedWidth = Math.max(minWidth, nodeData.label.length * 8 + 40);
      inputRef.current.style.width = `${calculatedWidth}px`;
    }
  }, [nodeData.label]);

  // Auto-focus newly created nodes
  useEffect(() => {
    if (nodeData.label === 'New Node' && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
        setIsEditing(true);
        setSelectedNodeId(nodeId);
      }, 50);
    }
  }, []);

  // Handle label updates
  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleLabelSubmit = () => {
    if (inputValue.trim()) {
      updateNodeData(nodeId, { label: inputValue.trim() });
      setIsEditing(false);
    } else {
      setInputValue(nodeData.label); // Reset to original value
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleLabelSubmit();
      inputRef.current?.blur();
    } else if (e.key === 'Escape') {
      setInputValue(nodeData.label);
      setIsEditing(false);
      inputRef.current?.blur();
    }
  };

  // Handle node interactions
  const handleNodeClick = () => {
    setSelectedNodeId(nodeId);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNode(nodeId);
  };

  const handleAddChild = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Calculate position for new child node
    const newPosition = {
      x: 200, // Relative to parent
      y: 80,
    };

    addNode(
      {
        label: 'New Node',
        category: nodeData.category,
        color: config.color,
      },
      newPosition,
      nodeId
    );
  };

  // Tooltip content
  const tooltipContent = (
    <div className="absolute z-50 p-3 bg-white border border-gray-200 rounded-lg shadow-lg max-w-xs -top-2 left-full ml-2">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{config.icon}</span>
        <span className="font-semibold text-gray-900">{nodeData.label}</span>
      </div>
      {nodeData.description && (
        <p className="text-sm text-gray-600 mb-2">{nodeData.description}</p>
      )}
      <div className="text-xs text-gray-500 capitalize">
        Category: {nodeData.category}
      </div>
      {nodeData.metadata && Object.keys(nodeData.metadata).length > 0 && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <div className="text-xs text-gray-500">Metadata:</div>
          {Object.entries(nodeData.metadata).map(([key, value]) => (
            <div key={key} className="text-xs text-gray-600">
              {key}: {String(value)}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div 
      className={cn(
        "relative transition-all duration-200 ease-in-out",
        isSelected && "scale-105"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleNodeClick}
    >
      {/* Main Node Container */}
      <div
        className={cn(
          "relative border-2 rounded-lg shadow-sm transition-all duration-200",
          "hover:shadow-md focus-within:shadow-md",
          "min-h-[40px] min-w-[120px]"
        )}
        style={{
          backgroundColor: config.bgColor,
          borderColor: isSelected ? config.color : config.borderColor,
          color: config.textColor,
        }}
      >
        {/* Content Container */}
        <div className="flex items-center relative">
          {/* Drag Handle */}
          <div 
            className={cn(
              "drag-handle flex items-center justify-center w-6 h-full cursor-move",
              "opacity-0 hover:opacity-100 transition-opacity duration-200",
              "pointer-events-auto"
            )}
            style={{ color: config.color }}
          >
            <GripVertical size={14} />
          </div>

          {/* Node Icon */}
          <div className="flex-shrink-0 text-lg mr-2 ml-1">
            {nodeData.icon || config.icon}
          </div>

          {/* Label Input */}
          <input
            ref={inputRef}
            value={inputValue}
            onChange={handleLabelChange}
            onBlur={handleLabelSubmit}
            onKeyDown={handleKeyDown}
            className={cn(
              "flex-1 bg-transparent border-none outline-none font-medium text-sm",
              "pointer-events-none min-w-0",
              isFocused && "pointer-events-auto bg-white/50 rounded px-1"
            )}
            style={{ 
              color: config.textColor,
              pointerEvents: isFocused ? 'auto' : 'none'
            }}
            readOnly={!isFocused}
          />

          {/* Action Buttons */}
          {(isHovered || isSelected) && (
            <div className="flex items-center gap-1 ml-2 mr-1">
              <button
                onClick={handleEdit}
                className={cn(
                  "p-1 rounded hover:bg-white/50 transition-colors",
                  "opacity-70 hover:opacity-100"
                )}
                title="Edit node"
              >
                <Edit2 size={12} />
              </button>
              <button
                onClick={handleAddChild}
                className={cn(
                  "p-1 rounded hover:bg-white/50 transition-colors",
                  "opacity-70 hover:opacity-100"
                )}
                title="Add child node"
              >
                <Plus size={12} />
              </button>
              {nodeId !== 'root' && (
                <button
                  onClick={handleDelete}
                  className={cn(
                    "p-1 rounded hover:bg-red-100 hover:text-red-600 transition-colors",
                    "opacity-70 hover:opacity-100"
                  )}
                  title="Delete node"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tooltip */}
        {isHovered && nodeData.description && !isFocused && tooltipContent}
      </div>

      {/* Handles for connections */}
      <Handle
        type="target"
        position={Position.Top}
        className={cn(
          "!w-3 !h-3 !border-2 !opacity-0 hover:!opacity-100 transition-opacity",
          "!-top-1.5 !left-1/2 !transform !-translate-x-1/2"
        )}
        style={{
          backgroundColor: config.color,
          borderColor: config.color,
        }}
      />
      
      <Handle
        type="source"
        position={Position.Bottom}
        className={cn(
          "!w-3 !h-3 !border-2 !opacity-0 hover:!opacity-100 transition-opacity",
          "!-bottom-1.5 !left-1/2 !transform !-translate-x-1/2"
        )}
        style={{
          backgroundColor: config.color,
          borderColor: config.color,
        }}
      />
    </div>
  );
};

export default MindMapNode;
