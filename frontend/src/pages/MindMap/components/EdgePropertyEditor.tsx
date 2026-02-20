import React, { useState, useEffect } from 'react';
import { useMindMapStore } from '../stores/mindMapStore';

interface EdgePropertyEditorProps {
  edgeId: string;
  edgeData: any;
  isPanel?: boolean;
}

const EdgePropertyEditor: React.FC<EdgePropertyEditorProps> = ({
  edgeId,
  edgeData,
  isPanel = false,
}) => {
  const { updateEdgeData, deleteEdge } = useMindMapStore();
  
  const [edgeType, setEdgeType] = useState(edgeData?.type || edgeData?.edgeType || 'smoothstep');
  const [edgeColor, setEdgeColor] = useState(edgeData?.color || edgeData?.style?.stroke || '#6B7280');
  const [arrowType, setArrowType] = useState(edgeData?.arrowType || 'end');
  const [strokeWidth, setStrokeWidth] = useState(edgeData?.strokeWidth || edgeData?.style?.strokeWidth || 2);
  const [animated, setAnimated] = useState(edgeData?.animated || false);
  const [dashed, setDashed] = useState(edgeData?.dashed || (edgeData?.style?.strokeDasharray && edgeData?.style?.strokeDasharray !== 'none') || false);
  const [label, setLabel] = useState(edgeData?.label || '');
  
  // Animation settings
  const [animationColor, setAnimationColor] = useState(edgeData?.animationColor || edgeColor);
  const [animationSpeed, setAnimationSpeed] = useState(edgeData?.animationSpeed || 2);
  const [animationSize, setAnimationSize] = useState(edgeData?.animationSize || 4);
  const [animationDirection, setAnimationDirection] = useState(edgeData?.animationDirection || 'forward');
  const [animationStyle, setAnimationStyle] = useState(edgeData?.animationStyle || 'circle');
  const [animationEmoji, setAnimationEmoji] = useState(edgeData?.animationEmoji || '🔥');

  // Sync state with edgeData when it changes
  useEffect(() => {
    setEdgeType(edgeData?.type || edgeData?.edgeType || 'smoothstep');
    setEdgeColor(edgeData?.color || edgeData?.style?.stroke || '#6B7280');
    setArrowType(edgeData?.arrowType || 'end');
    setStrokeWidth(edgeData?.strokeWidth || edgeData?.style?.strokeWidth || 2);
    setAnimated(edgeData?.animated || false);
    setDashed(edgeData?.dashed || (edgeData?.style?.strokeDasharray && edgeData?.style?.strokeDasharray !== 'none') || false);
    setLabel(edgeData?.label || '');
    setAnimationColor(edgeData?.animationColor || edgeData?.color || edgeData?.style?.stroke || '#6B7280');
    setAnimationSpeed(edgeData?.animationSpeed || 2);
    setAnimationSize(edgeData?.animationSize || 4);
    setAnimationDirection(edgeData?.animationDirection || 'forward');
    setAnimationStyle(edgeData?.animationStyle || 'circle');
    setAnimationEmoji(edgeData?.animationEmoji || '🔥');
  }, [edgeData]);

  // Function to apply changes immediately
  const applyChanges = (updates: any) => {
    console.log('🔄 EdgePropertyEditor applying changes:', { edgeId, updates });
    updateEdgeData(edgeId, {
      ...updates,
      style: {
        stroke: updates.color || edgeColor,
        strokeWidth: updates.strokeWidth || strokeWidth,
        strokeDasharray: (updates.dashed !== undefined ? updates.dashed : dashed) ? '8,5' : 'none',
      },
    });
  };

  // Event handlers
  const handleTypeChange = (newType: string) => {
    setEdgeType(newType);
    applyChanges({ type: newType, edgeType: newType });
  };

  const handleColorChange = (newColor: string) => {
    setEdgeColor(newColor);
    applyChanges({ color: newColor });
  };

  const handleArrowTypeChange = (newArrowType: string) => {
    setArrowType(newArrowType);
    applyChanges({ arrowType: newArrowType });
  };

  const handleStrokeWidthChange = (newWidth: number) => {
    setStrokeWidth(newWidth);
    applyChanges({ strokeWidth: newWidth });
  };

  const handleAnimatedChange = (newAnimated: boolean) => {
    setAnimated(newAnimated);
    applyChanges({ animated: newAnimated });
  };

  const handleDashedChange = (newDashed: boolean) => {
    setDashed(newDashed);
    applyChanges({ dashed: newDashed });
  };

  const handleLabelChange = (newLabel: string) => {
    setLabel(newLabel);
    applyChanges({ label: newLabel });
  };

  const handleAnimationColorChange = (newColor: string) => {
    setAnimationColor(newColor);
    applyChanges({ animationColor: newColor });
  };

  const handleAnimationSpeedChange = (newSpeed: number) => {
    setAnimationSpeed(newSpeed);
    applyChanges({ animationSpeed: newSpeed });
  };

  const handleAnimationSizeChange = (newSize: number) => {
    setAnimationSize(newSize);
    applyChanges({ animationSize: newSize });
  };

  const handleAnimationDirectionChange = (newDirection: string) => {
    setAnimationDirection(newDirection);
    applyChanges({ animationDirection: newDirection });
  };

  const handleAnimationStyleChange = (newStyle: string) => {
    setAnimationStyle(newStyle);
    applyChanges({ animationStyle: newStyle });
  };

  const handleAnimationEmojiChange = (newEmoji: string) => {
    setAnimationEmoji(newEmoji);
    applyChanges({ animationEmoji: newEmoji });
  };

  const handleDelete = () => {
    deleteEdge(edgeId);
  };

  return (
    <div className="p-4 space-y-4">
      {/* Edge ID Info */}
      <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-2 rounded">
        <strong>Edge ID:</strong> {edgeId}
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
          placeholder="Edge label..."
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      {/* Edge Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Edge Type
        </label>
        <select
          value={edgeType}
          onChange={(e) => handleTypeChange(e.target.value)}
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="smoothstep">Smooth Step</option>
          <option value="step">Step</option>
          <option value="straight">Straight</option>
          <option value="bezier">Bezier</option>
        </select>
      </div>

      {/* Color */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Color
        </label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={edgeColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="w-12 h-8 border border-gray-300 dark:border-gray-600 rounded"
          />
          <input
            type="text"
            value={edgeColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="flex-1 p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="#6B7280"
          />
        </div>
      </div>

      {/* Arrow Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Arrow Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'none', label: 'None', icon: '━━━' },
            { value: 'end', label: 'End', icon: '━━→' },
            { value: 'start', label: 'Start', icon: '←━━' },
            { value: 'both', label: 'Both', icon: '←→' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleArrowTypeChange(option.value)}
              className={`p-2 text-sm rounded border transition-colors ${
                arrowType === option.value
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <div className="font-mono text-lg">{option.icon}</div>
              <div className="text-xs mt-1">{option.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Stroke Width */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Stroke Width: {strokeWidth}px
        </label>
        <input
          type="range"
          min="1"
          max="8"
          value={strokeWidth}
          onChange={(e) => handleStrokeWidthChange(Number(e.target.value))}
          className="w-full h-2"
        />
      </div>

      {/* Options */}
      <div className="space-y-3">
        <label className="flex items-center text-sm">
          <input
            type="checkbox"
            checked={animated}
            onChange={(e) => handleAnimatedChange(e.target.checked)}
            className="mr-2"
          />
          <span className="text-gray-700 dark:text-gray-300">Animated</span>
        </label>
        <label className="flex items-center text-sm">
          <input
            type="checkbox"
            checked={dashed}
            onChange={(e) => handleDashedChange(e.target.checked)}
            className="mr-2"
          />
          <span className="text-gray-700 dark:text-gray-300">Dashed</span>
        </label>
      </div>

      {/* Animation Settings */}
      {animated && (
        <div className="space-y-4 border-t border-gray-200 dark:border-gray-600 pt-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Animation Settings</h4>
          
          {/* Animation Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Animation Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={animationColor}
                onChange={(e) => handleAnimationColorChange(e.target.value)}
                className="w-8 h-6 border border-gray-300 dark:border-gray-600 rounded"
              />
              <input
                type="text"
                value={animationColor}
                onChange={(e) => handleAnimationColorChange(e.target.value)}
                className="flex-1 p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="#6B7280"
              />
            </div>
          </div>

          {/* Animation Speed */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Speed: {animationSpeed}s
            </label>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={animationSpeed}
              onChange={(e) => handleAnimationSpeedChange(Number(e.target.value))}
              className="w-full h-2"
            />
          </div>

          {/* Animation Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Size: {animationSize}px
            </label>
            <input
              type="range"
              min="2"
              max="8"
              value={animationSize}
              onChange={(e) => handleAnimationSizeChange(Number(e.target.value))}
              className="w-full h-2"
            />
          </div>

          {/* Animation Direction */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Direction
            </label>
            <select
              value={animationDirection}
              onChange={(e) => handleAnimationDirectionChange(e.target.value)}
              className="w-full p-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="forward">Forward →</option>
              <option value="reverse">Reverse ←</option>
              <option value="alternate">Alternate ↔</option>
            </select>
          </div>

          {/* Animation Style */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Animation Style
            </label>
            <select
              value={animationStyle}
              onChange={(e) => handleAnimationStyleChange(e.target.value)}
              className="w-full p-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="arrow">Arrow Pointer</option>
              <option value="circle">Circle Dot</option>
              <option value="emoji">Custom Emoji</option>
            </select>
          </div>

          {/* Emoji Picker */}
          {animationStyle === 'emoji' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Choose Emoji
              </label>
              <div className="grid grid-cols-4 gap-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-800">
                {['🔥', '⚡', '🚀', '💎', '🌟', '💫', '⭐', '✨', '🎯', '🔴', '🟢', '🔵'].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleAnimationEmojiChange(emoji)}
                    className={`p-1 text-lg rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                      animationEmoji === emoji ? 'bg-blue-200 dark:bg-blue-800' : ''
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={animationEmoji}
                onChange={(e) => handleAnimationEmojiChange(e.target.value)}
                className="w-full p-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white mt-2"
                placeholder="Or type your own emoji"
                maxLength={2}
              />
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
        <button
          onClick={handleDelete}
          className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
        >
          Delete Edge
        </button>
      </div>
    </div>
  );
};

export default EdgePropertyEditor;
