# DataViews - Separate Table and Card View Components

## 📋 Overview

The **DataViews** module provides separate, standalone components for displaying data in different formats. This allows for flexible view switching and independent usage of table or card layouts based on user preferences or application requirements.

## 🎯 Key Components

### 1. **TableView** - Standalone Table Component

- **Purpose**: Dedicated table display using the DataTable system
- **Features**: All DataTable functionality in a reusable component
- **Use Case**: When you need only table view functionality

### 2. **CardView** - Standalone Card Component

- **Purpose**: Grid-based card layout for visual data display
- **Features**: Search, selection, bulk operations, pagination
- **Use Case**: When you need visual card-based data presentation

## 🚀 Quick Start

### Import Components

```tsx
import { TableView, CardView } from './components/shared/DataViews';
```

### Basic Usage

#### TableView

```tsx
<TableView
  data={questions}
  columns={columns}
  actions={actions}
  searchable={true}
  filterable={true}
  selectable={true}
  onRefresh={refreshData}
/>
```

#### CardView

```tsx
<CardView
  data={questions}
  cardRenderer={(question, index) => <QuestionCard question={question} />}
  searchable={true}
  selectable={true}
  onRefresh={refreshData}
/>
```

## 📊 TableView Component

### Features

-  **Full DataTable Integration** - All DataTable features available
-  **Performance Optimized** - Virtual scrolling for large datasets
-  **Bulk Operations** - Complete bulk action support
-  **Export/Import** - Multiple format support
-  **Column Management** - Show/hide, resize, reorder
-  **Advanced Filtering** - Dynamic filter generation

### Props

All props from DataTable component are supported. See [DataTable API Reference](../DataTableView/API_REFERENCE.md) for complete documentation.

```tsx
interface TableViewProps {
  // Data
  data: any[];
  loading?: boolean;
  error?: string;

  // Table Configuration
  columns: TableColumn[];
  actions?: TableAction[];
  title?: string;
  subtitle?: string;

  // All other DataTable props...
}
```

### Example: Question Management Table

```tsx
<TableView
  data={questions}
  columns={[
    { key: 'title', label: 'Question Title', searchable: true },
    { key: 'subject', label: 'Subject', filterable: true },
    { key: 'difficulty', label: 'Difficulty', sortable: true },
    { key: 'status', label: 'Status', filterable: true },
  ]}
  actions={[
    {
      label: 'Edit',
      icon: <Edit className="h-4 w-4" />,
      onClick: (row) => editQuestion(row),
    },
  ]}
  bulkOperations={[
    {
      id: 'approve',
      label: 'Approve Selected',
      action: async (rows) => approveQuestions(rows),
    },
  ]}
  searchable={true}
  filterable={true}
  selectable={true}
  exportable={true}
  onRefresh={fetchQuestions}
/>
```

## 🎴 CardView Component

### Features

-  **Custom Card Rendering** - Flexible card design with custom renderer
-  **Grid Layout** - Responsive grid with configurable columns
-  **Search & Filter** - Search across specified fields
-  **Selection Support** - Multi-select with visual feedback
-  **Bulk Operations** - Actions on selected cards
-  **Pagination** - Efficient pagination for large datasets
-  **Item Actions** - Dropdown actions on individual cards

### Props

```tsx
interface CardViewProps {
  // Data
  data: any[];
  loading?: boolean;
  error?: string;

  // Card Configuration
  title?: string;
  subtitle?: string;
  cardRenderer: (item: any, index: number) => React.ReactNode;
  keyField?: string; // Default: 'id'

  // Search
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFields?: string[]; // Fields to search in

  // Selection
  selectable?: boolean;
  selectedItems?: any[];
  onSelectionChange?: (selectedItems: any[]) => void;

  // Actions
  itemActions?: ItemAction[];
  bulkActions?: BulkAction[];

  // Layout
  columns?: {
    sm?: number; // 1-6
    md?: number; // 1-6
    lg?: number; // 1-6
    xl?: number; // 1-6
  };
  gap?: number; // 1-8

  // Pagination
  pagination?: boolean;
  itemsPerPage?: number;
  pageSizeOptions?: number[];

  // Callbacks
  onRefresh?: () => void | Promise<void>;
  onItemClick?: (item: any, index: number) => void;
  onExport?: (data: any[], selectedOnly: boolean) => void;
}
```

