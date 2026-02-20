# MindMap Layout Plan - UI/UX Specifications

## 🎨 Overall Design Philosophy

### Visual Principles
- **Light & Clean**: Minimalist design with plenty of whitespace
- **High Contrast**: Ensure WCAG AA compliance (4.5:1 text contrast)
- **Crystal Clear Nodes**: Rounded corners, subtle shadows, clear borders
- **Responsive First**: Mobile-first approach with progressive enhancement
- **Component Modularity**: Each section as independent, reusable component

### Color Palette (Based on Your Images)
```css
Primary Colors:
- Background: #FFFFFF (Pure White - like React Flow)
- Canvas: #FAFAFA (Light Gray)
- Node Default: #FFFFFF (White with borders)

Node Theme Colors (From Your Mind Map Image):
- Education: #DBEAFE (Light Blue) → Text: #1E3A8A (Dark Blue)
- Methods: #D1FAE5 (Light Green) → Text: #065F46 (Dark Green)  
- Technology: #E0E7FF (Light Purple) → Text: #3730A3 (Dark Indigo)
- AI: #F3E8FF (Light Purple, Dashed Border) → Text: #581C87 (Dark Purple)

Connection Colors:
- Primary Connections: #3B82F6 (Blue)
- Secondary Connections: #6B7280 (Gray)
- AI Connections: #8B5CF6 (Purple, Dashed)
- Active/Selected: #1D4ED8 (Dark Blue)

React Flow Control Colors:
- Control Background: rgba(255, 255, 255, 0.95)
- Control Border: #E5E7EB
- Control Hover: #F3F4F6
- Control Active: #3B82F6
```

## 📐 Layout Structure

### Main Container Layout
```
┌─────────────────────────────────────────────────────────────┐
│ HEADER (h-16): Tools, Save, Export, Share                  │
├─────────────────────────────────────────────────────────────┤
│ │ SIDE    │                                               │
│ │ PANEL   │        MAIN CANVAS AREA                       │
│ │ (w-64)  │        (flex-1)                               │
│ │         │        Mind Map Visualization                 │
│ │ Tools   │                                               │
│ │ Props   │                                               │
│ │         │                                               │
├─────────────────────────────────────────────────────────────┤
│ BOTTOM PANEL (h-48): Properties, Notes, Comments           │
└─────────────────────────────────────────────────────────────┘
```

### Responsive Breakpoints
- **Mobile**: < 768px - Single column, collapsible panels
- **Tablet**: 768px - 1024px - Reduced sidebar, floating panels
- **Desktop**: > 1024px - Full layout with all panels

## 🏗️ Component Layout Specifications

### 1. Header Component (MindMapHeader)
```typescript
Layout: Fixed top, full width, z-index: 1000
Height: 64px (h-16)
Background: White with bottom border
Shadow: Subtle drop shadow

Sections:
├── Left: Logo + Mind Map Title (flex-1)
├── Center: Main Tools (flex-2)
│   ├── Node Tools: Add, Delete, Edit
│   ├── Layout Tools: Auto-arrange, Grid
│   └── View Tools: Zoom, Full-screen
└── Right: Actions (flex-1)
    ├── Save Status Indicator
    ├── Share Button
    ├── Export Dropdown
    └── User Menu
```

### 2. Side Panel Component (MindMapSidePanel)
```typescript
Layout: Fixed left, full height minus header
Width: 256px (w-64) - Collapsible to 64px
Background: Light gray (#F9FAFB)
Border: Right border

Sections:
├── Tools Section (Collapsible)
│   ├── Node Palette
│   ├── Quick Actions
│   └── Templates
├── Properties Section (Collapsible)
│   ├── Selected Node Properties
│   ├── Styling Options
│   └── Content Editor
└── Layers Section (Collapsible)
    ├── Map Overview
    ├── Layer Management
    └── Search/Filter
```

### 3. Main Canvas Area (MindMapCanvas)
```typescript
Layout: Flex-1, full height minus header
Background: Light gray pattern (#FAFAFA)
Position: Relative for absolute positioned nodes

Components:
├── SVG Canvas Layer
│   ├── Grid Background
│   ├── Connection Lines
│   └── Node Components
├── Interaction Layer
│   ├── Selection Overlay
│   ├── Drag Handles
│   └── Context Menus
└── UI Overlays
    ├── Minimap (bottom-right)
    ├── Zoom Controls (bottom-left)
    └── Canvas Info (top-right)
```

