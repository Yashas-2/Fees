import React, { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps, NodeResizer, useReactFlow } from '@xyflow/react';
import { useMindMapStore } from '../stores/mindMapStore';

interface AdvancedNodeData {
  label: string;
  category: string;
  description?: string;
  icon?: string;
  color?: string;
  rotation?: number;
  shape?: 'rectangle' | 'circle' | 'diamond' | 'hexagon';
  metadata?: Record<string, any>;
  
  // Enhanced node properties
  heading?: string;
  nodeType?: 'default' | 'course' | 'test' | 'user' | 'assignment' | 'lesson' | 'quiz';
  bulletPoints?: string[];
  imageUrl?: string;
  imageCaption?: string;
  attachedUrl?: string;
  urlName?: string;
  tags?: string[];
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  status?: 'draft' | 'in-progress' | 'completed' | 'archived';
  assignedTo?: string[];
  dueDate?: string;
  estimatedTime?: number; // in minutes
  difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

const AdvancedNode: React.FC<NodeProps> = ({
  id,
  data,
  selected,
  dragging,
}) => {
  const nodeData = data as unknown as AdvancedNodeData;
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [label, setLabel] = useState(nodeData?.label || 'New Node');
  const [heading, setHeading] = useState(nodeData?.heading || '');
  const [description, setDescription] = useState(nodeData?.description || '');
  const [bulletPoints, setBulletPoints] = useState(nodeData?.bulletPoints || []);
  const [newBulletPoint, setNewBulletPoint] = useState('');
  const [imageUrl, setImageUrl] = useState(nodeData?.imageUrl || '');
  const [attachedUrl, setAttachedUrl] = useState(nodeData?.attachedUrl || '');
  const [urlName, setUrlName] = useState(nodeData?.urlName || '');
  const [isRotating, setIsRotating] = useState(false);
  const [rotation, setRotation] = useState(nodeData?.rotation || 0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const { getZoom } = useReactFlow();
  
  // Track zoom level for dynamic handle sizing
  useEffect(() => {
    const updateZoom = () => {
      const currentZoom = getZoom();
      setZoomLevel(currentZoom);
    };
    
    // Update zoom initially
    updateZoom();
    
    // Update zoom on interval (React Flow doesn't provide zoom change events)
    const interval = setInterval(updateZoom, 100);
    
    return () => clearInterval(interval);
  }, [getZoom]);
  
  // Calculate handle size based on zoom level
  const getHandleSize = () => {
    // At low zoom levels, make handles larger
    // At high zoom levels, keep them normal size
    const baseSize = 16; // Base size in pixels
    const scaleFactor = Math.max(0.5, Math.min(2, 1 / zoomLevel));
    return Math.round(baseSize * scaleFactor);
  };
  
  const {
    nodeResizable,
    nodeRotatable,
    showNodeHandles,
    proximityConnect,
    showSidebar,
    updateNodeData,
    addNode,
    addConnectedNode,
    addEdge,
    deleteNode,
    colorMode,
  } = useMindMapStore();

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLabel(e.target.value);
  };

  const handleLabelSubmit = () => {
    updateNodeData(id as string, { label });
    setIsEditing(false);
    setEditingField(null);
  };

  const handleFieldSubmit = (field: string, value: any) => {
    updateNodeData(id as string, { [field]: value });
    setEditingField(null);
  };

  const handleBulletPointAdd = () => {
    if (newBulletPoint.trim()) {
      const updatedPoints = [...bulletPoints, newBulletPoint.trim()];
      setBulletPoints(updatedPoints);
      updateNodeData(id as string, { bulletPoints: updatedPoints });
      setNewBulletPoint('');
    }
  };

  const handleBulletPointRemove = (index: number) => {
    const updatedPoints = bulletPoints.filter((_, i) => i !== index);
    setBulletPoints(updatedPoints);
    updateNodeData(id as string, { bulletPoints: updatedPoints });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLabelSubmit();
    } else if (e.key === 'Escape') {
      setLabel(nodeData?.label || 'New Node');
      setIsEditing(false);
    }
  };

