# Complete DataTable Template Guide

## 🎯 **Overview**

The DataTable is now a complete, self-contained template that handles all data management, APIs, navigation, and UI interactions. You just need to pass configuration and data as props.

## 🚀 **Quick Start**

```tsx
import { DataTable } from './components/shared/DataTableView';
import { useNavigate } from 'react-router-dom';

const MyComponent = () => {
  const navigate = useNavigate();

  return (
    <DataTable
      data={myData}
      columns={columns}
      title="My Data"
      selectable={true}
      navigate={navigate}
      // All features work automatically!
    />
  );
};
```

## 📊 **Column Types & Features**

### **1. Text Columns (Default)**

```tsx
{
  key: "name",
  label: "Name",
  type: "text", // or omit for default
  searchable: true,
  editable: true
}
```

### **2. Link Columns**

```tsx
{
  key: "title",
  label: "Title",
  type: "link",
  linkUrl: "https://example.com", // External link
  linkTarget: "_blank"
}

// OR for navigation
{
  key: "title",
  label: "Title",
  type: "link",
  navigateTo: (row) => `/edit/${row.id}` // Internal navigation
}
```

### **3. Button Columns**

```tsx
{
  key: "action",
  label: "Action",
  type: "button",
  buttonVariant: "outline",
  buttonIcon: <Edit className="h-4 w-4" />,
  onButtonClick: (row, index) => {
    //console('Button clicked for row:', row);
  }
}
```

### **4. Badge Columns**

```tsx
{
  key: "status",
  label: "Status",
  type: "badge",
  badgeVariant: "default",
  badgeColorMap: {
    "Active": "bg-green-100 text-green-800",
    "Inactive": "bg-red-100 text-red-800"
  }
}
```

### **5. Avatar Columns**

```tsx
{
  key: "avatar",
  label: "Avatar",
  type: "avatar"
  // Value should be image URL or name
}
```

### **6. Date Columns**

```tsx
{
  key: "createdAt",
  label: "Created",
  type: "date"
  // Automatically formats dates
}
```

### **7. Currency Columns**

```tsx
{
  key: "price",
  label: "Price",
  type: "currency"
  // Formats as $1,234.56
}
```

## 🔧 **Multi-Select & Bulk Operations**

### **Selection Configuration**

```tsx
<DataTable
  data={data}
  columns={columns}
  selectable={true}
  onSelectionChange={(selected) => {
    //console('Selected items:', selected);
  }}
/>
```

### **Bulk Operations**

```tsx
const bulkOperations = [
  {
    id: 'approve',
    label: 'Approve Selected',
    icon: <Check className="h-4 w-4" />,
    variant: 'default',
    confirmTitle: 'Approve Items',
    confirmMessage: 'Approve selected items?',
    action: async (selectedRows) => {
      // API call to approve items
      await approveItems(selectedRows.map((row) => row.id));
    },
  },
  {
    id: 'delete',
    label: 'Delete Selected',
    icon: <Trash2 className="h-4 w-4" />,
    variant: 'destructive',
    confirmMessage: 'Delete selected items?',
    action: async (selectedRows) => {
      // API call to delete items
    },
  },
];

<DataTable
  bulkOperations={bulkOperations}
  // ... other props
/>;
```

### **Bulk Updates (Dropdown-based)**

```tsx
const bulkUpdates = [
  {
    columnKey: 'status',
    label: 'Update Status',
    options: [
      { label: 'Active', value: 'active', icon: <Check /> },
      { label: 'Inactive', value: 'inactive', icon: <X /> },
    ],
    onUpdate: async (selectedRows, newValue) => {
      // API call to update status
      await updateItemsStatus(
        selectedRows.map((r) => r.id),
        newValue,
      );
    },
  },
];

<DataTable
  bulkUpdates={bulkUpdates}
  // ... other props
/>;
```

## 🌐 **Navigation & Links**

### **Navigation Setup**

```tsx
import { useNavigate } from 'react-router-dom';

const MyComponent = () => {
  const navigate = useNavigate();

  const columns = [
    {
      key: 'name',
      label: 'Name',
      type: 'link',
      navigateTo: (row) => `/items/${row.id}`, // Uses React Router
    },
    {
      key: 'website',
      label: 'Website',
      type: 'link',
      linkUrl: (row) => row.websiteUrl, // External link
      linkTarget: '_blank',
    },
  ];

  return (
    <DataTable
      columns={columns}
      navigate={navigate} // Pass navigate function
      // ... other props
    />
  );
};
```

## 📱 **Complete Example**

```tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from './components/shared/DataTableView';
import { Edit, Eye, Trash2, Check, Ban } from 'lucide-react';

const ProductManager = () => {
  const navigate = useNavigate();

  // Sample data
  const products = [
    {
      id: 'p1',
      name: 'Product 1',
      price: 29.99,
      status: 'active',
      createdAt: '2024-01-15',
      category: 'Electronics',
    },
    // ... more products
  ];

  // Column configuration
  const columns = [
    {
      key: 'name',
      label: 'Product Name',
      type: 'link',
      navigateTo: (row) => `/products/${row.id}`,
      searchable: true,
      width: '250px',
    },
    {
      key: 'price',
      label: 'Price',
      type: 'currency',
      align: 'right',
      editable: true,
      editType: 'number',
    },
    {
      key: 'status',
      label: 'Status',
      type: 'badge',
      filterable: true,
      editable: true,
      editType: 'select',
      editOptions: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
      badgeColorMap: {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-red-100 text-red-800',
      },
    },
    {
      key: 'category',
      label: 'Category',
      type: 'badge',
      filterable: true,
    },
    {
      key: 'createdAt',
      label: 'Created',
      type: 'date',
      sortable: true,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-1">
          <button
            onClick={() => navigate(`/products/${row.id}/edit`)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate(`/products/${row.id}`)}
            className="p-1 text-green-600 hover:bg-green-50 rounded"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  // Bulk operations
  const bulkOperations = [
    {
      id: 'activate',
      label: 'Activate Selected',
      icon: <Check className="h-4 w-4" />,
      action: async (rows) => {
        await updateProductsStatus(
          rows.map((r) => r.id),
          'active',
        );
      },
    },
    {
      id: 'deactivate',
      label: 'Deactivate Selected',
      icon: <Ban className="h-4 w-4" />,
      action: async (rows) => {
        await updateProductsStatus(
          rows.map((r) => r.id),
          'inactive',
        );
      },
    },
    {
      id: 'delete',
      label: 'Delete Selected',
      icon: <Trash2 className="h-4 w-4" />,
      variant: 'destructive',
      confirmMessage: 'Delete selected products?',
      action: async (rows) => {
        await deleteProducts(rows.map((r) => r.id));
      },
    },
  ];

  // Bulk updates
  const bulkUpdates = [
    {
      columnKey: 'status',
      label: 'Update Status',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
      onUpdate: async (rows, value) => {
        await updateProductsStatus(
          rows.map((r) => r.id),
          value,
        );
      },
    },
    {
      columnKey: 'category',
      label: 'Update Category',
      options: [
        { label: 'Electronics', value: 'electronics' },
        { label: 'Clothing', value: 'clothing' },
        { label: 'Books', value: 'books' },
      ],
      onUpdate: async (rows, value) => {
        await updateProductsCategory(
          rows.map((r) => r.id),
          value,
        );
      },
    },
  ];

  return (
    <div className="p-6">
      <DataTable
        // Data
        data={products}
        columns={columns}
        // Basic info
        title="Product Management"
        subtitle="Manage all products with advanced features"
        // Selection & bulk operations
        selectable={true}
        bulkOperations={bulkOperations}
        bulkUpdates={bulkUpdates}
        // Search & filter
        searchable={true}
        searchPlaceholder="Search products..."
        filterable={true}
        // Pagination
        pagination={true}
        itemsPerPage={25}
        pageSizeOptions={[10, 25, 50, 100]}
        // Export/Import
        exportable={true}
        exportFormats={['csv', 'xlsx', 'pdf']}
        importable={true}
        // Styling
        striped={true}
        hover={true}
        // Enhanced features
        expandable={true}
        expandComponent={(row) => (
          <div className="p-4 bg-gray-50">
            <h4 className="font-bold mb-2">Product Details</h4>
            <p>Additional product information here...</p>
          </div>
        )}
        // Performance
        virtualizationThreshold={1000}
        // Callbacks
        onSelectionChange={(selected) => {
          //console('Selected products:', selected);
        }}
        onRowClick={(row) => {
          navigate(`/products/${row.id}`);
        }}
        onRefresh={() => {
          // Refresh data
          fetchProducts();
        }}
        // Navigation
        navigate={navigate}
        // Default columns
        defaultVisibleColumns={['name', 'price', 'status', 'category', 'createdAt', 'actions']}
      />
    </div>
  );
};

export default ProductManager;
```

## 🎨 **Styling & Customization**

### **Badge Colors**

```tsx
badgeColorMap: {
  "success": "bg-green-100 text-green-800 border-green-200",
  "warning": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "danger": "bg-red-100 text-red-800 border-red-200",
  "info": "bg-blue-100 text-blue-800 border-blue-200"
}
```

### **Button Variants**

- `default` - Blue button
- `destructive` - Red button
- `outline` - Outlined button
- `secondary` - Gray button
- `ghost` - Transparent button
- `link` - Link-style button

## 🔄 **Refresh Functionality**

The refresh button automatically appears in the toolbar when you provide an `onRefresh` callback:

```tsx
<DataTable
  onRefresh={() => {
    // Reload your data
    fetchData();
  }}
  // ... other props
/>
```

##  **Multi-Select Fixed**

The multi-select issue has been resolved with improved row identification:

- Supports rows with `id`, `key`, or generates unique identifiers
- Proper selection state management
- No more deselection when selecting other rows

## 📋 **Props Summary**

| Prop                    | Type                    | Description             |
| ----------------------- | ----------------------- | ----------------------- |
| `data`                  | `any[]`                 | Array of data objects   |
| `columns`               | `TableColumn[]`         | Column configuration    |
| `title`                 | `string`                | Table title             |
| `subtitle`              | `string`                | Table subtitle          |
| `selectable`            | `boolean`               | Enable row selection    |
| `bulkOperations`        | `BulkOperation[]`       | Bulk action buttons     |
| `bulkUpdates`           | `BulkUpdateOperation[]` | Bulk update dropdowns   |
| `searchable`            | `boolean`               | Enable search           |
| `filterable`            | `boolean`               | Enable filtering        |
| `exportable`            | `boolean`               | Enable export           |
| `importable`            | `boolean`               | Enable import           |
| `navigate`              | `function`              | Navigation function     |
| `onRefresh`             | `function`              | Refresh callback        |
| `defaultVisibleColumns` | `string[]`              | Default visible columns |

This template now handles everything internally - just pass your data and configuration!