### Example: Question Cards

```tsx
<CardView
  data={questions}
  title="Questions Gallery"
  cardRenderer={(question, index) => (
    <QuestionCard
      question={question}
      onEdit={() => editQuestion(question)}
      onDelete={() => deleteQuestion(question.id)}
    />
  )}
  keyField="id"
  searchable={true}
  searchFields={['title', 'subject', 'tags']}
  selectable={true}
  onSelectionChange={setSelectedQuestions}
  itemActions={[
    {
      label: 'Edit',
      icon: <Edit className="h-4 w-4" />,
      onClick: (question) => editQuestion(question),
    },
    {
      label: 'Delete',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (question) => deleteQuestion(question.id),
      variant: 'destructive',
    },
  ]}
  bulkActions={[
    {
      label: 'Delete Selected',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (questions) => deleteQuestions(questions),
      variant: 'destructive',
    },
  ]}
  columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
  pagination={true}
  itemsPerPage={12}
  onRefresh={fetchQuestions}
/>
```

## 🔄 Integration with View Switching

### Combined Usage Pattern

```tsx
const QuestionBank = () => {
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  const [questions, setQuestions] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  // Shared configuration
  const commonProps = {
    data: questions,
    loading: loading,
    selectable: true,
    selectedItems: selectedQuestions, // For CardView
    onSelectionChange: setSelectedQuestions,
    onRefresh: fetchQuestions,
    searchable: true,
    exportable: true,
  };

  return (
    <div>
      {/* View Mode Toggle */}
      <div className="flex gap-2 mb-4">
        <Button
          variant={viewMode === 'table' ? 'default' : 'outline'}
          onClick={() => setViewMode('table')}
        >
          <List className="h-4 w-4 mr-2" />
          Table View
        </Button>
        <Button
          variant={viewMode === 'card' ? 'default' : 'outline'}
          onClick={() => setViewMode('card')}
        >
          <Grid3X3 className="h-4 w-4 mr-2" />
          Card View
        </Button>
      </div>

      {/* Content */}
      {viewMode === 'table' ? (
        <TableView
          {...commonProps}
          columns={tableColumns}
          actions={tableActions}
          bulkOperations={bulkOperations}
          filterable={true}
          inlineEditing={true}
        />
      ) : (
        <CardView
          {...commonProps}
          cardRenderer={(question) => <QuestionCard question={question} />}
          itemActions={cardActions}
          bulkActions={bulkActions}
          columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
        />
      )}
    </div>
  );
};
```

## 🎨 Custom Card Components

### Creating Custom Cards

```tsx
// Custom card component
const ProductCard = ({ product, isSelected, onEdit, onDelete }) => (
  <Card className={`transition-all ${isSelected ? 'ring-2 ring-blue-500' : ''}`}>
    <CardHeader>
      <div className="flex items-center gap-2">
        <img src={product.image} alt={product.name} className="w-12 h-12 rounded" />
        <div>
          <CardTitle className="text-sm">{product.name}</CardTitle>
          <p className="text-xs text-gray-500">{product.category}</p>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm">Price:</span>
          <Badge variant="outline">${product.price}</Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-sm">Stock:</span>
          <Badge variant={product.stock > 0 ? 'default' : 'destructive'}>{product.stock}</Badge>
        </div>
        <div className="flex gap-2 mt-3">
          <Button size="sm" variant="outline" onClick={onEdit}>
            Edit
          </Button>
          <Button size="sm" variant="destructive" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Usage in CardView
<CardView
  data={products}
  cardRenderer={(product) => (
    <ProductCard
      product={product}
      onEdit={() => editProduct(product)}
      onDelete={() => deleteProduct(product.id)}
    />
  )}
/>;
```