  // Rotation handlers
  const handleRotationStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRotating(true);
  };

  const handleRotationEnd = () => {
    setIsRotating(false);
    updateNodeData(id as string, { rotation });
  };

  const handleRotation = (e: React.MouseEvent) => {
    if (!isRotating) return;
    
    e.stopPropagation();
    
    // Get the center of the node
    const nodeElement = e.currentTarget.closest('.react-flow__node');
    if (!nodeElement) return;
    
    const rect = nodeElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate angle from center to mouse
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    
    setRotation(angle);
  };

  // Add event listeners for rotation
  React.useEffect(() => {
    if (isRotating) {
      const handleMouseMove = (e: MouseEvent) => {
        const nodeElement = document.querySelector(`[data-id="${id}"]`);
        if (!nodeElement) return;
        
        const rect = nodeElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        
        setRotation(angle);
      };

      const handleMouseUp = () => {
        handleRotationEnd();
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isRotating, id]);

  // Sync rotation with node data
  React.useEffect(() => {
    setRotation(nodeData?.rotation || 0);
  }, [nodeData?.rotation]);

  const getNodeShape = () => {
    switch (nodeData?.shape) {
      case 'circle':
        return 'rounded-full';
      case 'diamond':
        return 'transform rotate-45';
      case 'hexagon':
        return 'clip-path-hexagon';
      default:
        return 'rounded-lg';
    }
  };

  const getCategoryColor = () => {
    const colors: Record<string, string> = {
      education: '#3B82F6',
      technology: '#10B981',
      ai: '#8B5CF6',
      method: '#F59E0B',
      resource: '#EF4444',
      assessment: '#06B6D4',
      course: '#8B5CF6',
      test: '#EF4444',
      user: '#10B981',
      assignment: '#F59E0B',
      lesson: '#3B82F6',
      quiz: '#EC4899',
    };
    return colors[nodeData?.category || nodeData?.nodeType || 'education'] || '#6B7280';
  };

  const getNodeTypeIcon = () => {
    const icons: Record<string, string> = {
      default: '📄',
      course: '📚',
      test: '📝',
      user: '👤',
      assignment: '📋',
      lesson: '🎓',
      quiz: '❓',
      education: '🎓',
      technology: '💻',
      ai: '🤖',
      method: '⚙️',
      resource: '📚',
      assessment: '📊',
    };
    return icons[nodeData?.nodeType || nodeData?.category] || nodeData?.icon || '📄';
  };

  const getPriorityColor = () => {
    const colors: Record<string, string> = {
      low: '#10B981',
      medium: '#F59E0B',
      high: '#EF4444',
      urgent: '#DC2626',
    };
    return colors[nodeData?.priority || 'medium'];
  };

  return (
    <div
      data-nodeid={id}
      className={`relative group transition-all duration-200 ${
        selected ? 'scale-105 shadow-lg' : ''
      } ${dragging ? 'opacity-75' : ''}`}
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {/* Node Resizer */}
      {nodeResizable && selected && (
        <NodeResizer
          color={getCategoryColor()}
          isVisible={!!selected}
          minWidth={100}
          minHeight={50}
        />
      )}

      {/* Main Node */}
      <div
        className={`
          ${getNodeShape()}
          min-w-[180px] max-w-[400px] min-h-[80px]
          bg-white dark:bg-gray-800
          border-2 border-gray-200 dark:border-gray-600
          shadow-md hover:shadow-lg
          transition-all duration-200
          ${selected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
          overflow-hidden
        `}
        style={{
          borderColor: getCategoryColor(),
          borderLeftWidth: '4px',
        }}
        onDoubleClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Node Header */}
        <div className="p-3 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-750">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg flex-shrink-0">{getNodeTypeIcon()}</span>
            
            {/* Node Type Badge */}
            <span 
              className="px-2 py-1 text-xs font-medium text-white rounded-full"
              style={{ backgroundColor: getCategoryColor() }}
            >
              {nodeData?.nodeType || nodeData?.category || 'default'}
            </span>

            {/* Priority Badge */}
            {nodeData?.priority && (
              <span 
                className="px-2 py-1 text-xs font-medium text-white rounded-full"
                style={{ backgroundColor: getPriorityColor() }}
              >
                {nodeData.priority}
              </span>
            )}

            {/* Status Badge */}
            {nodeData?.status && (
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
                {nodeData.status}
              </span>
            )}

            {/* Expand/Collapse Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              {isExpanded ? '📦' : '📋'}
            </button>
          </div>

          {/* Heading */}
          {editingField === 'heading' ? (
            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              onBlur={() => handleFieldSubmit('heading', heading)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleFieldSubmit('heading', heading);
                if (e.key === 'Escape') setEditingField(null);
              }}
              className="w-full px-2 py-1 text-sm font-bold bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"
              placeholder="Enter heading..."
              autoFocus
            />
          ) : (
            <div
              className="text-sm font-bold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 px-2 py-1 rounded"
              onClick={() => setEditingField('heading')}
            >
              {nodeData?.heading || 'Click to add heading...'}
            </div>
          )}

          {/* Main Label */}
          {editingField === 'label' ? (
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              onBlur={handleLabelSubmit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleLabelSubmit();
                if (e.key === 'Escape') {
                  setLabel(nodeData?.label || 'New Node');
                  setEditingField(null);
                }
              }}
              className="w-full px-2 py-1 text-sm font-medium bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded mt-1"
              autoFocus
            />
          ) : (
            <div
              className="text-sm font-medium text-gray-800 dark:text-gray-200 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 px-2 py-1 rounded mt-1"
              onClick={() => setEditingField('label')}
            >
              {nodeData?.label || 'Click to add label...'}
            </div>
          )}
        </div>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="p-3 space-y-3">
            {/* Category, Priority, and Status */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Category
                </label>
                <select
                  value={nodeData?.category || 'general'}
                  onChange={(e) => updateNodeData(id as string, { category: e.target.value as any })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="general">General</option>
                  <option value="course">📚 Course</option>
                  <option value="lesson">🎓 Lesson</option>
                  <option value="test">📝 Test</option>
                  <option value="quiz">❓ Quiz</option>
                  <option value="assignment">📋 Assignment</option>
                  <option value="user">👤 User</option>
                  <option value="resource">📚 Resource</option>
                  <option value="assessment">📊 Assessment</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Priority
                </label>
                <select
                  value={nodeData?.priority || 'medium'}
                  onChange={(e) => updateNodeData(id as string, { priority: e.target.value as any })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🟠 High</option>
                  <option value="urgent">🔴 Urgent</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Status
                </label>
                <select
                  value={nodeData?.status || 'draft'}
                  onChange={(e) => updateNodeData(id as string, { status: e.target.value as any })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="draft">📝 Draft</option>
                  <option value="in-progress">⏳ In Progress</option>
                  <option value="review">👀 Review</option>
                  <option value="completed"> Completed</option>
                  <option value="archived">📦 Archived</option>
                </select>
              </div>
            </div>

            {/* Additional Properties Row 1 */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Difficulty
                </label>
                <select
                  value={nodeData?.difficulty || 'beginner'}
                  onChange={(e) => updateNodeData(id as string, { difficulty: e.target.value as any })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="beginner">🟢 Beginner</option>
                  <option value="intermediate">🟡 Intermediate</option>
                  <option value="advanced">🟠 Advanced</option>
                  <option value="expert">🔴 Expert</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Est. Time (min)
                </label>
                <input
                  type="number"
                  value={nodeData?.estimatedTime || ''}
                  onChange={(e) => updateNodeData(id as string, { estimatedTime: parseInt(e.target.value) || 0 })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="30"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={nodeData?.dueDate || ''}
                  onChange={(e) => updateNodeData(id as string, { dueDate: e.target.value })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>

            {/* Tags and Assigned To */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Tags
                </label>
                <input
                  type="text"
                  value={nodeData?.tags?.join(', ') || ''}
                  onChange={(e) => updateNodeData(id as string, { tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="tag1, tag2, tag3"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Assigned To
                </label>
                <input
                  type="text"
                  value={nodeData?.assignedTo?.join(', ') || ''}
                  onChange={(e) => updateNodeData(id as string, { assignedTo: e.target.value.split(',').map(user => user.trim()).filter(user => user) })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="user1, user2"
                />
              </div>
            </div>

            {/* Color and Icon Customization */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Node Color
                </label>
                <div className="flex gap-1">
                  <input
                    type="color"
                    value={nodeData?.color || '#3B82F6'}
                    onChange={(e) => updateNodeData(id as string, { color: e.target.value })}
                    className="w-8 h-6 border border-gray-200 dark:border-gray-600 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={nodeData?.color || '#3B82F6'}
                    onChange={(e) => updateNodeData(id as string, { color: e.target.value })}
                    className="flex-1 text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="#3B82F6"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Icon
                </label>
                <input
                  type="text"
                  value={nodeData?.icon || ''}
                  onChange={(e) => updateNodeData(id as string, { icon: e.target.value })}
                  className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="📚 or any emoji/icon"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Description:</label>
              {editingField === 'description' ? (
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onBlur={() => handleFieldSubmit('description', description)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.ctrlKey) handleFieldSubmit('description', description);
                    if (e.key === 'Escape') setEditingField(null);
                  }}
                  className="w-full px-2 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded resize-none"
                  rows={2}
                  placeholder="Enter description..."
                  autoFocus
                />
              ) : (
                <div
                  className="text-xs text-gray-600 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 px-2 py-1 rounded mt-1 min-h-[20px]"
                  onClick={() => setEditingField('description')}
                >
                  {nodeData?.description || 'Click to add description...'}
                </div>
              )}
            </div>

            {/* Bullet Points */}
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Key Points:</label>
              <div className="mt-1 space-y-1">
                {bulletPoints.map((point, index) => (
                  <div key={index} className="flex items-center gap-2 group">
                    <span className="text-xs">•</span>
                    <span className="text-xs text-gray-700 dark:text-gray-300 flex-1">{point}</span>
                    <button
                      onClick={() => handleBulletPointRemove(index)}
                      className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                
                {/* Add new bullet point */}
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    value={newBulletPoint}
                    onChange={(e) => setNewBulletPoint(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleBulletPointAdd();
                      if (e.key === 'Escape') setNewBulletPoint('');
                    }}
                    className="flex-1 px-2 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"
                    placeholder="Add new point..."
                  />
                  <button
                    onClick={handleBulletPointAdd}
                    className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Image */}
            {(imageUrl || editingField === 'image') && (
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Image:</label>
                {editingField === 'image' ? (
                  <div className="mt-1 space-y-2">
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      onBlur={() => handleFieldSubmit('imageUrl', imageUrl)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleFieldSubmit('imageUrl', imageUrl);
                        if (e.key === 'Escape') setEditingField(null);
                      }}
                      className="w-full px-2 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"
                      placeholder="Enter image URL..."
                      autoFocus
                    />
                  </div>
                ) : (
                  <div className="mt-1">
                    {nodeData?.imageUrl ? (
                      <div className="space-y-1">
                        <img
                          src={nodeData.imageUrl}
                          alt={nodeData.imageCaption || 'Node image'}
                          className="w-full h-20 object-cover rounded cursor-pointer"
                          onClick={() => setEditingField('image')}
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        {nodeData.imageCaption && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                            {nodeData.imageCaption}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        className="w-full h-16 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-gray-400"
                        onClick={() => setEditingField('image')}
                      >
                        <span className="text-xs text-gray-500">📷 Click to add image</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* URL Link */}
            {(attachedUrl || editingField === 'url') && (
              <div>
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Attached Link:</label>
                {editingField === 'url' ? (
                  <div className="mt-1 space-y-2">
                    <input
                      type="text"
                      value={urlName}
                      onChange={(e) => setUrlName(e.target.value)}
                      className="w-full px-2 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"
                      placeholder="Link name..."
                    />
                    <input
                      type="url"
                      value={attachedUrl}
                      onChange={(e) => setAttachedUrl(e.target.value)}
                      onBlur={() => {
                        handleFieldSubmit('attachedUrl', attachedUrl);
                        handleFieldSubmit('urlName', urlName);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleFieldSubmit('attachedUrl', attachedUrl);
                          handleFieldSubmit('urlName', urlName);
                        }
                        if (e.key === 'Escape') setEditingField(null);
                      }}
                      className="w-full px-2 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"
                      placeholder="Enter URL..."
                      autoFocus
                    />
                  </div>
                ) : (
                  <div className="mt-1">
                    {nodeData?.attachedUrl ? (
                      <a
                        href={nodeData.attachedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        🔗 {nodeData.urlName || 'Open Link'}
                      </a>
                    ) : (
                      <div
                        className="text-xs text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                        onClick={() => setEditingField('url')}
                      >
                        🔗 Click to add link...
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Additional Info */}
            {(nodeData?.dueDate || nodeData?.estimatedTime || nodeData?.difficulty) && (
              <div className="pt-2 border-t border-gray-200 dark:border-gray-600">
                <div className="flex flex-wrap gap-2 text-xs">
                  {nodeData.dueDate && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded">
                      📅 Due: {new Date(nodeData.dueDate).toLocaleDateString()}
                    </span>
                  )}
                  {nodeData.estimatedTime && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      ⏱️ {nodeData.estimatedTime}min
                    </span>
                  )}
                  {nodeData.difficulty && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded">
                      📊 {nodeData.difficulty}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Advanced Attributes Section */}
            <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300">📋 Advanced Properties</h4>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {showAdvanced ? '▼ Hide' : '▶ Show'}
                </button>
              </div>
              
              {showAdvanced && (
                <div className="space-y-3">
                  {/* Course/Educational Properties */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Course Code
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.courseCode || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, courseCode: e.target.value }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="CS101"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Credits/Points
                      </label>
                      <input
                        type="number"
                        value={nodeData?.metadata?.credits || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, credits: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="3"
                        min="0"
                      />
                    </div>
                  </div>

                  {/* Prerequisites and Dependencies */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Prerequisites
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.prerequisites?.join(', ') || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { 
                            ...nodeData?.metadata, 
                            prerequisites: e.target.value.split(',').map(p => p.trim()).filter(p => p) 
                          }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Math101, CS100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Learning Objectives
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.learningObjectives?.join(', ') || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { 
                            ...nodeData?.metadata, 
                            learningObjectives: e.target.value.split(',').map(obj => obj.trim()).filter(obj => obj) 
                          }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Understand concepts, Apply skills"
                      />
                    </div>
                  </div>

                  {/* Assessment and Grading */}
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Max Score
                      </label>
                      <input
                        type="number"
                        value={nodeData?.metadata?.maxScore || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, maxScore: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="100"
                        min="0"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Passing Score
                      </label>
                      <input
                        type="number"
                        value={nodeData?.metadata?.passingScore || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, passingScore: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="70"
                        min="0"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Attempts Allowed
                      </label>
                      <input
                        type="number"
                        value={nodeData?.metadata?.attemptsAllowed || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, attemptsAllowed: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="3"
                        min="1"
                      />
                    </div>
                  </div>

                  {/* Publishing and Visibility */}
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Visibility
                      </label>
                      <select
                        value={nodeData?.metadata?.visibility || 'private'}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, visibility: e.target.value as any }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      >
                        <option value="private">🔒 Private</option>
                        <option value="internal">🏢 Internal</option>
                        <option value="public">🌍 Public</option>
                        <option value="restricted">⚠️ Restricted</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Version
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.version || '1.0'}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, version: e.target.value }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="1.0"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Language
                      </label>
                      <select
                        value={nodeData?.metadata?.language || 'en'}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, language: e.target.value }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      >
                        <option value="en">🇺🇸 English</option>
                        <option value="es">🇪🇸 Spanish</option>
                        <option value="fr">🇫🇷 French</option>
                        <option value="de">🇩🇪 German</option>
                        <option value="zh">🇨🇳 Chinese</option>
                        <option value="ja">🇯🇵 Japanese</option>
                        <option value="other">🌍 Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Content and Media Properties */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Content Type
                      </label>
                      <select
                        value={nodeData?.metadata?.contentType || 'text'}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, contentType: e.target.value as any }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      >
                        <option value="text">📝 Text</option>
                        <option value="video">🎥 Video</option>
                        <option value="audio">🎵 Audio</option>
                        <option value="interactive">🖱️ Interactive</option>
                        <option value="document">📄 Document</option>
                        <option value="presentation">📊 Presentation</option>
                        <option value="simulation">🔬 Simulation</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Keywords
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.keywords?.join(', ') || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { 
                            ...nodeData?.metadata, 
                            keywords: e.target.value.split(',').map(kw => kw.trim()).filter(kw => kw) 
                          }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="keyword1, keyword2"
                      />
                    </div>
                  </div>

                  {/* Custom Notes and Metadata */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Internal Notes
                    </label>
                    <textarea
                      value={nodeData?.metadata?.notes || ''}
                      onChange={(e) => updateNodeData(id as string, { 
                        metadata: { ...nodeData?.metadata, notes: e.target.value }
                      })}
                      className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
                      rows={2}
                      placeholder="Internal notes and comments..."
                    />
                  </div>

                  {/* Author and Creation Info */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Author
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.createdBy || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, createdBy: e.target.value }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Author name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Department
                      </label>
                      <input
                        type="text"
                        value={nodeData?.metadata?.department || ''}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, department: e.target.value }
                        })}
                        className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Computer Science"
                      />
                    </div>
                  </div>

                  {/* Node Behavior Settings */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`locked-${id}`}
                        checked={nodeData?.metadata?.locked || false}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, locked: e.target.checked }
                        })}
                        className="text-xs"
                      />
                      <label htmlFor={`locked-${id}`} className="text-xs text-gray-600 dark:text-gray-300">
                        🔒 Lock Position
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`hidden-${id}`}
                        checked={nodeData?.metadata?.hidden || false}
                        onChange={(e) => updateNodeData(id as string, { 
                          metadata: { ...nodeData?.metadata, hidden: e.target.checked }
                        })}
                        className="text-xs"
                      />
                      <label htmlFor={`hidden-${id}`} className="text-xs text-gray-600 dark:text-gray-300">
                        👁️ Hide from View
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex gap-1 pt-2 border-t border-gray-200 dark:border-gray-600">
              {!nodeData?.imageUrl && (
                <button
                  onClick={() => setEditingField('image')}
                  className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded"
                >
                  📷 Image
                </button>
              )}
              {!nodeData?.attachedUrl && (
                <button
                  onClick={() => setEditingField('url')}
                  className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded"
                >
                  🔗 Link
                </button>
              )}
              <button
                onClick={() => setEditingField('description')}
                className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded"
              >
                📝 Edit
              </button>
            </div>
          </div>
        )}

        {/* Compact view when collapsed */}
        {!isExpanded && (
          <div className="px-3 pb-3">
            {nodeData?.description && (
              <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {nodeData.description}
              </div>
            )}
            
            {/* Quick indicators */}
            <div className="flex items-center gap-1 mt-1">
              {nodeData?.bulletPoints && nodeData.bulletPoints.length > 0 && (
                <span className="text-xs bg-blue-100 text-blue-700 px-1 rounded">
                  {nodeData.bulletPoints.length} points
                </span>
              )}
              {nodeData?.imageUrl && (
                <span className="text-xs">📷</span>
              )}
              {nodeData?.attachedUrl && (
                <span className="text-xs">🔗</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Connection Handles - Visible when showNodeHandles is true */}
      {showNodeHandles && (
        <>
          <Handle
            type="target"
            position={Position.Top}
            id="top"
            data-handleid="top"
            className="!bg-blue-500 !border-2 !border-white !rounded-full hover:!bg-blue-600 !transition-all !duration-200 hover:!scale-150 !shadow-lg !cursor-crosshair"
            style={{ 
              top: -Math.floor(getHandleSize() / 2),
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: 1,
              zIndex: 1000,
              width: `${getHandleSize()}px`,
              height: `${getHandleSize()}px`,
              minWidth: `${getHandleSize()}px`,
              minHeight: `${getHandleSize()}px`,
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)',
              pointerEvents: 'all',
            }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="bottom"
            data-handleid="bottom"
            className="!bg-blue-500 !border-2 !border-white !rounded-full hover:!bg-blue-600 !transition-all !duration-200 hover:!scale-150 !shadow-lg !cursor-crosshair"
            style={{ 
              bottom: -Math.floor(getHandleSize() / 2),
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: 1,
              zIndex: 1000,
              width: `${getHandleSize()}px`,
              height: `${getHandleSize()}px`,
              minWidth: `${getHandleSize()}px`,
              minHeight: `${getHandleSize()}px`,
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)',
              pointerEvents: 'all',
            }}
          />
          <Handle
            type="target"
            position={Position.Left}
            id="left"
            data-handleid="left"
            className="!bg-blue-500 !border-2 !border-white !rounded-full hover:!bg-blue-600 !transition-all !duration-200 hover:!scale-150 !shadow-lg !cursor-crosshair"
            style={{ 
              left: -Math.floor(getHandleSize() / 2),
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: 1,
              zIndex: 1000,
              width: `${getHandleSize()}px`,
              height: `${getHandleSize()}px`,
              minWidth: `${getHandleSize()}px`,
              minHeight: `${getHandleSize()}px`,
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)',
              pointerEvents: 'all',
            }}
          />
          <Handle
            type="source"
            position={Position.Right}
            id="right"
            data-handleid="right"
            className="!bg-blue-500 !border-2 !border-white !rounded-full hover:!bg-blue-600 !transition-all !duration-200 hover:!scale-150 !shadow-lg !cursor-crosshair"
            style={{ 
              right: -Math.floor(getHandleSize() / 2),
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: 1,
              zIndex: 1000,
              width: `${getHandleSize()}px`,
              height: `${getHandleSize()}px`,
              minWidth: `${getHandleSize()}px`,
              minHeight: `${getHandleSize()}px`,
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)',
              pointerEvents: 'all',
            }}
          />
        </>
      )}

      {/* Quick Add Buttons - only show when selected */}
      {selected && (
        <>
          {/* Top + Button */}
          <button
            className="absolute -top-7 left-1/2 transform -translate-x-1/2 w-7 h-7 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg z-50 border-2 border-white"
            onClick={(e) => {
              e.stopPropagation();
              addConnectedNode(id, 'top');
            }}
            title="Add node above"
            style={{ pointerEvents: 'all' }}
          >
            +
          </button>

          {/* Right + Button */}
          <button
            className="absolute top-1/2 -right-7 transform -translate-y-1/2 w-7 h-7 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg z-50 border-2 border-white"
            onClick={(e) => {
              e.stopPropagation();
              addConnectedNode(id, 'right');
            }}
            title="Add node to the right"
            style={{ pointerEvents: 'all' }}
          >
            +
          </button>

          {/* Bottom + Button */}
          <button
            className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 w-7 h-7 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg z-50 border-2 border-white"
            onClick={(e) => {
              e.stopPropagation();
              addConnectedNode(id, 'bottom');
            }}
            title="Add node below"
            style={{ pointerEvents: 'all' }}
          >
            +
          </button>

          {/* Left + Button */}
          <button
            className="absolute top-1/2 -left-7 transform -translate-y-1/2 w-7 h-7 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg z-50 border-2 border-white"
            onClick={(e) => {
              e.stopPropagation();
              addConnectedNode(id, 'left');
            }}
            title="Add node to the left"
            style={{ pointerEvents: 'all' }}
          >
            +
          </button>
        </>
      )}

      {/* Rotation Handle */}
      {nodeRotatable && selected && (
        <div
          className={`absolute -top-8 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-500 rounded-full cursor-grab active:cursor-grabbing flex items-center justify-center text-white text-xs transition-all duration-200 ${
            isRotating ? 'scale-110 bg-purple-600' : 'hover:bg-purple-600'
          }`}
          title={`Rotate Node (${Math.round(rotation)}°)`}
          onMouseDown={handleRotationStart}
          style={{
            transform: `translateX(-50%) rotate(${-rotation}deg)`, // Counter-rotate the handle so it stays upright
          }}
        >
          🔄
        </div>
      )}
    </div>
  );
};

export default memo(AdvancedNode);
