# DataTableView - Component Architecture & Internal Structure

## 🏗️ Architecture Overview

The DataTableView is designed as a **compound component system** with modular sub-components that work together to provide comprehensive data management functionality.

## 📁 File Structure

```
client/components/shared/DataTableView/
├── 📁 components/           # Sub-components
│   ├── BulkOperations.tsx  # Bulk action management
│   ├── InlineEdit.tsx      # Inline editing functionality
│   ├── PerformanceMonitor.tsx # Performance tracking
│   ├── ResizableColumn.tsx # Column resizing
│   ├── TableCell.tsx       # Individual cell rendering
│   ├── TableFilters.tsx    # Filter components
│   ├── TableHeader.tsx     # Table header with sorting
│   ├── TableImport.tsx     # Data import functionality
│   ├── TablePagination.tsx # Pagination controls
│   ├── TableRow.tsx        # Row rendering logic
│   ├── TableSearch.tsx     # Search input component
│   ├── TableToolbar.tsx    # Main toolbar with controls
│   ├── TableTooltip.tsx    # Tooltip functionality
│   ├── TableEmpty.tsx      # Empty state component
│   ├── TableLoading.tsx    # Loading state component
│   └── VirtualizedTable.tsx # Virtual scrolling
├── 📁 hooks/               # Custom hooks
│   ├── useDebounce.ts      # Search debouncing
│   └── useTableData.ts     # Data processing logic
├── 📁 utils/               # Utility functions
│   └── exportUtils.ts      # Export functionality
├── 📁 examples/            # Usage examples
├── DataTable.tsx           # Main component
├── DataTable.css          # Component styles
├── types.ts               # TypeScript definitions
└── index.ts              # Public exports
```

## 🔄 Data Flow Architecture

```mermaid
graph TD
    A[Parent Component] --> B[DataTable.tsx]
    B --> C[useTableData Hook]
    C --> D[Processed Data]

    B --> E[TableToolbar]
    E --> F[TableSearch]
    E --> G[TableFilters]
    E --> H[Column Settings]
    E --> I[Export/Import]

    B --> J{Data Size Check}
    J -->|< 1000 rows| K[Regular Table]
    J -->|> 1000 rows| L[VirtualizedTable]

    K --> M[TableHeader]
    K --> N[TableRow]
    N --> O[TableCell]

    B --> P[TablePagination]
    B --> Q[BulkOperations]
```

## 🧩 Component Breakdown

### 1. **DataTable.tsx** (Main Component)

**Purpose**: Orchestrates all sub-components and manages global state

**Key Responsibilities**:

- State management (selection, pagination, filters)
- Performance optimization decisions
- Sub-component coordination
- Event handling delegation

**State Management**:

```tsx
const [sortConfig, setSortConfig] = useState<SortConfig | null>();
const [currentPage, setCurrentPage] = useState(1);
const [selectedRows, setSelectedRows] = useState<any[]>([]);
const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
const [visibleColumns, setVisibleColumns] = useState<string[]>();
```

**Performance Decisions**:

```tsx
// Auto-virtualization threshold
const shouldUseVirtualization = useMemo(() => {
  return data.length > 1000;
}, [data.length]);
```

### 2. **TableToolbar.tsx** (Control Center)

**Purpose**: Main control interface with all table operations

**Features**:

- Search functionality with debouncing
- Dynamic filter generation
- Column visibility controls
- Export/Import operations
- Refresh functionality

**Dynamic Filter Generation**:

```tsx
const dynamicFilters = useMemo(() => {
  const generatedFilters: TableFilter[] = [];
  columns.forEach((column) => {
    if (column.filterable) {
      const uniqueValues = Array.from(new Set(data.map((row) => row[column.key])));

      if (uniqueValues.length > 1 && uniqueValues.length <= 20) {
        generatedFilters.push({
          key: column.key,
          label: column.label,
          type: 'select',
          options: uniqueValues.map((value) => ({
            label: String(value),
            value: value,
          })),
        });
      }
    }
  });
  return [...filters, ...generatedFilters];
}, [data, columns, filters]);
```

### 3. **useTableData.ts** (Data Processing Engine)

**Purpose**: Core data processing logic with performance optimizations

