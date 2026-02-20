# DataTableView - Complete API Reference

## 📋 Table of Contents

- [DataTableProps](#datatableprops-main-component-props)
- [TableColumn Interface](#tablecolumn-interface)
- [TableAction Interface](#tableaction-interface)
- [BulkOperation Interface](#bulkoperation-interface)
- [BulkUpdateOperation Interface](#bulkupdateoperation-interface)
- [TableFilter Interface](#tablefilter-interface)
- [Callback Functions](#callback-functions)
- [Type Definitions](#type-definitions)
- [Usage Examples](#usage-examples)

## DataTableProps (Main Component Props)

### Basic Configuration

| Prop        | Type            | Default | Required | Description                      |
| ----------- | --------------- | ------- | -------- | -------------------------------- |
| `data`      | `any[]`         | `[]`    | No       | Array of data objects to display |
| `columns`   | `TableColumn[]` | -       | **Yes**  | Column configuration array       |
| `title`     | `string`        | -       | No       | Table title displayed in header  |
| `subtitle`  | `string`        | -       | No       | Table subtitle/description       |
| `className` | `string`        | `""`    | No       | Additional CSS classes           |

### Search Configuration

| Prop                | Type       | Default       | Required | Description                                          |
| ------------------- | ---------- | ------------- | -------- | ---------------------------------------------------- |
| `searchable`        | `boolean`  | `true`        | No       | Enable/disable search functionality                  |
| `searchPlaceholder` | `string`   | `"Search..."` | No       | Search input placeholder text                        |
| `searchColumns`     | `string[]` | -             | No       | Specific columns to search (default: all searchable) |
| `searchDebounceMs`  | `number`   | `300`         | No       | Search input debounce delay in milliseconds          |

### Filter Configuration

| Prop         | Type                                     | Default | Required | Description                        |
| ------------ | ---------------------------------------- | ------- | -------- | ---------------------------------- |
| `filterable` | `boolean`                                | `false` | No       | Enable automatic filter generation |
| `filters`    | `TableFilter[]`                          | `[]`    | No       | Custom filter definitions          |
| `onFilter`   | `(filters: Record<string, any>) => void` | -       | No       | Filter change callback             |

### Pagination Configuration

| Prop              | Type                                       | Default           | Required | Description                 |
| ----------------- | ------------------------------------------ | ----------------- | -------- | --------------------------- |
| `pagination`      | `boolean`                                  | `true`            | No       | Enable/disable pagination   |
| `itemsPerPage`    | `number`                                   | `10`              | No       | Default items per page      |
| `pageSizeOptions` | `number[]`                                 | `[5, 10, 25, 50]` | No       | Available page size options |
| `onPageChange`    | `(page: number, pageSize: number) => void` | -                 | No       | Page change callback        |

### Sorting Configuration

| Prop          | Type                               | Default | Required | Description                |
| ------------- | ---------------------------------- | ------- | -------- | -------------------------- |
| `sortable`    | `boolean`                          | `true`  | No       | Enable/disable sorting     |
| `defaultSort` | `SortConfig`                       | -       | No       | Initial sort configuration |
| `onSort`      | `(sortConfig: SortConfig) => void` | -       | No       | Sort change callback       |

### Selection Configuration

| Prop                | Type                            | Default | Required | Description               |
| ------------------- | ------------------------------- | ------- | -------- | ------------------------- |
| `selectable`        | `boolean`                       | `false` | No       | Enable row selection      |
| `onSelectionChange` | `(selectedRows: any[]) => void` | -       | No       | Selection change callback |

### Actions Configuration

| Prop             | Type                    | Default | Required | Description                  |
| ---------------- | ----------------------- | ------- | -------- | ---------------------------- |
| `actions`        | `TableAction[]`         | `[]`    | No       | Row-level action buttons     |
| `bulkActions`    | `TableAction[]`         | `[]`    | No       | Legacy bulk actions          |
| `bulkOperations` | `BulkOperation[]`       | `[]`    | No       | Enhanced bulk operations     |
| `bulkUpdates`    | `BulkUpdateOperation[]` | `[]`    | No       | Bulk field update operations |

### Export/Import Configuration

| Prop            | Type                                                              | Default           | Required | Description                 |
| --------------- | ----------------------------------------------------------------- | ----------------- | -------- | --------------------------- |
| `exportable`    | `boolean`                                                         | `false`           | No       | Enable export functionality |
| `exportFormats` | `("csv" \| "xlsx" \| "pdf")[]`                                    | `["csv", "xlsx"]` | No       | Available export formats    |
| `importable`    | `boolean`                                                         | `false`           | No       | Enable import functionality |
| `onImport`      | `(data: any[]) => Promise<{success: boolean, errors?: string[]}>` | -                 | No       | Import callback             |

### Styling Configuration

| Prop          | Type      | Default | Required | Description          |
| ------------- | --------- | ------- | -------- | -------------------- |
| `striped`     | `boolean` | `true`  | No       | Zebra stripe styling |
| `bordered`    | `boolean` | `false` | No       | Table border styling |
| `hover`       | `boolean` | `true`  | No       | Row hover effects    |
| `compactView` | `boolean` | `false` | No       | Compact row spacing  |

### State Configuration

| Prop           | Type      | Default               | Required | Description              |
| -------------- | --------- | --------------------- | -------- | ------------------------ |
| `loading`      | `boolean` | `false`               | No       | Loading state display    |
| `error`        | `string`  | -                     | No       | Error message to display |
| `emptyMessage` | `string`  | `"No data available"` | No       | Empty state message      |

### Enhanced Features

| Prop                    | Type                      | Default | Required | Description                   |
| ----------------------- | ------------------------- | ------- | -------- | ----------------------------- |
| `expandable`            | `boolean`                 | `false` | No       | Enable row expansion          |
| `expandComponent`       | `(row: any) => ReactNode` | -       | No       | Expanded row content renderer |
| `inlineEditing`         | `boolean`                 | `false` | No       | Enable inline cell editing    |
| `resizableColumns`      | `boolean`                 | `false` | No       | Enable column resizing        |
| `showTooltips`          | `boolean`                 | `false` | No       | Enable tooltip display        |
| `defaultVisibleColumns` | `string[]`                | -       | No       | Initially visible columns     |

### Performance Configuration

| Prop                          | Type      | Default | Required | Description                         |
| ----------------------------- | --------- | ------- | -------- | ----------------------------------- |
| `virtualizationThreshold`     | `number`  | `1000`  | No       | Row count to trigger virtualization |
| `enablePerformanceMonitoring` | `boolean` | `false` | No       | Enable performance tracking         |

### Callback Functions

| Prop             | Type                                                              | Description            |
| ---------------- | ----------------------------------------------------------------- | ---------------------- |
| `onRowClick`     | `(row: any, index: number) => void`                               | Row click handler      |
| `onRefresh`      | `() => void \| Promise<void>`                                     | Refresh button handler |
| `onCellEdit`     | `(rowId: any, columnKey: string, newValue: any) => Promise<void>` | Inline edit handler    |
| `onColumnResize` | `(columnKey: string, width: number) => void`                      | Column resize handler  |

### Navigation

| Prop       | Type                     | Description                        |
| ---------- | ------------------------ | ---------------------------------- |
| `navigate` | `(path: string) => void` | Navigation function (React Router) |

## TableColumn Interface

```tsx
interface TableColumn {
  // Basic Properties
  key: string; // Data field key (required)
  label: string; // Display label (required)
  width?: string; // Column width (e.g., "200px", "20%")
  align?: 'left' | 'center' | 'right'; // Text alignment

  // Functionality
  sortable?: boolean; // Enable sorting (default: true)
  searchable?: boolean; // Include in search (default: true)
  filterable?: boolean; // Auto-generate filter
  resizable?: boolean; // Enable column resizing

  // Rendering
  render?: (value: any, row: any, index: number) => ReactNode;
  headerRender?: (column: TableColumn) => ReactNode;

  // Inline Editing
  editable?: boolean; // Enable inline editing
  editType?: 'text' | 'number' | 'textarea' | 'select';
  editOptions?: { label: string; value: any }[];

  // Tooltip
  tooltip?: string | ((value: any, row: any) => string);

  // Column Types
  type?: 'text' | 'link' | 'button' | 'badge' | 'avatar' | 'date' | 'currency';

  // Link Properties
  linkUrl?: string | ((row: any) => string);
  linkTarget?: '_blank' | '_self' | '_parent' | '_top';
  navigateTo?: string | ((row: any) => string);

  // Button Properties
  buttonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  buttonSize?: 'default' | 'sm' | 'lg' | 'icon';
  buttonIcon?: ReactNode;
  onButtonClick?: (row: any, index: number) => void;

  // Badge Properties
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  badgeColorMap?: Record<string, string>;
}
```

### Column Type Examples:

```tsx
// Text Column
{
  key: "name",
  label: "Name",
  type: "text",
  sortable: true,
  searchable: true
}

// Link Column
{
  key: "website",
  label: "Website",
  type: "link",
  linkUrl: (row) => row.website,
  linkTarget: "_blank"
}

// Button Column
{
  key: "action",
  label: "View",
  type: "button",
  buttonVariant: "outline",
  buttonIcon: <Eye className="h-4 w-4" />,
  onButtonClick: (row) => navigate(`/view/${row.id}`)
}

// Badge Column
{
  key: "status",
  label: "Status",
  type: "badge",
  badgeVariant: "outline",
  badgeColorMap: {
    "Active": "bg-green-100 text-green-800",
    "Inactive": "bg-gray-100 text-gray-800"
  }
}

// Editable Select Column
{
  key: "category",
  label: "Category",
  editable: true,
  editType: "select",
  editOptions: [
    { label: "Category A", value: "cat-a" },
    { label: "Category B", value: "cat-b" }
  ]
}
```

## TableAction Interface

```tsx
interface TableAction {
  label: string; // Action button label
  icon?: ReactNode; // Action button icon
  onClick: (row: any, index: number) => void; // Click handler
  variant?: 'default' | 'destructive' | 'outline' | 'ghost'; // Button style
  size?: 'default' | 'sm' | 'lg' | 'icon'; // Button size
  condition?: (row: any, index: number) => boolean; // Show condition
  disabled?: (row: any, index: number) => boolean; // Disable condition
}
```

### Action Examples:

```tsx
const actions: TableAction[] = [
  {
    label: 'Edit',
    icon: <Edit className="h-4 w-4" />,
    onClick: (row) => handleEdit(row),
    variant: 'default',
    condition: (row) => row.status === 'draft',
  },
  {
    label: 'Delete',
    icon: <Trash2 className="h-4 w-4" />,
    onClick: (row) => handleDelete(row.id),
    variant: 'destructive',
    condition: (row) => row.canDelete,
  },
  {
    label: 'View',
    icon: <Eye className="h-4 w-4" />,
    onClick: (row) => navigate(`/view/${row.id}`),
    variant: 'outline',
  },
];
```

## BulkOperation Interface

```tsx
interface BulkOperation {
  id: string; // Unique operation ID
  label: string; // Operation label
  icon?: ReactNode; // Operation icon
  action: (selectedRows: any[]) => Promise<void> | void; // Operation handler
  variant?: 'default' | 'destructive' | 'outline' | 'secondary'; // Button style
  confirmMessage?: string; // Confirmation dialog message
  confirmTitle?: string; // Confirmation dialog title
  condition?: (selectedRows: any[]) => boolean; // Show condition
}
```

### Bulk Operation Examples:

```tsx
const bulkOperations: BulkOperation[] = [
  {
    id: 'approve',
    label: 'Approve Selected',
    icon: <Check className="h-4 w-4" />,
    variant: 'default',
    confirmTitle: 'Approve Items',
    confirmMessage: 'Are you sure you want to approve the selected items?',
    action: async (selectedRows) => {
      await api.bulkApprove(selectedRows.map((row) => row.id));
      toast.success(`Approved ${selectedRows.length} items`);
      refreshData();
    },
    condition: (selectedRows) => selectedRows.every((row) => row.status === 'pending'),
  },
  {
    id: 'delete',
    label: 'Delete Selected',
    icon: <Trash2 className="h-4 w-4" />,
    variant: 'destructive',
    confirmTitle: 'Delete Items',
    confirmMessage: 'This action cannot be undone. Are you sure?',
    action: async (selectedRows) => {
      await api.bulkDelete(selectedRows.map((row) => row.id));
      refreshData();
    },
  },
];
```

## BulkUpdateOperation Interface

```tsx
interface BulkUpdateOperation {
  columnKey: string; // Column to update
  label: string; // Update operation label
  options: {
    // Available update options
    label: string;
    value: any;
    icon?: ReactNode;
    variant?: string;
  }[];
  onUpdate: (selectedRows: any[], newValue: any) => Promise<void> | void;
}
```

### Bulk Update Examples:

```tsx
const bulkUpdates: BulkUpdateOperation[] = [
  {
    columnKey: 'status',
    label: 'Update Status',
    options: [
      {
        label: 'Active',
        value: 'active',
        icon: <Check className="h-4 w-4" />,
        variant: 'success',
      },
      {
        label: 'Inactive',
        value: 'inactive',
        icon: <X className="h-4 w-4" />,
        variant: 'secondary',
      },
    ],
    onUpdate: async (selectedRows, newValue) => {
      await api.bulkUpdateStatus(
        selectedRows.map((row) => row.id),
        newValue,
      );
      refreshData();
    },
  },
  {
    columnKey: 'category',
    label: 'Change Category',
    options: [
      { label: 'Technology', value: 'tech' },
      { label: 'Business', value: 'business' },
      { label: 'Design', value: 'design' },
    ],
    onUpdate: async (selectedRows, newValue) => {
      await api.bulkUpdateCategory(
        selectedRows.map((row) => row.id),
        newValue,
      );
    },
  },
];
```

## TableFilter Interface

```tsx
interface TableFilter {
  key: string; // Column key to filter
  label: string; // Filter label
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'number'; // Filter type
  options?: Array<{ label: string; value: any }>; // For select filters
  placeholder?: string; // Filter input placeholder
}
```

### Filter Examples:

```tsx
const filters: TableFilter[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ],
  },
  {
    key: 'categories',
    label: 'Categories',
    type: 'multiselect',
    options: [
      { label: 'Tech', value: 'tech' },
      { label: 'Business', value: 'business' },
    ],
  },
  {
    key: 'createdAt',
    label: 'Created Date',
    type: 'daterange',
  },
  {
    key: 'age',
    label: 'Age',
    type: 'number',
    placeholder: 'Enter minimum age',
  },
];
```

## Type Definitions

### SortConfig

```tsx
interface SortConfig {
  key: string; // Column key to sort by
  direction: 'asc' | 'desc'; // Sort direction
}
```

### PaginationConfig

```tsx
interface PaginationConfig {
  currentPage: number; // Current page number
  itemsPerPage: number; // Items per page
  totalItems: number; // Total item count
  showSizeSelector?: boolean; // Show page size selector
  pageSizeOptions?: number[]; // Available page sizes
}
```

### ApiConfig

```tsx
interface ApiConfig {
  baseUrl?: string; // API base URL
  endpoints?: {
    // API endpoints
    fetch?: string;
    create?: string;
    update?: string;
    delete?: string;
    bulkUpdate?: string;
    bulkDelete?: string;
    export?: string;
    import?: string;
  };
  headers?: Record<string, string>; // Request headers
  transformRequest?: (data: any) => any; // Request transformer
  transformResponse?: (data: any) => any; // Response transformer
}
```

## Usage Examples

### Basic Table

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

### Advanced Table with All Features

```tsx
<DataTable
  // Data
  data={questions}
  loading={loading}
  error={error}
  // Structure
  columns={columns}
  actions={actions}
  title="Question Management"
  subtitle="Manage your question database"
  // Features
  searchable={true}
  searchPlaceholder="Search questions..."
  filterable={true}
  filters={customFilters}
  pagination={true}
  itemsPerPage={25}
  pageSizeOptions={[10, 25, 50, 100]}
  // Selection & Bulk Operations
  selectable={true}
  bulkOperations={bulkOperations}
  bulkUpdates={bulkUpdates}
  // Export/Import
  exportable={true}
  exportFormats={['csv', 'xlsx', 'pdf']}
  importable={true}
  // Enhanced Features
  expandable={true}
  expandComponent={(row) => <DetailedView data={row} />}
  inlineEditing={true}
  resizableColumns={true}
  showTooltips={true}
  // Styling
  striped={true}
  hover={true}
  className="custom-table"
  // Callbacks
  onSelectionChange={handleSelectionChange}
  onRowClick={handleRowClick}
  onRefresh={handleRefresh}
  onSort={handleSort}
  onFilter={handleFilter}
  onPageChange={handlePageChange}
  onImport={handleImport}
  // Performance
  virtualizationThreshold={1000}
  defaultVisibleColumns={['name', 'status', 'created']}
  // Navigation
  navigate={navigate}
/>
```

This comprehensive API reference provides all the interfaces, types, and examples needed to implement and customize the DataTableView component for any use case.
