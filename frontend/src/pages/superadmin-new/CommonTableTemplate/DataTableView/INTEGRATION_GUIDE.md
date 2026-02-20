# DataTableView - Integration Guide & Call Flow

## 🔍 Where DataTableView is Called From

### Current Implementation Flow:

```
📱 User Navigation
   ↓
🔗 URL: /test-management/question-bank
   ↓
📁 App.tsx (Main Router)
   ↓
📁 TestManagement.tsx (Route Handler)
   ↓
📁 QuestionBank.tsx ← **DataTable Called Here**
   ↓
📊 DataTableView Component
```

## 🗺️ Complete Integration Path

### 1. **Sidebar Navigation** (`client/components/Sidebar.tsx`)

```tsx
// Lines 438-449
{
  id: "test-management",
  label: "Test Management",
  path: "/test-management",
  icon: BookOpen,
  submenu: [
    {
      label: "Question Bank",
      path: "/test-management/question-bank",  // ← Target URL
      icon: Database,
    },
    // ... other menu items
  ]
}
```

### 2. **Main App Router** (`client/App.tsx`)

```tsx
// Lines 1012-1041 - Catch-all route for test management
<Route
  path="/test-management/*"
  element={
    <ProtectedRoute requiredRole="admin">
      <TestManagement />
    </ProtectedRoute>
  }
/>
```

### 3. **TestManagement Router** (`client/pages/admin/TestManagement/TestManagement.tsx`)

```tsx
// Import the QuestionBank component
import QuestionBank from './components/QuestionBank/QuestionBank';

// Path mapping configuration
const pathToTabMap: { [key: string]: string } = {
  '/test-management': 'question-bank',
  '/test-management/question-bank': 'question-bank', // ← Maps to component
  // ... other paths
};

// Tab configuration
const tabs = [
  {
    id: 'question-bank',
    label: 'Question Bank',
    icon: BookOpen,
    component: QuestionBank, // ← Component reference
    description: 'Manage questions database',
    path: '/test-management/question-bank',
  },
  // ... other tabs
];

// Rendering logic
const isQuestionBankOnly = location.pathname === '/test-management/question-bank';

return (
  <div className="flex h-full">
    {/* Direct Question Bank Component - show only when on question bank route */}
    {isQuestionBankOnly && (
      <div className="flex-1 overflow-hidden">
        <QuestionBank /> {/* ← Component rendered here */}
      </div>
    )}
  </div>
);
```

### 4. **QuestionBank Component** (`client/pages/admin/TestManagement/components/QuestionBank/QuestionBank.tsx`)

```tsx
// Import DataTable
import { DataTable } from '../../../../../components/shared/DataTableView';

// Component implementation
const QuestionBank: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);

  // ... component logic

  return (
    <div className="h-full">
      {/* DataTable Implementation */}
      {viewMode === 'table' ? (
        <DataTable // ← **DataTable Called Here**
          data={questions} // ← Data passed from QuestionBank
          columns={columns} // ← Column config from QuestionBank
          actions={actions} // ← Actions from QuestionBank
          // Full configuration
          title="Questions Management"
          subtitle={`Manage all ${questions.length} questions in your bank`}
          searchable={true}
          filterable={true}
          selectable={true}
          exportable={true}
          bulkOperations={bulkOperations}
          bulkUpdates={bulkUpdates}
          // Callbacks back to QuestionBank
          onSelectionChange={handleSelectionChange}
          onRowClick={handleRowClick}
          onRefresh={fetchQuestions}

          // ... all other props
        />
      ) : (
        <CardView /> // Alternative view mode
      )}
    </div>
  );
};
```

## 🔄 Data Flow Architecture

### From Parent to DataTable:

```tsx
// QuestionBank.tsx manages the data
const [questions, setQuestions] = useState<Question[]>([]);
const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
const [loading, setLoading] = useState(false);

// Data flows down to DataTable
<DataTable
  data={questions} // ← State from parent
  loading={loading} // ← Loading state from parent
  onSelectionChange={handleSelectionChange} // ← Callback to parent
  onRefresh={fetchQuestions} // ← Refresh handler in parent
/>;
```

### From DataTable back to Parent:

```tsx
// Callbacks flow back up to QuestionBank
const handleSelectionChange = (selected: Question[]) => {
  //console('Selection changed:', selected.length, 'items selected');
  setSelectedQuestions(selected); // ← Updates parent state
};

const fetchQuestions = async () => {
  setLoading(true); // ← Updates parent loading state
  try {
    loadDummyData(); // ← Fetches new data
  } finally {
    setLoading(false); // ← Updates parent loading state
  }
};
```

## 🏗️ Integration Patterns

### Pattern 1: **Self-Contained Data Management**

```tsx
// QuestionBank manages its own data
const QuestionBank = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const result = await api.getQuestions();
    setData(result);
    setLoading(false);
  };

  return (
    <DataTable
      data={data}
      loading={loading}
      onRefresh={fetchData}
      // ... other props
    />
  );
};
```

### Pattern 2: **Shared State Management**

```tsx
// Parent component manages shared state
const TestManagement = () => {
  const [questions, setQuestions] = useState([]);
  const [users, setUsers] = useState([]);

  return (
    <Tabs>
      <TabPanel>
        <QuestionBank data={questions} onDataChange={setQuestions} />
      </TabPanel>
      <TabPanel>
        <UserManagement data={users} onDataChange={setUsers} />
      </TabPanel>
    </Tabs>
  );
};
```