**Processing Pipeline**:

1. **Search Filtering** → Regex-based search across searchable columns
2. **Column Filtering** → Type-aware filtering (text, date, multiselect)
3. **Sorting** → Type-optimized sorting (string, number, date)
4. **Pagination** → Slice data based on page and size

**Performance Optimizations**:

```tsx
// Optimized search with regex caching
const createSearchRegex = (searchTerm: string) => {
  try {
    return new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  } catch {
    return new RegExp(searchTerm, 'i');
  }
};

// Type-aware sorting
if (isNumeric && typeof aValue === 'number' && typeof bValue === 'number') {
  comparison = aValue - bValue;
} else if (isDate && aValue instanceof Date && bValue instanceof Date) {
  comparison = aValue.getTime() - bValue.getTime();
} else {
  comparison = String(aValue).localeCompare(String(bValue));
}
```

### 4. **VirtualizedTable.tsx** (Performance Component)

**Purpose**: Handle large datasets with virtual scrolling

**Virtualization Logic**:

```tsx
const itemHeight = rowHeight || 65;
const containerHeight = height || 600;
const visibleCount = Math.ceil(containerHeight / itemHeight) + bufferSize;

const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferSize);
const endIndex = Math.min(data.length, startIndex + visibleCount);

const visibleItems = data.slice(startIndex, endIndex);
```

**Performance Features**:

- Only renders visible rows + buffer
- Maintains scroll position during updates
- Hardware-accelerated scrolling
- Memory-efficient for millions of rows

### 5. **BulkOperations.tsx** (Bulk Actions Manager)

**Purpose**: Handle bulk operations and updates with confirmations

**Operation Types**:

```tsx
// Manual bulk operations (delete, approve, etc.)
interface BulkOperation {
  id: string;
  label: string;
  icon?: ReactNode;
  action: (selectedRows: any[]) => Promise<void> | void;
  confirmMessage?: string;
}

// Column-based bulk updates
interface BulkUpdateOperation {
  columnKey: string;
  label: string;
  options: { label: string; value: any; icon?: ReactNode }[];
  onUpdate: (selectedRows: any[], newValue: any) => Promise<void> | void;
}
```

### 6. **TableCell.tsx** (Cell Rendering Engine)

**Purpose**: Handle different column types and rendering

**Column Type Support**:

```tsx
switch (column.type) {
  case 'link':
    return (
      <a href={linkUrl} target={column.linkTarget}>
        {value}
      </a>
    );
  case 'button':
    return <Button onClick={handleButtonClick}>{value}</Button>;
  case 'badge':
    return <Badge variant={column.badgeVariant}>{value}</Badge>;
  case 'avatar':
    return <Avatar src={value} alt={row.name} />;
  case 'date':
    return formatDate(value);
  case 'currency':
    return formatCurrency(value);
  default:
    return <span>{value}</span>;
}
```

### 7. **exportUtils.ts** (Export Engine)

**Purpose**: Handle data export in multiple formats

**Export Formats**:

- **CSV** → RFC 4180 compliant with proper escaping
- **Excel** → XML format for broad compatibility
- **XLSX** → Binary format (if library available)
- **JSON** → Structured export with column mapping
- **PDF** → HTML table converted for printing

**Template Generation**:

```tsx
export const generateImportTemplate = (columns: TableColumn[], format: 'csv' | 'xlsx' = 'xlsx') => {
  const templateColumns = columns.filter((col) => col.editable !== false);
  const sampleData = [{}];

  templateColumns.forEach((col) => {
    sampleData[0][col.key] = getSampleValue(col);
  });

  return exportData(format, sampleData, templateColumns, `import_template`);
};
```

## 🎛️ State Management Architecture

### Global State (DataTable.tsx):

```tsx
// Selection State
const [selectedRows, setSelectedRows] = useState<any[]>([]);

// Pagination State
const [currentPage, setCurrentPage] = useState(1);
const [pageSize, setPageSize] = useState(itemsPerPage);

// Filter State
const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});

// Sort State
const [sortConfig, setSortConfig] = useState<SortConfig | null>();

// View State
const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
const [visibleColumns, setVisibleColumns] = useState<string[]>();
```