### 4. Bottom Panel Component (MindMapBottomPanel)
```typescript
Layout: Fixed bottom, full width
Height: 192px (h-48) - Collapsible to 32px
Background: White with top border
Tabs: Properties, Notes, Comments, History

Content Areas:
├── Properties Tab
│   ├── Node Details Form
│   ├── Styling Controls
│   └── Metadata Editor
├── Notes Tab
│   ├── Rich Text Editor
│   ├── Attachments List
│   └── Tags Manager
├── Comments Tab
│   ├── Discussion Thread
│   ├── Mentions System
│   └── Notification Center
└── History Tab
    ├── Version Timeline
    ├── Change Log
    └── Restore Points
```

## 🎯 Node Design Specifications

### Node Visual Design (Based on Your Images)
```css
Base Node Styling (Like Your Mind Map):
- Background: #FFFFFF (White)
- Border: 2px solid (theme color)
- Border Radius: 16px (rounded-2xl - more rounded like your image)
- Padding: 16px 24px
- Font Family: 'Roboto', sans-serif
- Font Size: 16px (readable base size)
- Font Weight: 500 (medium)
- Line Height: 1.4
- Min Width: 140px
- Max Width: 200px
- Box Shadow: 0 2px 8px rgba(0,0,0,0.08)
- Text Color: Contrasting dark color for each theme

Node Types (From Your Image):
1. Education Node:
   - Background: #DBEAFE (Light Blue)
   - Border: 2px solid #3B82F6
   - Text: #1E3A8A (Dark Blue)

2. Methods Node:
   - Background: #D1FAE5 (Light Green)
   - Border: 2px solid #10B981
   - Text: #065F46 (Dark Green)

3. Technology Node:
   - Background: #E0E7FF (Light Purple)
   - Border: 2px solid #6366F1
   - Text: #3730A3 (Dark Indigo)

4. AI Node (Special - Dashed Border):
   - Background: #F3E8FF (Light Purple)
   - Border: 2px dashed #8B5CF6
   - Text: #581C87 (Dark Purple)

States:
- Default: Clean with subtle shadow
- Hover: Slight scale (1.02x), enhanced shadow
- Selected: Thicker border (3px), blue glow
- Editing: White background, focused border
- AI Generated: Dashed border style
```

### Node Hierarchy Levels
```typescript
Root Node:
- Size: Large (24px font, 24px padding)
- Color: Primary theme color
- Icon: Central icon or emoji
- Border: 3px solid

Level 1 Nodes:
- Size: Medium (18px font, 20px padding)
- Color: Secondary theme colors
- Border: 2px solid

Level 2+ Nodes:
- Size: Small (14px font, 16px padding)
- Color: Muted theme colors
- Border: 1px solid
```

### Connection Line Design (Based on React Flow)
```css
Connection Styling (Floating Edges Style):
- Stroke Width: 2px
- Color: #3B82F6 (Blue - like your image)
- Curve: Smooth bezier curves (floating edge style)
- Animation: Subtle flow animation on active connections
- Selected: Increased width (3px), enhanced color

Connection Types (From Your Images):
1. Primary Connections:
   - Stroke: #3B82F6 (Solid blue)
   - Width: 2px
   - Style: Smooth curves

2. AI Connections:
   - Stroke: #8B5CF6 (Purple)
   - Width: 2px  
   - Style: Dashed line (like AI node)

3. Active Path:
   - Stroke: #1D4ED8 (Dark blue)
   - Width: 3px
   - Animation: Subtle pulse

React Flow Edge Features:
- Dynamic positioning (no manual routing needed)
- Smart curve calculation
- Built-in edge types: bezier, straight, step, smoothstep
- Custom edge components support
- Automatic collision avoidance
```

## 📱 Mobile Layout Adaptations

### Mobile Screen (< 768px)
```typescript
Header:
- Reduced height: 56px
- Simplified toolbar
- Hamburger menu for tools

Main Layout:
- Single column stack
- Full-screen canvas
- Slide-up panels for tools
- Bottom action sheet

Interactions:
- Touch gestures priority
- Larger touch targets (44px min)
- Swipe navigation
- Long press for context menus
```

### Tablet Screen (768px - 1024px)
```typescript
Layout:
- Collapsible sidebar (auto-hide)
- Floating action buttons
- Overlay panels instead of fixed
- Optimized for both orientations

Touch Enhancements:
- Gesture-based zoom/pan
- Touch-friendly controls
- Adaptive UI elements
```

## 🎨 Theme System

### Light Theme (Default)
```css
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F9FAFB;
  --bg-canvas: #FAFAFA;
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --border-primary: #E5E7EB;
  --border-secondary: #D1D5DB;
  --shadow: rgba(0, 0, 0, 0.1);
}
```

