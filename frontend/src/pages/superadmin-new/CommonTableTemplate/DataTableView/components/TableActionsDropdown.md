# Enhanced Table Actions Dropdown

## 🚀 New Features

### ✨ Smart Positioning
- **Automatic positioning** based on available screen space
- **Top/bottom placement** to prevent dropdown from going off-screen
- **Responsive height** calculation based on number of actions

### 📜 Scrollable Content
- **Maximum height limit** of 320px (8 actions visible)
- **Smooth scrolling** with custom scrollbar styling
- **Sticky header and footer** for better navigation

### 🎯 Visual Row Indicator
- **Row highlighting** when dropdown is open
- **Blue border indicator** showing which row is active
- **Pulse animation** on position indicator
- **Automatic cleanup** when dropdown closes

### 📱 Enhanced UI/UX
- **Action descriptions** support for better user guidance
- **Resource counter** in dropdown header
- **Scroll indicator** in footer when needed
- **Improved hover effects** and transitions

## 💻 Usage Examples

### Basic Usage with Descriptions
```tsx
const actions: TableAction[] = [
  {
    label: 'View Details',
    description: 'View complete information about this item',
    icon: <Eye className="h-4 w-4" />,
    onClick: (row) => navigate(`/view/${row.id}`),
    variant: 'outline'
  },
  {
    label: 'Edit',
    description: 'Modify the selected item',
    icon: <Edit className="h-4 w-4" />,
    onClick: (row) => handleEdit(row),
    condition: (row) => row.status === 'draft'
  },
  {
    label: 'Duplicate',
    description: 'Create a copy of this item',
    icon: <Copy className="h-4 w-4" />,
    onClick: (row) => handleDuplicate(row)
  },
  {
    label: 'Archive',
    description: 'Move item to archive',
    icon: <Archive className="h-4 w-4" />,
    onClick: (row) => handleArchive(row),
    condition: (row) => row.status === 'active'
  },
  {
    label: 'Export',
    description: 'Download item data as CSV/Excel',
    icon: <Download className="h-4 w-4" />,
    onClick: (row) => handleExport(row)
  },
  {
    label: 'Share',
    description: 'Share with other users',
    icon: <Share className="h-4 w-4" />,
    onClick: (row) => handleShare(row)
  },
  {
    label: 'Move to Folder',
    description: 'Organize into a specific folder',
    icon: <FolderPlus className="h-4 w-4" />,
    onClick: (row) => handleMove(row)
  },
  {
    label: 'Add Tags',
    description: 'Categorize with custom tags',
    icon: <Tag className="h-4 w-4" />,
    onClick: (row) => handleTags(row)
  },
  {
    label: 'View History',
    description: 'See all changes and activity',
    icon: <History className="h-4 w-4" />,
    onClick: (row) => handleHistory(row)
  },
  {
    label: 'Delete',
    description: 'Permanently remove this item',
    icon: <Trash2 className="h-4 w-4" />,
    onClick: (row) => handleDelete(row),
    variant: 'destructive',
    condition: (row) => row.canDelete
  }
];
```

### Conditional Actions
```tsx
const conditionalActions: TableAction[] = [
  {
    label: 'Publish',
    description: 'Make this item public',
    icon: <Globe className="h-4 w-4" />,
    onClick: (row) => handlePublish(row),
    condition: (row) => row.status === 'draft',
    variant: 'default'
  },
  {
    label: 'Unpublish',
    description: 'Make this item private',
    icon: <EyeOff className="h-4 w-4" />,
    onClick: (row) => handleUnpublish(row),
    condition: (row) => row.status === 'published',
    variant: 'outline'
  },
  {
    label: 'Restore',
    description: 'Restore from archive',
    icon: <Undo className="h-4 w-4" />,
    onClick: (row) => handleRestore(row),
    condition: (row) => row.status === 'archived'
  }
];
```

### Disabled Actions
```tsx
const actionsWithDisabled: TableAction[] = [
  {
    label: 'Edit',
    description: 'Modify this item (requires edit permission)',
    icon: <Edit className="h-4 w-4" />,
    onClick: (row) => handleEdit(row),
    disabled: (row) => !row.permissions?.canEdit
  },
  {
    label: 'Delete',
    description: 'Remove permanently (locked items cannot be deleted)',
    icon: <Trash2 className="h-4 w-4" />,
    onClick: (row) => handleDelete(row),
    variant: 'destructive',
    disabled: (row) => row.isLocked || !row.permissions?.canDelete
  }
];
```

## 🎨 Visual Features

### Row Highlighting
When a dropdown is opened:
- The corresponding table row gets a **blue left border**
- **Background color** changes to light blue (`#eff6ff`)
- **Subtle shadow** effect for depth
- **Smooth transition** animations

### Smart Positioning
The dropdown automatically positions itself:
- **Above the trigger** if there's more space above
- **Below the trigger** if there's more space below  
- **Respects screen boundaries** to stay visible

### Scrollable Content
For dropdowns with many actions:
- **Fixed header** showing "Row Actions #X" and item count
- **Scrollable middle section** with smooth custom scrollbars
- **Sticky footer** with scroll indicator when needed

### Enhanced Action Items
Each action item displays:
- **Icon** on the left (if provided)
- **Main label** in bold
- **Description** in smaller gray text (if provided)
- **Hover effects** with color transitions
- **Disabled state** with opacity reduction

## 📱 Responsive Design

### Mobile Optimizations
- **Smaller borders** and indicators on mobile
- **Touch-friendly** hit targets
- **Reduced motion** support for accessibility
- **Full-width** dropdowns on small screens

### Accessibility Features
- **High contrast** mode support
- **Reduced motion** respects user preferences
- **Screen reader** friendly with proper ARIA labels
- **Keyboard navigation** support

## 🎛️ Customization Options

### CSS Custom Properties
You can customize the colors and timing:
```css
:root {
  --dropdown-active-bg: #eff6ff;
  --dropdown-active-border: #3b82f6;
  --dropdown-shadow: rgba(59, 130, 246, 0.1);
  --dropdown-animation-duration: 0.2s;
}
```

### Class Overrides
Override specific styles:
```css
/* Custom row highlighting */
.dropdown-active-row {
  background: linear-gradient(90deg, #eff6ff, #f0f9ff) !important;
  border-left-color: #06b6d4 !important;
}

/* Custom scrollbar */
.dropdown-scrollable::-webkit-scrollbar-thumb {
  background: #3b82f6;
  border-radius: 6px;
}
```

## 🚀 Performance Considerations

- **Efficient DOM queries** with specific selectors
- **Automatic cleanup** prevents memory leaks
- **Optimized animations** with CSS transforms
- **Minimal re-renders** with proper React patterns

This enhanced dropdown provides a professional, accessible, and user-friendly experience for table actions while maintaining excellent performance!
