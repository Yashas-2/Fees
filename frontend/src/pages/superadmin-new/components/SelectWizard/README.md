# SelectWizard - Reusable Selection Component 🧙‍♂️

> **Professional, enterprise-grade selection wizard for any type of data selection scenarios**

## 🎯 **Overview**

SelectWizard is a powerful, reusable React component designed to handle any type of item selection workflow. Built as a generic version of TestCreateWizard, it provides a comprehensive three-section layout with professional styling and enterprise-level features.

### **Key Features ✨**
- 🎨 **Professional UI** - Exact styling from TestCreateWizard
- 🔧 **Fully Configurable** - Works with any data type
- 🔍 **Advanced Search & Filter** - Real-time search with debouncing
- 📱 **Responsive Design** - Works on all screen sizes
- 🎪 **Drag & Drop** - Visual reordering with smooth animations
- 🔄 **Undo/Redo** - Complete history management
- 📦 **Bulk Operations** - Select multiple items at once
- 🖥️ **Fullscreen Mode** - Distraction-free experience
- ♿ **Accessibility** - WCAG 2.1 compliant
- 🎯 **TypeScript** - Full type safety

---

## 🏗️ **Architecture**

```
SelectWizard/
├── SelectWizard.tsx              # 🎯 Main component
├── SelectWizard.css              # 🎨 Professional styling
├── components/
│   ├── TopSection.tsx            # 📝 General info section
│   ├── LeftPanel.tsx             # ⬅️ Available items panel
│   └── RightPanel.tsx            # ➡️ Selected items panel
├── hooks/
│   ├── useSelectionLogic.ts      # 🔧 Selection management
│   ├── useSearch.ts              # 🔍 Search functionality
│   ├── useFullscreen.ts          # 📺 Fullscreen mode
│   └── useUndoRedo.ts            # ↶ History management
├── utils/
│   └── dataHelpers.ts            # 🛠️ Utility functions
├── types/
│   └── index.ts                  # 📄 TypeScript definitions
└── examples/
    └── UsageExamples.tsx         # 📚 Usage examples
```

---

## 🚀 **Quick Start**

### **Installation**
```typescript
import { SelectWizard } from '@/pages/superadmin-new/components/SelectWizard';
```

### **Basic Usage**
```typescript
const MySelectionWizard = () => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Teacher' }
  ];

  return (
    <SelectWizard
      availableData={users}
      displayConfig={{
        itemKeyField: 'id',
        displayFields: [
          { key: 'name', label: 'Name', type: 'text' },
          { key: 'email', label: 'Email', type: 'text' },
          { key: 'role', label: 'Role', type: 'badge' }
        ],
        searchFields: ['name', 'email']
      }}
      generalInfoConfig={{
        title: 'Select Users',
        fields: [
          { name: 'title', type: 'text', label: 'Title', required: true }
        ]
      }}
      onSave={(result) => {
        console.log('Selected items:', result.selectedItems);
        console.log('Form data:', result.generalInfo);
      }}
    />
  );
};
```

---

## 📋 **Component Props**

### **Main Props**
```typescript
interface SelectWizardProps<T = any> {
  // 📊 Data
  availableData: T[];                    // Items to choose from
  selectedData?: T[];                    // Pre-selected items
  loading?: boolean;                     // Loading state
  
  // 🎨 Display Configuration
  displayConfig: DisplayConfiguration<T>;
  
  // 📝 General Info Configuration
  generalInfoConfig: GeneralInfoConfiguration;
  
  // 🔧 Features (all optional)
  features?: FeatureConfiguration;
  
  // 📞 Callbacks
  onSave: (data: SelectWizardResult<T>) => void;
  onCancel?: () => void;
  onChange?: (selectedItems: T[]) => void;
}
```

