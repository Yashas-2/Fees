import React, { useState } from 'react';
import { useMindMapStore } from '../stores/mindMapStore';

interface EdgeContextMenuProps {
  edgeId: string;
  position: { x: number; y: number };
  onClose: () => void;
  edgeData: any;
}

const EdgeContextMenu: React.FC<EdgeContextMenuProps> = ({
  edgeId,
  position,
  onClose,
  edgeData,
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
  const [animationStyle, setAnimationStyle] = useState(edgeData?.animationStyle || 'arrow');
  const [animationEmoji, setAnimationEmoji] = useState(edgeData?.animationEmoji || '🔥');

  // Function to apply changes immediately
  const applyChanges = (updates: any) => {
    updateEdgeData(edgeId, {
      ...updates,
      style: {
        stroke: updates.color || edgeColor,
        strokeWidth: updates.strokeWidth || strokeWidth,
        strokeDasharray: (updates.dashed !== undefined ? updates.dashed : dashed) ? '8,5' : 'none',
      },
    });
  };

  // Calculate position to keep dialog on screen
  const getDialogPosition = () => {
    const dialogWidth = 240;
    const dialogHeight = animated ? 720 : 360; // Increased height for expanded animation controls
    const padding = 20;
    
    let x = position.x;
    let y = position.y;
    
    // Adjust horizontal position
    if (x + dialogWidth + padding > window.innerWidth) {
      x = window.innerWidth - dialogWidth - padding;
    }
    if (x < padding) {
      x = padding;
    }
    
    // Adjust vertical position
    if (y + dialogHeight + padding > window.innerHeight) {
      y = window.innerHeight - dialogHeight - padding;
    }
    if (y < padding) {
      y = padding;
    }
    
    return { x, y };
  };

  const dialogPosition = getDialogPosition();

  // Immediate update handlers
  const handleEdgeTypeChange = (newType: string) => {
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
    // Don't delete edge if label is empty, just update it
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
    onClose();
  };

  return (
    <div
      className="fixed bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 w-60 max-h-96 overflow-hidden"
      style={{
        left: dialogPosition.x,
        top: dialogPosition.y,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
        <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Edge Properties</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-lg leading-none"
        >
          ✕
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="p-3 space-y-3 max-h-80 overflow-y-auto">
        {/* Edge Type */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Type
          </label>
          <select
            value={edgeType}
            onChange={(e) => handleEdgeTypeChange(e.target.value)}
            className="w-full p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="smoothstep">Smooth Step</option>
            <option value="straight">Straight</option>
            <option value="step">Step</option>
            <option value="bezier">Bezier</option>
          </select>
        </div>

        {/* Arrow Direction */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Arrow
          </label>
          <div className="grid grid-cols-2 gap-1">
            {[
              { value: 'none', label: 'None', icon: '━━━' },
              { value: 'end', label: 'End', icon: '━━→' },
              { value: 'start', label: 'Start', icon: '←━━' },
              { value: 'both', label: 'Both', icon: '←→' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => handleArrowTypeChange(option.value)}
                className={`p-1.5 text-xs rounded border transition-all ${
                  arrowType === option.value
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                <div className="font-mono text-xs">{option.icon}</div>
                <div className="text-xs mt-0.5">{option.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Color */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Color
          </label>
          <div className="flex items-center gap-1">
            <input
              type="color"
              value={edgeColor}
              onChange={(e) => handleColorChange(e.target.value)}
              className="w-8 h-6 border border-gray-300 dark:border-gray-600 rounded"
            />
            <input
              type="text"
              value={edgeColor}
              onChange={(e) => handleColorChange(e.target.value)}
              className="flex-1 p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="#6B7280"
            />
          </div>
        </div>

        {/* Thickness */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Thickness: {strokeWidth}px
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

        {/* Label */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Label
          </label>
          <input
            type="text"
            value={label}
            onChange={(e) => handleLabelChange(e.target.value)}
            placeholder="Edge label..."
            className="w-full p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        {/* Options */}
        <div className="space-y-1">
          <label className="flex items-center text-xs">
            <input
              type="checkbox"
              checked={animated}
              onChange={(e) => handleAnimatedChange(e.target.checked)}
              className="mr-1.5 w-3 h-3"
            />
            <span className="text-gray-700 dark:text-gray-300">Animated</span>
          </label>
          <label className="flex items-center text-xs">
            <input
              type="checkbox"
              checked={dashed}
              onChange={(e) => handleDashedChange(e.target.checked)}
              className="mr-1.5 w-3 h-3"
            />
            <span className="text-gray-700 dark:text-gray-300">Dashed</span>
          </label>
        </div>

        {/* Animation Settings - Only show when animated is enabled */}
        {animated && (
          <div className="space-y-2 border-t border-gray-200 dark:border-gray-600 pt-2">
            <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300">Animation Settings</h5>
            
            {/* Animation Color */}
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Animation Color
              </label>
              <div className="flex items-center gap-1">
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
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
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
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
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
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Direction
              </label>
              <select
                value={animationDirection}
                onChange={(e) => handleAnimationDirectionChange(e.target.value)}
                className="w-full p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="forward">Forward →</option>
                <option value="reverse">Reverse ←</option>
                <option value="alternate">Alternate ↔</option>
              </select>
            </div>

            {/* Animation Style */}
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Animation Style
              </label>
              <select
                value={animationStyle}
                onChange={(e) => handleAnimationStyleChange(e.target.value)}
                className="w-full p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="arrow">Arrow Pointer</option>
                <option value="circle">Circle Dot</option>
                <option value="emoji">Custom Emoji</option>
              </select>
            </div>

            {/* Emoji Picker - Only show when emoji style is selected */}
            {animationStyle === 'emoji' && (
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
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
                  className="w-full p-1.5 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white mt-1"
                  placeholder="Or type your own emoji"
                  maxLength={2}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 p-3 border-t border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
        <button
          onClick={onClose}
          className="flex-1 bg-gray-500 text-white px-3 py-1.5 text-xs rounded hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1.5 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default EdgeContextMenu;