### Dark Theme (Optional)
```css
:root {
  --bg-primary: #1F2937;
  --bg-secondary: #111827;
  --bg-canvas: #0F172A;
  --text-primary: #F9FAFB;
  --text-secondary: #9CA3AF;
  --border-primary: #374151;
  --border-secondary: #4B5563;
  --shadow: rgba(0, 0, 0, 0.3);
}
```

## 🔧 Interactive Elements

### Zoom & Pan Controls
```typescript
Position: Fixed bottom-left
Controls:
├── Zoom In (+)
├── Zoom Out (-)
├── Fit to Screen
├── Actual Size (100%)
└── Zoom Percentage Display

Styling:
- Floating button group
- Semi-transparent background
- Hover effects
- Keyboard shortcuts displayed
```

### Minimap Component
```typescript
Position: Fixed bottom-right
Size: 200x150px
Features:
├── Overview of entire map
├── Current viewport indicator
├── Click to navigate
├── Draggable viewport
└── Toggle show/hide

Styling:
- Rounded corners
- Semi-transparent overlay
- Smooth transitions
```

### Context Menus
```typescript
Trigger: Right-click or long-press
Animation: Fade in with scale
Positioning: Smart positioning (avoid screen edges)

Node Context Menu:
├── Edit Content
├── Change Style
├── Add Child Node
├── Delete Node
├── Copy/Paste
└── AI Actions

Canvas Context Menu:
├── Add New Node
├── Paste Node
├── Change Background
├── Export Section
└── View Options
```

### Node Hover Information System
```typescript
Hover Tooltip Component:
Position: Smart positioning (above/below node)
Delay: 500ms before showing
Animation: Smooth fade in/out
Max Width: 320px
Z-Index: 9999 (always on top)

Content Structure:
├── Node Title (Bold, 18px)
├── Full Description (if truncated in node)
├── Tags (colored badges)
├── Attachments (file icons + count)
├── Progress Status (if applicable)
├── Creation/Edit Info
├── Quick Actions:
│   ├── "Navigate to Children" button
│   ├── "View Full Content" button
│   ├── "Edit Node" button
│   └── "Focus on Node" button
└── Keyboard Shortcuts (Ctrl+Click to edit, etc.)

Styling:
- Background: White with subtle shadow
- Border: 1px solid #E5E7EB
- Border Radius: 8px
- Padding: 16px
- Font Size: 14px (readable)
- Text Color: #111827 (high contrast)
```

### Node Navigation Features
```typescript
Navigation Methods:
1. Hover + Click Navigation:
   - Hover shows full content
   - Click navigates to node details
   - Ctrl+Click opens in new view

2. Keyboard Navigation:
   - Arrow keys: Move between connected nodes
   - Tab: Navigate through all nodes sequentially
   - Enter: Open selected node for editing
   - Space: Toggle node expansion

3. Mouse Navigation:
   - Single Click: Select node
   - Double Click: Edit node content
   - Right Click: Context menu
   - Scroll: Zoom in/out on mouse position

4. Touch Navigation (Mobile):
   - Tap: Select node
   - Long Press: Show context menu
   - Double Tap: Edit node
   - Pinch: Zoom
   - Pan: Move canvas

Quick Navigation Controls:
├── "Previous Node" button (with history)
├── "Next Node" button (breadcrumb trail)
├── "Parent Node" button (go up hierarchy)
├── "First Child" button (go down hierarchy)
├── "Jump to Root" button (reset to center)
└── "Search Node" input (find and navigate)
```

## 🎯 Accessibility Features

### Screen Reader Support
- ARIA labels for all interactive elements
- Role definitions for custom components
- Live regions for dynamic updates
- Skip links for keyboard navigation

### Keyboard Navigation
- Tab order follows logical flow
- All functions accessible via keyboard
- Custom keyboard shortcuts
- Focus indicators clearly visible

### High Contrast Support
- Alternative color schemes
- Pattern-based differentiation
- Configurable contrast levels
- Text scaling support

## 📊 Performance Considerations

### Rendering Optimization
- Virtual scrolling for large node counts
- Lazy loading of off-screen content
- Debounced updates for smooth interactions
- GPU acceleration for animations

### Memory Management
- Component cleanup on unmount
- Event listener removal
- Image lazy loading
- Efficient re-rendering strategies

---

## 🚀 Implementation Priority

### Phase 1: Core Layout
1. Basic responsive grid system
2. Header and navigation
3. Canvas area setup
4. Basic node rendering

### Phase 2: Interaction
1. Zoom and pan functionality
2. Node selection and editing
3. Drag and drop
4. Context menus

### Phase 3: Polish
1. Animations and transitions
2. Theme system
3. Mobile optimizations
4. Accessibility features

---

*Layout Plan v1.0 - Ready for Development*
*Responsive Design: Mobile-first approach*
*Framework: React + Tailwind CSS*