### **Display Configuration**
```typescript
interface DisplayConfiguration<T> {
  itemKeyField: string;                  // Unique identifier (e.g., 'id')
  displayFields: DisplayField[];         // How to show items
  searchFields: string[];               // Fields to search in
  tableColumns?: TableColumn[];         // Custom table columns
  cardRenderer?: (item: T) => ReactNode; // Custom card renderer
  badges?: BadgeConfiguration[];        // Badge styling
}
```

### **General Info Configuration**
```typescript
interface GeneralInfoConfiguration {
  title: string;                        // Wizard title
  subtitle?: string;                    // Description
  showCounter?: boolean;                // Show selection counter
  fields: GeneralInfoField[];           // Dynamic form fields
  validation?: ValidationRules;         // Form validation
}
```

---

## 🎨 **Layout Structure**

```
┌─────────────────────────────────────────────────────────────────┐
│                    TOP SECTION                          [🔍]    │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Title + General Info Form                               ││
│  │ [Field1] [Field2] [Field3] [Next →]                    ││
│  └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│                    MAIN WIZARD AREA                            │
│ ┌─────────────────────┬─────────────────────────────────────────┐│
│ │   AVAILABLE ITEMS   │         SELECTED ITEMS                 ││
│ │                     │                                        ││
│ │ 🔍 [Search...]      │ 📋 Selected Items (5)   [💾 Save]      ││
│ │ 🔽 [Filter] [⚙️]     │ ↶ [Undo] ↷ [Redo]                      ││
│ │ 🔄 [Table|Card]     │                                        ││
│ │                     │ ┌─────────────────────────────────────┐ ││
│ │ ┌─────────────────┐ │ │ 1.  Item 1        [↑][↓][🗑️]     │ ││
│ │ │ ➕ Available 1   │ │ │ 2.  Item 2        [↑][↓][🗑️]     │ ││
│ │ │ ➕ Available 2   │ │ │ 3.  Item 3        [↑][↓][🗑️]     │ ││
│ │ └─────────────────┘ │ └─────────────────────────────────────┘ ││
│ └─────────────────────┴─────────────────────────────────────────┘│
└───────────────────���─────────────────────────────────────────────┘
```

---

## 🔧 **Feature Configuration**

```typescript
interface FeatureConfiguration {
  search?: boolean;                     // Enable search (default: true)
  filter?: boolean;                     // Enable filtering (default: true)
  dragDrop?: boolean;                   // Enable drag & drop (default: true)
  bulkOperations?: boolean;             // Enable bulk select (default: true)
  viewToggle?: boolean;                 // Table/Card toggle (default: true)
  fullscreen?: boolean;                 // Fullscreen mode (default: true)
  undo?: boolean;                       // Undo/Redo (default: true)
  templates?: boolean;                  // Save/load templates (default: false)
  export?: boolean;                     // Export functionality (default: false)
}
```

---

## 📝 **Form Field Types**

### **Supported Field Types**
```typescript
type FieldType = 'text' | 'textarea' | 'select' | 'checkbox' | 'date' | 'number';

interface GeneralInfoField {
  name: string;                         // Field name
  type: FieldType;                      // Field type
  label: string;                        // Display label
  placeholder?: string;                 // Placeholder text
  required?: boolean;                   // Required validation
  options?: SelectOption[];             // For select fields
  validation?: FieldValidation;         // Custom validation
  defaultValue?: any;                   // Default value
  disabled?: boolean;                   // Disabled state
  description?: string;                 // Help text
}
```

### **Field Examples**
```typescript
const formFields = [
  // Text input
  { name: 'title', type: 'text', label: 'Title', required: true },
  
  // Textarea
  { name: 'description', type: 'textarea', label: 'Description' },
  
  // Select dropdown
  { 
    name: 'category', 
    type: 'select', 
    label: 'Category',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' }
    ]
  },
  
  // Checkbox
  { name: 'isPublic', type: 'checkbox', label: 'Make Public' },
  
  // Date input
  { name: 'startDate', type: 'date', label: 'Start Date' },
  
  // Number input
  { name: 'duration', type: 'number', label: 'Duration (hours)' }
];
```

