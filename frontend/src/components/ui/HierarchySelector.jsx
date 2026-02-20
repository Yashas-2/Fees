import React, { useState } from 'react';
import './HierarchySelector.css';

const HierarchySelector = ({
  hierarchyData,
  selectedPath,
  onSelectionChange,
  placeholder = 'Select hierarchy path...',
  allowMultiple = false,
  maxLevel = 4,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const getTypeIcon = (type) => {
    switch (type) {
      case 'category':
        return '🏷️';
      case 'branch':
        return '🌿';
      case 'subject':
        return '📚';
      case 'course':
        return '🎓';
      default:
        return '📁';
    }
  };

  const buildHierarchyTree = (nodes, parentId) => {
    return nodes
      .filter((node) => node.parentId === parentId)
      .map((node) => ({
        ...node,
        children: buildHierarchyTree(nodes, node.id),
      }));
  };

  const getSelectedNodeName = () => {
    if (selectedPath.length === 0) return placeholder;

    const findNodeByPath = (nodes, path) => {
      if (path.length === 0) return null;

      for (const node of nodes) {
        if (node.id === path[0]) {
          if (path.length === 1) return node;
          if (node.children) {
            return findNodeByPath(node.children, path.slice(1));
          }
        }
      }
      return null;
    };

    const selectedNode = findNodeByPath(buildHierarchyTree(hierarchyData), selectedPath);
    return selectedNode ? getFullPathName(selectedNode, selectedPath) : placeholder;
  };

  const getFullPathName = (node, path) => {
    const pathNames = [];
    let currentNodes = buildHierarchyTree(hierarchyData);

    for (const nodeId of path) {
      const foundNode = currentNodes.find((n) => n.id === nodeId);
      if (foundNode) {
        pathNames.push(foundNode.name);
        currentNodes = foundNode.children || [];
      }
    }

    return pathNames.join(' > ');
  };

  const handleNodeSelect = (node, path) => {
    const newPath = [...path, node.id];
    onSelectionChange(newPath, node);

    if (node.children && node.children.length > 0 && newPath.length < maxLevel) {
      // Keep dropdown open for further selection
      setExpandedNodes((prev) => new Set([...prev, node.id]));
    } else {
      // Close dropdown for leaf nodes or max level reached
      setIsOpen(false);
    }
  };

  const toggleNodeExpansion = (nodeId) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const renderNode = (node, path = [], depth = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.id);
    const isSelected = selectedPath.includes(node.id);

    const matchesSearch =
      searchTerm === '' || node.name.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch && !hasChildren) return null;

    return (
      <div key={node.id} className="hierarchy-node">
        <div
          className={`node-item ${isSelected ? 'selected' : ''}`}
          style={{ paddingLeft: `${depth * 20 + 12}px` }}
          onClick={() => handleNodeSelect(node, path)}
        >
          <div className="node-content">
            {hasChildren && (
              <button
                className={`expand-btn ${isExpanded ? 'expanded' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleNodeExpansion(node.id);
                }}
              >
                ▶
              </button>
            )}
            <span className="node-icon">{getTypeIcon(node.type)}</span>
            <span className="node-name">{node.name}</span>
            <span className="node-type">{node.type}</span>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="node-children">
            {node.children.map((child) => renderNode(child, [...path, node.id], depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const hierarchyTree = buildHierarchyTree(hierarchyData);

  return (
    <div className={`hierarchy-selector ${className}`}>
      <div
        className={`selector-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="selected-text">{getSelectedNodeName()}</span>
        <span className={`arrow ${isOpen ? 'up' : 'down'}`}>▼</span>
      </div>

      {isOpen && (
        <div className="selector-dropdown">
          <div className="dropdown-header">
            <input
              type="text"
              placeholder="Search hierarchy..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className="dropdown-content">
            {selectedPath.length > 0 && (
              <div className="current-selection">
                <span className="selection-label">Selected:</span>
                <span className="selection-path">{getSelectedNodeName()}</span>
                <button
                  className="clear-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectionChange([], null);
                  }}
                >
                  Clear
                </button>
              </div>
            )}

            <div className="nodes-container">
              {hierarchyTree.length === 0 ? (
                <div className="no-data">No hierarchy data available</div>
              ) : (
                hierarchyTree.map((node) => renderNode(node))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HierarchySelector;
