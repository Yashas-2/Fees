# DataTableView Component - Complete Usage Guide

## 📋 Overview

The **DataTableView** is a production-grade, self-contained React component that provides enterprise-level data management capabilities. It handles everything internally and only requires data and column configuration as props.

## 🔍 Where is DataTableView Used?

### Current Implementation Path:

```
URL: /test-management/question-bank
│
├── App.tsx (Route: /test-management/*)
│   └── TestManagement.tsx
│       └── QuestionBank.tsx ← **DataTable is used here**
│           └── DataTableView component
```

### Routing Flow:

1. **Sidebar Navigation** → `/test-management/question-bank`
2. **App.tsx** → Catches route with `/test-management/*`
3. **TestManagement.tsx** → Maps path to `question-bank` tab
4. **QuestionBank.tsx** → Renders DataTable component
5. **DataTableView** → Handles all data operations

## 🚀 Basic Usage

### Minimal Implementation:

```tsx
import { DataTable } from '../../../components/shared/DataTableView';

<DataTable data={yourData} columns={yourColumns} />;
```

### Complete Implementation (QuestionBank Example):

```tsx
<DataTable
  // Data & Structure
  data={questions}
  columns={columns}
  actions={actions}
  // Basic Configuration
  title="Questions Management"
  subtitle="Manage all questions in your bank"
  searchable={true}
  searchPlaceholder="Search questions..."
  filterable={true}
  pagination={true}
  itemsPerPage={25}
  // Advanced Features
  selectable={true}
  exportable={true}
  exportFormats={['csv', 'xlsx']}
  bulkOperations={bulkOperations}
  bulkUpdates={bulkUpdates}
  // Enhanced Features
  inlineEditing={true}
  resizableColumns={true}
  showTooltips={true}
  importable={true}
  expandable={true}
  // Callbacks
  onSelectionChange={handleSelectionChange}
  onRowClick={handleRowClick}
  onRefresh={fetchQuestions}
  // Performance
  defaultVisibleColumns={['title', 'subject', 'status']}
  virtualizationThreshold={1000}
/>
```

## 📊 Data Flow & Architecture

### 1. **Data Input**

```tsx
// Your data array
const questions = [
  {
    id: 'q-1',
    title: 'Sample Question',
    subject: 'Physics',
    difficulty: 'Medium',
    status: 'Active',
    // ... more fields
  },
];
```

### 2. **Column Configuration**

```tsx
const columns: TableColumn[] = [
  {
    key: 'title',
    label: 'Question Title',
    sortable: true,
    searchable: true,
    editable: true,
    editType: 'textarea',
    width: '300px',
    render: (value, row) => <CustomRender />,
  },
];
```

### 3. **Internal Processing**

- **Search** → Filters data based on searchable columns
- **Filter** → Applies column-specific filters
- **Sort** → Orders data by column
- **Paginate** → Splits data into pages
- **Virtualize** → Renders only visible rows for large datasets

## 🎛️ Configuration Options

### Core Props:

| Prop      | Type            | Default  | Description           |
| --------- | --------------- | -------- | --------------------- |
| `data`    | `any[]`         | `[]`     | Data array to display |
| `columns` | `TableColumn[]` | Required | Column definitions    |
| `loading` | `boolean`       | `false`  | Loading state         |
| `error`   | `string`        | -        | Error message         |

### Search & Filter:

| Prop                | Type            | Default       | Description               |
| ------------------- | --------------- | ------------- | ------------------------- |
| `searchable`        | `boolean`       | `true`        | Enable search             |
| `searchPlaceholder` | `string`        | `"Search..."` | Search input placeholder  |
| `filterable`        | `boolean`       | `false`       | Enable column filters     |
| `filters`           | `TableFilter[]` | `[]`          | Custom filter definitions |

### Selection & Actions:

| Prop             | Type                    | Default | Description            |
| ---------------- | ----------------------- | ------- | ---------------------- |
| `selectable`     | `boolean`               | `false` | Enable row selection   |
| `actions`        | `TableAction[]`         | `[]`    | Row action buttons     |
| `bulkOperations` | `BulkOperation[]`       | `[]`    | Bulk action operations |
| `bulkUpdates`    | `BulkUpdateOperation[]` | `[]`    | Bulk field updates     |

### Export & Import:

| Prop            | Type       | Default   | Description       |
| --------------- | ---------- | --------- | ----------------- |
| `exportable`    | `boolean`  | `false`   | Enable export     |
| `exportFormats` | `string[]` | `["csv"]` | Supported formats |
| `importable`    | `boolean`  | `false`   | Enable import     |

### Performance:

| Prop                      | Type     | Default | Description                  |
| ------------------------- | -------- | ------- | ---------------------------- |
| `virtualizationThreshold` | `number` | `1000`  | Auto-virtualize after N rows |
| `searchDebounceMs`        | `number` | `300`   | Search debounce delay        |

## 🔧 Column Configuration

### Basic Column:

```tsx
{
  key: "title",           // Data field key
  label: "Title",         // Display name
  width: "200px",         // Column width
  align: "left",          // Text alignment
  sortable: true,         // Enable sorting
  searchable: true,       // Include in search
  filterable: true,       // Auto-generate filter
}
```

### Editable Column:

```tsx
{
  key: "status",
  label: "Status",
  editable: true,
  editType: "select",
  editOptions: [
    { label: "Active", value: "Active" },
    { label: "Blocked", value: "Blocked" }
  ]
}
```