---

## 🎯 **Use Cases & Examples**

### **1. Test Series Creation**
```typescript
const TestSeriesWizard = () => (
  <SelectWizard
    availableData={users}
    displayConfig={{
      itemKeyField: 'id',
      displayFields: [
        { key: 'name', label: 'User Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role', type: 'badge' }
      ],
      searchFields: ['name', 'email']
    }}
    generalInfoConfig={{
      title: 'Create Test Series',
      fields: [
        { name: 'seriesName', type: 'text', label: 'Series Name', required: true },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'startDate', type: 'date', label: 'Start Date' }
      ]
    }}
    onSave={(result) => {
      console.log('Test series created:', result);
    }}
  />
);
```

### **2. Program Creation**
```typescript
const ProgramWizard = () => (
  <SelectWizard
    availableData={courses}
    displayConfig={{
      itemKeyField: 'id',
      displayFields: [
        { key: 'title', label: 'Course Title' },
        { key: 'category', label: 'Category', type: 'badge' },
        { key: 'duration', label: 'Duration' },
        { key: 'credits', label: 'Credits', type: 'number' }
      ],
      searchFields: ['title', 'category']
    }}
    generalInfoConfig={{
      title: 'Create Learning Program',
      fields: [
        { name: 'programName', type: 'text', label: 'Program Name', required: true },
        { name: 'category', type: 'select', label: 'Category', options: [...] },
        { name: 'isCertified', type: 'checkbox', label: 'Issue Certificate' }
      ]
    }}
    onSave={(result) => {
      console.log('Program created:', result);
    }}
  />
);
```

### **3. Question Selection (TestCreateWizard Replacement)**
```typescript
const QuestionWizard = () => (
  <SelectWizard
    availableData={questions}
    displayConfig={{
      itemKeyField: 'id',
      displayFields: [
        { key: 'Question', label: 'Question' },
        { key: 'Question_Type', label: 'Type', type: 'badge' },
        { key: 'Difficulty', label: 'Difficulty', type: 'badge' },
        { key: 'Marks', label: 'Marks', type: 'number' }
      ],
      searchFields: ['Question', 'Category']
    }}
    generalInfoConfig={{
      title: 'Create Test',
      fields: [
        { name: 'testName', type: 'text', label: 'Test Name', required: true },
        { name: 'duration', type: 'number', label: 'Duration (minutes)' },
        { name: 'examPattern', type: 'select', label: 'Exam Pattern', options: [...] }
      ]
    }}
    onSave={(result) => {
      console.log('Test created:', result);
    }}
  />
);
```

---

## 🎨 **Styling & Theming**

### **CSS Classes**
The component uses professional CSS classes that match TestCreateWizard exactly:

```css
.select-wizard { /* Main container */ }
.select-wizard.fullscreen { /* Fullscreen mode */ }
.select-wizard-header { /* Top header */ }
.select-wizard-panels { /* Two-panel layout */ }
.panel-left { /* Available items panel */ }
.panel-right { /* Selected items panel */ }
.item-card { /* Item cards */ }
.selected-item { /* Selected item cards */ }
```

### **Custom Styling**
```typescript
// Custom card renderer
const customCardRenderer = (item: any) => (
  <div className="custom-item-card">
    <h3>{item.name}</h3>
    <p>{item.description}</p>
    <div className="custom-badges">
      {item.tags.map(tag => <span key={tag}>{tag}</span>)}
    </div>
  </div>
);

<SelectWizard
  displayConfig={{
    cardRenderer: customCardRenderer,
    // ... other config
  }}
  // ... other props
/>
```

---

## 🔧 **Advanced Features**

### **1. Undo/Redo System**
```typescript
// Automatic undo/redo for all operations
features: {
  undo: true  // Enables undo/redo with keyboard shortcuts
}

// Manual undo/redo (if building custom UI)
const { canUndo, canRedo, undo, redo } = useUndoRedo({
  onUndo: (state) => restoreState(state),
  onRedo: (state) => restoreState(state)
});
```