### Pattern 3: **API Integration**

```tsx
// DataTable with direct API integration
const ProductsTable = () => {
  return (
    <DataTable
      apiConfig={{
        baseUrl: '/api/v1',
        endpoints: {
          fetch: '/products',
          create: '/products',
          update: '/products/{id}',
          delete: '/products/{id}',
        },
      }}
      autoFetch={true} // Auto-fetch on mount
      columns={columns}
    />
  );
};
```

## 🔌 Integration Points

### 1. **Route Integration**

```tsx
// Direct route to component with DataTable
<Route path="/admin/questions" element={<QuestionBankPage />} />;

const QuestionBankPage = () => (
  <AdminLayout>
    <DataTable {...questionTableProps} />
  </AdminLayout>
);
```

### 2. **Modal Integration**

```tsx
// DataTable inside modal
const UserSelectionModal = ({ isOpen, onClose, onSelect }) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <DataTable
      data={users}
      columns={userColumns}
      selectable={true}
      pagination={false}
      onSelectionChange={onSelect}
      className="modal-table"
    />
  </Modal>
);
```

### 3. **Dashboard Integration**

```tsx
// DataTable as dashboard widget
const DashboardWidget = () => (
  <Card>
    <CardHeader>
      <CardTitle>Recent Activities</CardTitle>
    </CardHeader>
    <CardContent>
      <DataTable
        data={recentActivities}
        columns={activityColumns}
        pagination={false}
        searchable={false}
        itemsPerPage={5}
        compactView={true}
      />
    </CardContent>
  </Card>
);
```

### 4. **Nested Component Integration**

```tsx
// DataTable within tabs or accordion
const ManagementTabs = () => (
  <Tabs defaultValue="questions">
    <TabsList>
      <TabsTrigger value="questions">Questions</TabsTrigger>
      <TabsTrigger value="users">Users</TabsTrigger>
    </TabsList>

    <TabsContent value="questions">
      <DataTable {...questionProps} />
    </TabsContent>

    <TabsContent value="users">
      <DataTable {...userProps} />
    </TabsContent>
  </Tabs>
);
```

## 📊 Common Integration Scenarios

### Scenario 1: **Admin Management Page**

```tsx
// Full-featured admin table
const AdminQuestionBank = () => {
  return (
    <DataTable
      data={questions}
      columns={adminColumns}
      actions={adminActions}
      bulkOperations={adminBulkOps}
      exportable={true}
      importable={true}
      selectable={true}
      inlineEditing={true}
      onRefresh={refreshData}
    />
  );
};
```

### Scenario 2: **Public Data Display**

```tsx
// Read-only public table
const PublicQuestionBrowser = () => {
  return (
    <DataTable
      data={publicQuestions}
      columns={publicColumns}
      searchable={true}
      filterable={true}
      exportable={false}
      selectable={false}
      pagination={true}
      striped={true}
    />
  );
};
```

### Scenario 3: **Selection Interface**

```tsx
// Selection-focused table
const QuestionSelector = ({ onQuestionSelect }) => {
  return (
    <DataTable
      data={availableQuestions}
      columns={selectorColumns}
      selectable={true}
      pagination={true}
      searchable={true}
      onSelectionChange={onQuestionSelect}
      bulkOperations={[]}
      exportable={false}
    />
  );
};
```

### Scenario 4: **Embedded Widget**

```tsx
// Compact embedded table
const RecentQuestionsWidget = () => {
  return (
    <DataTable
      data={recentQuestions}
      columns={widgetColumns}
      pagination={false}
      searchable={false}
      itemsPerPage={5}
      compactView={true}
      title="Recent Questions"
      actions={[]}
    />
  );
};
```

## 🛠️ Integration Best Practices

### 1. **State Management**

- Keep data state in the parent component
- Use DataTable as a pure presentation component
- Handle all data mutations in parent

### 2. **Event Handling**

- Define all handlers in parent component
- Pass handlers as props to DataTable
- Maintain unidirectional data flow

### 3. **Configuration**

- Create reusable column configurations
- Define action sets for different contexts
- Use environment-specific configurations

### 4. **Performance**

- Use `defaultVisibleColumns` for large column sets
- Enable virtualization for large datasets
- Implement proper loading states

### 5. **Error Handling**

- Implement error boundaries around DataTable
- Provide meaningful error messages
- Handle network failures gracefully

## 🔄 Migration from Existing Tables

### Step 1: **Identify Current Implementation**

```tsx
// Old table implementation
const OldTable = () => (
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      {data.map((row) => (
        <tr key={row.id}>
          <td>{row.name}</td>
          <td>{row.email}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
```

### Step 2: **Convert to DataTable**

```tsx
// New DataTable implementation
const NewTable = () => {
  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', searchable: true },
  ];

  return (
    <DataTable data={data} columns={columns} searchable={true} sortable={true} pagination={true} />
  );
};
```

### Step 3: **Add Enhanced Features**

```tsx
// Enhanced DataTable with full features
const EnhancedTable = () => (
  <DataTable
    data={data}
    columns={columns}
    actions={actions}
    bulkOperations={bulkOps}
    exportable={true}
    selectable={true}
    filterable={true}
    onRefresh={refreshData}
  />
);
```

This integration guide shows exactly how the DataTableView component is called and integrated throughout the application, providing clear patterns for implementation in any context.