### Local State (Sub-components):

- **TableToolbar** → Filter panel open/closed
- **TableSearch** → Current search term
- **BulkOperations** → Confirmation dialog state
- **TableImport** → Upload modal state

### Performance State:

```tsx
// Memoized processed data
const { processedData, totalItems, totalPages } = useTableData({
  data,
  columns,
  searchTerm,
  sortConfig,
  filters,
  currentPage,
  itemsPerPage,
});

// Virtualization decision
const shouldUseVirtualization = useMemo(() => data.length > 1000, [data.length]);
```

## 🔄 Event Flow & Communication

### Parent → DataTable:

```tsx
// Data updates
data = { questions };
loading = { isLoading };
error = { errorMessage };

// Callbacks
onSelectionChange = { handleSelectionChange };
onRowClick = { handleRowClick };
onRefresh = { fetchQuestions };
onSort = { handleSort };
onFilter = { handleFilter };
```

### DataTable → Sub-components:

```tsx
// State delegation
<TableToolbar
  activeFilters={activeFilters}
  onFilterChange={handleFilter}
  visibleColumns={visibleColumns}
  onColumnVisibilityChange={handleColumnVisibilityChange}
/>

<TableHeader
  sortConfig={sortConfig}
  onSort={handleSort}
  selectedRows={selectedRows}
  onSelectAll={handleSelectAll}
/>
```

### Sub-component → DataTable:

```tsx
// Event bubbling
const handleSort = useCallback(
  (key: string) => {
    const newSortConfig = { key, direction: 'asc' };
    setSortConfig(newSortConfig);
    onSort?.(newSortConfig); // Notify parent
  },
  [sortConfig, onSort],
);
```

## ⚡ Performance Architecture

### 1. **React Optimizations**:

```tsx
// Memoized components
export default React.memo(DataTable, (prevProps, nextProps) => {
  return (
    prevProps.data === nextProps.data &&
    prevProps.loading === nextProps.loading &&
    JSON.stringify(prevProps.columns) === JSON.stringify(nextProps.columns)
  );
});

// Memoized calculations
const filteredColumns = useMemo(
  () => columns.filter((col) => visibleColumns.includes(col.key)),
  [columns, visibleColumns],
);
```

### 2. **Algorithmic Optimizations**:

```tsx
// Debounced search
const { debouncedSearchTerm } = useDebouncedSearch('', 300);

// Efficient filtering with early returns
processedData = processedData.filter((row) => {
  for (const [key, value] of filterEntries) {
    if (value !== null && value !== undefined && value !== '') {
      // Early return on first mismatch
      if (!matchesFilter(row[key], value)) return false;
    }
  }
  return true;
});
```

### 3. **Memory Management**:

```tsx
// Avoid array spreading for large datasets
let processedData = data; // Reference, not copy

// Virtualization for memory efficiency
const visibleItems = data.slice(startIndex, endIndex);
```

## 🎨 Styling Architecture

### CSS Organization:

```css
/* Component base styles */
.data-table {
}

/* Layout styles */
.data-table__container {
}
.data-table__table {
}

/* State styles */
.data-table__table--striped {
}
.data-table__table--hover {
}

/* Performance styles */
.data-table__virtualized {
}
.data-table__performance-indicator {
}
```

### Responsive Design:

```css
/* Mobile-first approach */
.data-table__toolbar {
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 1024px) {
  .data-table__toolbar {
    flex-direction: row;
    justify-content: space-between;
  }
}
```

## 🔧 Extension Points

### 1. **Custom Cell Renderers**:

```tsx
{
  key: "custom",
  label: "Custom",
  render: (value, row, index) => <CustomComponent {...props} />
}
```

### 2. **Custom Actions**:

```tsx
{
  label: "Custom Action",
  icon: <CustomIcon />,
  onClick: (row, index) => customHandler(row),
  condition: (row) => customCondition(row)
}
```

### 3. **Custom Filters**:

```tsx
{
  key: "custom",
  label: "Custom Filter",
  type: "custom",
  render: () => <CustomFilterComponent />
}
```

This architecture provides a scalable, maintainable, and performant foundation for enterprise-grade data management while remaining flexible for customization and extension.