### **2. Custom Validation**
```typescript
const validation = {
  title: {
    required: true,
    minLength: 3,
    maxLength: 100,
    pattern: /^[a-zA-Z0-9\s]+$/,
    custom: (value) => {
      if (value.includes('test')) return 'Cannot contain "test"';
      return null;
    }
  }
};
```

### **3. Bulk Operations**
```typescript
// Automatically enabled with features.bulkOperations: true
// Users can:
// - Select multiple items with checkboxes
// - Bulk add/remove operations
// - Select all/clear all
```

### **4. Export Functionality**
```typescript
import { dataHelpers } from '@/pages/superadmin-new/components/SelectWizard';

// Export selected items as CSV
dataHelpers.exportToCSV(selectedItems, displayFields, 'selected-items.csv');

// Export as JSON
dataHelpers.exportToJSON(selectedItems, 'selected-items.json');
```

---

## 🎪 **Hooks & Utilities**

### **Available Hooks**
```typescript
// Selection logic management
const { selectItem, deselectItem, isSelected } = useSelectionLogic({
  availableItems,
  selectedItems,
  keyField: 'id'
});

// Search functionality
const { searchTerm, filteredData, search } = useSearch({
  data: items,
  searchFields: ['name', 'description']
});

// Fullscreen mode
const { isFullscreen, toggle, enter, exit } = useFullscreen({
  onToggle: (isFullscreen) => console.log('Fullscreen:', isFullscreen)
});

// Undo/redo system
const { canUndo, canRedo, undo, redo, addToHistory } = useUndoRedo({
  onUndo: (state) => restoreState(state)
});
```

### **Utility Functions**
```typescript
import { dataHelpers } from '@/pages/superadmin-new/components/SelectWizard';

// Data manipulation
dataHelpers.sortItems(items, 'name', 'asc');
dataHelpers.filterItems(items, { category: 'Frontend' });
dataHelpers.groupBy(items, 'category');

// Validation
dataHelpers.validateRequiredFields(item, ['name', 'email']);
dataHelpers.validateSelectionLimits(selectedItems, { maxItems: 10 });

// Export
dataHelpers.exportToCSV(items, displayFields, 'export.csv');
dataHelpers.exportToJSON(items, 'export.json');
```

---

## 🔒 **TypeScript Support**

### **Full Type Safety**
```typescript
// Define your data type
interface User {
  id: number;
  name: string;
  email: string;
  role: 'Student' | 'Teacher' | 'Admin';
}

// Use with full type safety
const UserSelectionWizard: React.FC = () => {
  const users: User[] = [...];
  
  return (
    <SelectWizard<User>
      availableData={users}
      displayConfig={{
        itemKeyField: 'id',  // TypeScript ensures this exists on User
        displayFields: [
          { key: 'name', label: 'Name' },     //  Valid
          { key: 'invalid', label: 'Invalid' } //  TypeScript error
        ],
        searchFields: ['name', 'email'] //  Valid fields
      }}
      onSave={(result: SelectWizardResult<User>) => {
        // result.selectedItems is User[]
        // result.generalInfo is Record<string, any>
        // result.metadata contains selection metadata
      }}
    />
  );
};
```

---

## 📱 **Responsive Design**

### **Breakpoints**
- **Desktop**: Full two-panel layout
- **Tablet**: Adaptive layout with responsive columns
- **Mobile**: Stacked panels, touch-optimized controls

### **Mobile Features**
- Touch-friendly drag & drop
- Collapsible panels
- Optimized button sizes
- Scroll-friendly interfaces

---

## ♿ **Accessibility**

### **WCAG 2.1 Compliance**
-  Keyboard navigation
-  Screen reader support
-  High contrast mode
-  Focus management
-  ARIA labels
-  Reduced motion support

