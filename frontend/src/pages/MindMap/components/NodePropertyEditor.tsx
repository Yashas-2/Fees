import React, { useState, useEffect } from 'react';
import { useMindMapStore } from '../stores/mindMapStore';

interface NodePropertyEditorProps {
  nodeId: string;
  nodeData: any;
  isPanel?: boolean;
}

const NodePropertyEditor: React.FC<NodePropertyEditorProps> = ({
  nodeId,
  nodeData,
  isPanel = false,
}) => {
  const { updateNodeData, deleteNode } = useMindMapStore();
  
  const [label, setLabel] = useState(nodeData?.label || '');
  const [description, setDescription] = useState(nodeData?.description || '');
  const [category, setCategory] = useState(nodeData?.category || 'education');
  const [color, setColor] = useState(nodeData?.color || '#3B82F6');
  const [icon, setIcon] = useState(nodeData?.icon || '💡');
  const [width, setWidth] = useState(nodeData?.width || 200);
  const [height, setHeight] = useState(nodeData?.height || 100);

  // Sync state with nodeData when it changes
  useEffect(() => {
    setLabel(nodeData?.label || '');
    setDescription(nodeData?.description || '');
    setCategory(nodeData?.category || 'education');
    setColor(nodeData?.color || '#3B82F6');
    setIcon(nodeData?.icon || '💡');
    setWidth(nodeData?.width || 200);
    setHeight(nodeData?.height || 100);
  }, [nodeData]);

  // Function to apply changes immediately
  const applyChanges = (updates: any) => {
    updateNodeData(nodeId, updates);
  };

  // Event handlers
  const handleLabelChange = (newLabel: string) => {
    setLabel(newLabel);
    applyChanges({ label: newLabel });
  };

  const handleDescriptionChange = (newDescription: string) => {
    setDescription(newDescription);
    applyChanges({ description: newDescription });
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    applyChanges({ category: newCategory });
  };

  const handleColorChange = (newColor: string) => {
    setColor(newColor);
    applyChanges({ color: newColor });
  };

  const handleIconChange = (newIcon: string) => {
    setIcon(newIcon);
    applyChanges({ icon: newIcon });
  };

  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    applyChanges({ width: newWidth });
  };

  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    applyChanges({ height: newHeight });
  };

  const handleDelete = () => {
    deleteNode(nodeId);
  };

  const categoryOptions = [
    { value: 'education', label: 'Education', icon: '🎓', color: '#3B82F6' },
    { value: 'technology', label: 'Technology', icon: '💻', color: '#10B981' },
    { value: 'ai', label: 'AI/ML', icon: '🤖', color: '#8B5CF6' },
    { value: 'method', label: 'Method', icon: '⚙️', color: '#F59E0B' },
    { value: 'resource', label: 'Resource', icon: '📚', color: '#EF4444' },
    { value: 'assessment', label: 'Assessment', icon: '📊', color: '#06B6D4' },
  ];

  const commonIcons = ['💡', '🎯', '🚀', '⭐', '🔥', '💎', '🌟', '✨', '🎨', '📝', '🔍', '⚡', '🌱', '🎪', '🎭', '�'];

  return (
    <div className="p-4 space-y-4">
      {/* Node ID Info */}
      <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-2 rounded">
        <strong>Node ID:</strong> {nodeId}
      </div>

      {/* Label */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Label
        </label>
        <input
          type="text"
          value={label}
          onChange={(e) => handleLabelChange(e.target.value)}
          placeholder="Node label..."
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          placeholder="Node description..."
          rows={3}
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Category
        </label>
        <div className="grid grid-cols-2 gap-2">
          {categoryOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                handleCategoryChange(option.value);
                handleColorChange(option.color);
                handleIconChange(option.icon);
              }}
              className={`p-2 text-sm rounded border transition-colors ${
                category === option.value
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <div className="text-lg">{option.icon}</div>
              <div className="text-xs mt-1">{option.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Color
        </label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={color}
            onChange={(e) => handleColorChange(e.target.value)}
            className="w-12 h-8 border border-gray-300 dark:border-gray-600 rounded"
          />
          <input
            type="text"
            value={color}
            onChange={(e) => handleColorChange(e.target.value)}
            className="flex-1 p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="#3B82F6"
          />
        </div>
      </div>

      {/* Icon */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Icon
        </label>
        <div className="grid grid-cols-4 gap-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-800 mb-2">
          {commonIcons.map((emoji) => (
            <button
              key={emoji}
              onClick={() => handleIconChange(emoji)}
              className={`p-1 text-lg rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                icon === emoji ? 'bg-blue-200 dark:bg-blue-800' : ''
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={icon}
          onChange={(e) => handleIconChange(e.target.value)}
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="Or type your own icon/emoji"
          maxLength={2}
        />
      </div>

      {/* Dimensions */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Width: {width}px
          </label>
          <input
            type="range"
            min="150"
            max="400"
            step="10"
            value={width}
            onChange={(e) => handleWidthChange(Number(e.target.value))}
            className="w-full h-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Height: {height}px
          </label>
          <input
            type="range"
            min="80"
            max="200"
            step="10"
            value={height}
            onChange={(e) => handleHeightChange(Number(e.target.value))}
            className="w-full h-2"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
        <button
          onClick={handleDelete}
          className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
        >
          Delete Node
        </button>
      </div>
    </div>
  );
};

export default NodePropertyEditor;