### Custom Render:

```tsx
{
  key: "difficulty",
  label: "Difficulty",
  render: (value) => (
    <Badge className={getDifficultyColor(value)}>
      {value}
    </Badge>
  )
}
```

### Link/Button Columns:

```tsx
{
  key: "action",
  label: "View",
  type: "button",
  buttonVariant: "outline",
  buttonIcon: <Eye className="h-4 w-4" />,
  onButtonClick: (row) => navigate(`/view/${row.id}`)
}
```

## 🎯 Action Configuration

### Row Actions:

```tsx
const actions: TableAction[] = [
  {
    label: 'Edit',
    icon: <Edit className="h-4 w-4" />,
    onClick: (row, index) => handleEdit(row),
    variant: 'default',
    condition: (row) => row.status === 'Active',
  },
];
```

### Bulk Operations:

```tsx
const bulkOperations = [
  {
    id: 'approve',
    label: 'Approve Selected',
    icon: <Check className="h-4 w-4" />,
    confirmMessage: 'Approve selected items?',
    action: async (selectedRows) => {
      // Bulk approval logic
    },
  },
];
```

### Bulk Updates:

```tsx
const bulkUpdates = [
  {
    columnKey: 'status',
    label: 'Update Status',
    options: [
      { label: 'Active', value: 'Active', icon: <Check /> },
      { label: 'Blocked', value: 'Blocked', icon: <Ban /> },
    ],
    onUpdate: async (selectedRows, newValue) => {
      // Bulk update logic
    },
  },
];
```

## 📱 Responsive Design

### Mobile Adaptations:

- **Toolbar** → Stacked layout on small screens
- **Pagination** → Compact controls
- **Filters** → Collapsible panels
- **Actions** → Icon-only buttons
- **Columns** → Horizontal scroll with sticky actions

### Touch Support:

- **Scroll** → Touch-optimized scrolling
- **Select** → Large touch targets
- **Resize** → Touch-friendly column resizing

## ⚡ Performance Features

### Automatic Optimizations:

1. **Virtual Scrolling** → Datasets > 1000 rows
2. **Debounced Search** → 300ms delay
3. **Memoized Components** → React.memo on all components
4. **Efficient Filters** → Optimized algorithms
5. **Smart Sorting** → Type-aware comparisons

### Performance Indicators:

```tsx
// Large dataset mode automatically activated
{
  shouldUseVirtualization && (
    <div className="bg-blue-50">Large Dataset Mode - {totalItems.toLocaleString()} rows</div>
  );
}
```

## 🔄 Data Refresh & Updates

### Refresh Functionality:

```tsx
<DataTable
  onRefresh={fetchQuestions} // Refresh callback
  // Button appears automatically in toolbar
/>;

const fetchQuestions = async () => {
  setLoading(true);
  try {
    const data = await api.getQuestions();
    setQuestions(data);
  } finally {
    setLoading(false);
  }
};
```

### Real-time Updates:

```tsx
// Update data in parent component
setQuestions((prev) => prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q)));
```

## 🎨 Styling & Theming

### CSS Classes:

- `.data-table` → Main container
- `.data-table__table` → Table element
- `.data-table__header` → Sticky headers
- `.data-table__row` → Table rows
- `.data-table__cell` → Table cells

### Custom Styling:

```tsx
<DataTable className="custom-table" striped={true} bordered={false} hover={true} />
```

## 🔍 Error Handling

### Loading States:

```tsx
<DataTable loading={isLoading} error={errorMessage} emptyMessage="No data found" />
```

### Error Display:

- **API Errors** → Red error card with message
- **Empty Data** → Custom empty state message
- **Loading** → Skeleton loader

## 📋 Integration Examples

### Simple Table:

```tsx
<DataTable
  data={users}
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', searchable: true },
    { key: 'role', label: 'Role', filterable: true },
  ]}
/>
```

### Advanced Table:

```tsx
<DataTable
  data={questions}
  columns={complexColumns}
  actions={rowActions}
  bulkOperations={bulkOps}
  bulkUpdates={bulkUpdates}
  searchable={true}
  filterable={true}
  exportable={true}
  selectable={true}
  onRefresh={refresh}
/>
```

## 🚀 Best Practices

### 1. **Column Configuration**

- Keep column keys consistent with data
- Use meaningful labels
- Set appropriate widths
- Enable features per column needs

### 2. **Performance**

- Use `defaultVisibleColumns` for many columns
- Enable virtualization for large datasets
- Implement proper loading states
- Debounce external API calls

### 3. **User Experience**

- Provide clear action labels
- Use confirmation for destructive operations
- Show loading feedback
- Handle errors gracefully

### 4. **Data Management**

- Keep data immutable in parent component
- Use proper keys for row identification
- Implement optimistic updates
- Handle refresh scenarios

## 🔧 Troubleshooting

### Common Issues:

**1. Refresh not working:**

- Ensure `onRefresh` prop is async function
- Check for loading state management
- Verify data update in parent component

**2. Selection not working:**

- Ensure rows have unique `id` or `key` field
- Check `onSelectionChange` callback
- Verify row comparison logic

**3. Performance issues:**

- Check data size (use virtualization)
- Optimize column render functions
- Reduce unnecessary re-renders

**4. Export not working:**

- Verify export formats are supported
- Check browser file download permissions
- Ensure data is properly formatted

This component provides a complete, production-ready table solution that handles all complex data operations internally while remaining highly configurable and performant.