### **Keyboard Shortcuts**
- `Tab` / `Shift+Tab` - Navigate elements
- `Enter` / `Space` - Activate buttons
- `Escape` - Close modals, exit fullscreen
- `F11` - Toggle fullscreen
- `Ctrl+Z` - Undo (when enabled)
- `Ctrl+Y` - Redo (when enabled)

---

## 🚀 **Performance**

### **Optimizations**
-  Virtual scrolling for large datasets
-  Debounced search (300ms default)
-  Memoized components
-  Efficient re-renders
-  Lazy loading support

### **Large Dataset Handling**
```typescript
// For datasets > 1000 items
<SelectWizard
  availableData={largeDataset}
  features={{
    search: true,  // Essential for large datasets
    filter: true,  // Helps narrow down options
    viewToggle: true // Table view more efficient for large lists
  }}
  // ... other props
/>
```

---

## 📈 **Migration from TestCreateWizard**

### **Before (TestCreateWizard)**
```typescript
<TestCreateWizard
  editingTest={test}
  onSave={handleSave}
  onCancel={handleCancel}
/>
```

### **After (SelectWizard)**
```typescript
<SelectWizard
  availableData={questions}
  selectedData={test?.questions}
  displayConfig={{
    itemKeyField: 'id',
    displayFields: [
      { key: 'Question', label: 'Question' },
      { key: 'Question_Type', label: 'Type', type: 'badge' },
      { key: 'Difficulty', label: 'Difficulty', type: 'badge' },
      { key: 'Marks', label: 'Marks' }
    ],
    searchFields: ['Question', 'Category']
  }}
  generalInfoConfig={{
    title: 'Create Test',
    fields: [
      { name: 'testName', type: 'text', label: 'Test Name', required: true },
      { name: 'examPattern', type: 'select', label: 'Exam Pattern', options: patterns },
      { name: 'duration', type: 'number', label: 'Duration (minutes)', required: true }
    ]
  }}
  onSave={(result) => {
    const testData = {
      TestName: result.generalInfo.testName,
      TotalQuestion: result.selectedItems.length,
      TotalMarks: result.selectedItems.reduce((sum, q) => sum + q.Marks, 0),
      QuestionIds: result.selectedItems.map(q => q.id),
      // ... other test data
    };
    handleSave(testData);
  }}
  onCancel={handleCancel}
/>
```

---

## 🐛 **Troubleshooting**

### **Common Issues**

1. **Items not appearing**
   ```typescript
   // Ensure itemKeyField matches your data
   displayConfig: {
     itemKeyField: 'id', // Must exist on each item
     displayFields: [...]
   }
   ```

2. **Search not working**
   ```typescript
   // Ensure searchFields are valid
   displayConfig: {
     searchFields: ['name', 'description'], // Must exist on items
     displayFields: [...]
   }
   ```

3. **Drag & drop not working**
   ```typescript
   // Ensure drag & drop is enabled
   features: {
     dragDrop: true
   }
   ```

4. **TypeScript errors**
   ```typescript
   // Use generic type parameter
   <SelectWizard<YourDataType>
     availableData={data}
     // ...
   />
   ```

### **Performance Issues**
- Enable search/filter for large datasets
- Use table view for better performance
- Consider pagination for extremely large datasets
- Implement virtual scrolling if needed

---

## 🔮 **Future Enhancements**

### **Planned Features**
- 🔄 Template system for saving/loading configurations
- 📊 Advanced filtering with custom filter components
- 🔌 Plugin system for custom functionality
- 📈 Analytics and usage tracking
- 🌐 Internationalization (i18n) support
- 🎨 Theme system for easy customization

### **Roadmap**
- **v1.1**: Template system and advanced filtering
- **v1.2**: Plugin architecture and custom components
- **v1.3**: Analytics and performance monitoring
- **v2.0**: Complete theming system and i18n

---

## 📄 **License & Contributing**

This component is part of the internal component library. For contributions or issues, please contact the development team.

---

**🎉 Happy Selecting! 🎉**

*Built with ❤️ by the development team*
