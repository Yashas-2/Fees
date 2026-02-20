# Node Interaction & Readability Specifications

## 🎯 Text Readability Requirements

### Color Contrast Standards
```css
Text Color Standards (WCAG AAA Compliant):
- Primary Text: #111827 (Contrast ratio: 7:1 with white)
- Secondary Text: #4B5563 (Contrast ratio: 4.5:1 with white)
- Light Backgrounds: Always use dark text
- Colored Backgrounds: Calculate contrast for each theme

Node Background → Text Color Mapping:
- White (#FFFFFF) → Very Dark Gray (#111827)
- Light Blue (#DBEAFE) → Dark Blue (#1E3A8A)
- Light Green (#D1FAE5) → Dark Green (#065F46)
- Light Purple (#F3E8FF) → Dark Purple (#581C87)
- Light Orange (#FED7AA) → Dark Orange (#9A3412)
```

### Font & Typography
```css
Readable Typography:
- Font Family: 'Roboto', 'Inter', sans-serif
- Base Font Size: 16px (never below 14px)
- Line Height: 1.5 (optimal for readability)
- Font Weight: 500 (medium weight for clarity)
- Letter Spacing: 0.025em (slight spacing for clarity)
- Text Rendering: optimizeLegibility
- Font Smoothing: antialiased

Size Hierarchy:
- Node Title: 16px (font-medium)
- Node Description: 14px (font-normal)
- Tooltip Content: 14px (font-normal)
- Small Labels: 12px (font-medium, minimum size)
```

## 🖱️ Hover Information System

### Tooltip Component Structure
```typescript
interface NodeTooltip {
  // Content Structure
  title: string;                    // Node title (bold, 18px)
  description?: string;             // Full description if truncated
  content?: string;                 // Rich content preview
  tags: string[];                   // Colored tag badges
  attachments: AttachmentInfo[];    // File icons + names
  progress?: ProgressInfo;          // Progress bar + percentage
  metadata: {
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    wordCount: number;
  };
  
  // Quick Actions
  actions: {
    edit: () => void;              // Edit node content
    focus: () => void;             // Center node in view
    navigate: () => void;          // Navigate to node details
    expand: () => void;            // Expand/collapse children
  };
  
  // Navigation Info
  navigation: {
    parent?: NodeInfo;             // Parent node info
    children: NodeInfo[];          // Child nodes list
    siblings: NodeInfo[];          // Sibling nodes
    level: number;                 // Hierarchy level
    path: string[];                // Breadcrumb path
  };
}

interface TooltipPosition {
  x: number;
  y: number;
  placement: 'top' | 'bottom' | 'left' | 'right';
  offset: number;                  // Distance from node
}
```

### Hover Behavior Specification
```typescript
Hover Timeline:
1. Mouse Enter (0ms):
   - Add hover class to node
   - Start hover timer

2. Hover Delay (500ms):
   - Calculate tooltip position
   - Fetch additional content if needed
   - Show tooltip with fade-in animation

3. Mouse Move (during hover):
   - Update tooltip position if needed
   - Keep tooltip visible

4. Mouse Leave:
   - Hide tooltip with fade-out
   - Remove hover class
   - Clear hover timer

Smart Positioning:
- Default: Show above node
- Near top edge: Show below node
- Near right edge: Show to left
- Near left edge: Show to right
- Always keep tooltip in viewport
```

### Tooltip Visual Design
```css
.node-tooltip {
  /* Container */
  position: absolute;
  z-index: 9999;
  max-width: 320px;
  min-width: 200px;
  
  /* Styling */
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
              0 4px 6px -2px rgba(0, 0, 0, 0.05);
  
  /* Typography */
  font-family: 'Roboto', sans-serif;
  color: #111827;
  font-size: 14px;
  line-height: 1.5;
  
  /* Animation */
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 200ms ease, transform 200ms ease;
}

.node-tooltip.visible {
  opacity: 1;
  transform: translateY(0);
}

.tooltip-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
}

.tooltip-content {
  color: #4B5563;
  margin-bottom: 12px;
  max-height: 100px;
  overflow-y: auto;
}

.tooltip-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #F3F4F6;
}
```

## 🧭 Navigation System