## 📱 Responsive Layout

### Grid Configuration

```tsx
// Responsive grid columns
const responsiveColumns = {
  sm: 1, // 1 column on small screens
  md: 2, // 2 columns on medium screens
  lg: 3, // 3 columns on large screens
  xl: 4, // 4 columns on extra large screens
};

<CardView
  data={data}
  columns={responsiveColumns}
  gap={4} // Gap between cards
  cardRenderer={cardRenderer}
/>;
```

### Mobile Optimization

- **Touch-friendly** controls and actions
- **Responsive** grid automatically adjusts to screen size
- **Optimized** for thumb navigation
- **Stack layout** on mobile devices

## ⚡ Performance Considerations

### TableView Performance

- Inherits all DataTable optimizations
- Virtual scrolling for large datasets (1000+ rows)
- Debounced search and filtering
- Memoized components

### CardView Performance

- **Pagination** to limit rendered cards
- **Search debouncing** (300ms default)
- **Memoized** card components
- **Efficient** re-rendering with React.memo

### Best Practices

```tsx
// Memoize card renderer for better performance
const MemoizedCard = React.memo(({ item, ...props }) => <CustomCard item={item} {...props} />);

<CardView
  data={largeDataset}
  cardRenderer={(item, index) => <MemoizedCard key={item.id} item={item} />}
  pagination={true}
  itemsPerPage={24} // Reasonable page size
/>;
```

## 🔧 Customization

### Custom Styling

```css
/* TableView styling */
.table-view {
  /* Custom table styles */
}

/* CardView styling */
.card-view {
  /* Custom card view styles */
}

.card-view .grid {
  /* Custom grid styles */
}
```

### Custom Empty States

```tsx
<CardView
  data={emptyData}
  emptyComponent={
    <div className="text-center py-12">
      <img src="/empty-state.svg" alt="No data" className="mx-auto mb-4" />
      <h3 className="text-lg font-medium mb-2">No Questions Found</h3>
      <p className="text-gray-500 mb-4">Get started by creating your first question</p>
      <Button onClick={openCreateModal}>
        <Plus className="h-4 w-4 mr-2" />
        Create Question
      </Button>
    </div>
  }
/>
```

## 🛠️ Migration from Combined Component

### Before (Combined Component)

```tsx
const MyComponent = () => {
  const [viewMode, setViewMode] = useState('table');

  return (
    <div>
      {viewMode === 'table' ? (
        <DataTable {...tableProps} />
      ) : (
        <div className="grid">
          {data.map((item) => (
            <CustomCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};
```

### After (Separate Components)

```tsx
const MyComponent = () => {
  const [viewMode, setViewMode] = useState('table');

  return (
    <div>
      {viewMode === 'table' ? (
        <TableView {...tableProps} />
      ) : (
        <CardView data={data} cardRenderer={(item) => <CustomCard item={item} />} {...cardProps} />
      )}
    </div>
  );
};
```

## 🎯 Use Cases

### When to Use TableView

- **Data-heavy** applications requiring sorting/filtering
- **Administrative** interfaces with bulk operations
- **Detailed** information display with many columns
- **Export/Import** functionality needed
- **Performance** critical with large datasets

### When to Use CardView

- **Visual** content (images, previews)
- **Consumer-facing** interfaces
- **Mobile-first** applications
- **Gallery-style** displays
- **Limited** information per item

### When to Use Both

- **Dashboard** applications with view preferences
- **Content management** systems
- **E-commerce** product catalogs
- **User management** interfaces
- **Data exploration** tools

This separate component approach provides maximum flexibility while maintaining the power and performance of the underlying DataTable system.