### Node Navigation Controls
```typescript
interface NavigationControls {
  // Directional Navigation
  moveUp(): void;                  // Navigate to parent node
  moveDown(): void;                // Navigate to first child
  moveLeft(): void;                // Navigate to previous sibling
  moveRight(): void;               // Navigate to next sibling
  
  // History Navigation
  goBack(): void;                  // Previous in visit history
  goForward(): void;               // Next in visit history
  goToRoot(): void;                // Navigate to root node
  
  // Search Navigation
  findNode(query: string): Node[]; // Search and highlight
  jumpToNode(nodeId: string): void; // Jump to specific node
  
  // Focus Management
  focusNode(nodeId: string): void; // Center node in viewport
  highlightPath(nodeId: string): void; // Highlight path to node
}

// Keyboard Shortcuts
const navigationShortcuts = {
  'ArrowUp': 'Navigate to parent',
  'ArrowDown': 'Navigate to first child',
  'ArrowLeft': 'Previous sibling',
  'ArrowRight': 'Next sibling',
  'Home': 'Go to root node',
  'End': 'Go to last visited',
  'Enter': 'Edit selected node',
  'Space': 'Toggle node expansion',
  'Escape': 'Clear selection',
  'Tab': 'Next node in tab order',
  'Shift+Tab': 'Previous node in tab order'
};
```

### Navigation UI Components
```typescript
// Navigation Breadcrumb
interface BreadcrumbComponent {
  path: NodeInfo[];                // Full path from root
  maxVisible: number;              // Max breadcrumbs to show
  onNodeClick: (nodeId: string) => void;
}

// Quick Navigation Panel
interface QuickNavPanel {
  currentNode: Node;
  parent?: Node;
  children: Node[];
  siblings: Node[];
  recentNodes: Node[];             // Recently visited
  bookmarkedNodes: Node[];         // User bookmarks
}

// Node Navigator (Floating Widget)
interface NodeNavigator {
  position: 'top-right' | 'bottom-right';
  visible: boolean;
  controls: {
    previousNode: () => void;
    nextNode: () => void;
    parentNode: () => void;
    childNodes: () => void;
    searchNodes: (query: string) => void;
  };
}
```

## 🎨 Visual Feedback System

### Node States & Visual Cues
```css
Node State Indicators:
.node {
  /* Base state - High readability */
  color: #111827;
  background: #FFFFFF;
  border: 2px solid #E5E7EB;
  transition: all 200ms ease;
}

.node:hover {
  /* Hover state - Enhanced visibility */
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  border-color: #3B82F6;
  background: #F8FAFC;
}

.node.selected {
  /* Selected state - Clear indication */
  border-color: #3B82F6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  background: #EFF6FF;
}

.node.current {
  /* Current/active node - Strong emphasis */
  border-color: #1D4ED8;
  border-width: 3px;
  box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.1);
  background: #DBEAFE;
}

.node.editing {
  /* Editing state - Focus indication */
  border-color: #10B981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
  background: #FFFFFF;
}
```

### Path Highlighting
```css
.connection-line {
  stroke: #D1D5DB;
  stroke-width: 2px;
  transition: all 200ms ease;
}

.connection-line.highlighted {
  stroke: #3B82F6;
  stroke-width: 3px;
  stroke-dasharray: 5,5;
  animation: dash 1s linear infinite;
}

@keyframes dash {
  to {
    stroke-dashoffset: -10;
  }
}

.node.in-path {
  border-color: #F59E0B;
  background: #FFFBEB;
}
```

## 🔧 Implementation Components

### Key Components to Build
```typescript
1. NodeTooltip Component
   - Smart positioning
   - Rich content display
   - Quick actions
   - Navigation info

2. NavigationControls Component
   - Directional navigation
   - History management
   - Search functionality

3. BreadcrumbNavigation Component
   - Path visualization
   - Clickable navigation
   - Responsive truncation

4. NodeNavigator Component
   - Floating navigation widget
   - Quick access controls
   - Search interface

5. KeyboardNavigationHandler
   - Keyboard event handling
   - Focus management
   - Shortcut system

6. PathHighlighter Component
   - Visual path indication
   - Connection highlighting
   - Node state management
```

---

## 🎯 Success Criteria

### Readability Metrics
-  All text passes WCAG AAA contrast standards (7:1 ratio)
-  Minimum font size of 14px maintained
-  Optimal line height (1.5) for all text
-  Clear visual hierarchy with font weights

### Navigation Efficiency
-  Hover information appears within 500ms
-  Navigation between nodes < 100ms response time
-  All navigation functions accessible via keyboard
-  Clear visual feedback for all interactions

### User Experience
-  Complete node information available on hover
-  Intuitive navigation between connected nodes
-  Visual breadcrumb showing current location
-  Smooth animations and transitions (60 FPS)

---

*Node Interaction Specification v1.0*
*Focus: Readability, Navigation, User Experience*
