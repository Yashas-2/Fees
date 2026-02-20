import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import DataTable from '../DataTable';
import { TableColumn, TableAction } from '../types';

const BasicExample: React.FC = () => {
  // Sample data
  const sampleData = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'Active',
      createdAt: new Date('2024-01-15'),
      isVerified: true,
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      status: 'Inactive',
      createdAt: new Date('2024-01-10'),
      isVerified: false,
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'Moderator',
      status: 'Active',
      createdAt: new Date('2024-01-20'),
      isVerified: true,
    },
  ];

  // Define columns
  const columns: TableColumn[] = [
    {
      key: 'id',
      label: 'ID',
      width: '80px',
      align: 'center',
    },
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      searchable: true,
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      searchable: true,
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      filterable: true,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (value) => value.toLocaleDateString(),
    },
    {
      key: 'isVerified',
      label: 'Verified',
      align: 'center',
    },
  ];

  // Define actions
  const actions: TableAction[] = [
    {
      label: 'View',
      icon: <Eye className="h-4 w-4" />,
      onClick: (row) => console.log('View:', row),
      variant: 'outline',
    },
    {
      label: 'Edit',
      icon: <Edit className="h-4 w-4" />,
      onClick: (row) => console.log('Edit:', row),
      variant: 'default',
    },
    {
      label: 'Delete',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (row) => console.log('Delete:', row),
      variant: 'destructive',
      condition: (row) => row.role !== 'Admin',
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">DataTable Basic Example</h2>

      <DataTable
        title="Users Management"
        subtitle="Manage your application users"
        data={sampleData}
        columns={columns}
        actions={actions}
        searchable={true}
        sortable={true}
        pagination={true}
        selectable={true}
        exportable={true}
        itemsPerPage={5}
        
        onRowClick={(row) => console.log("Row clicked:", row)}
        onSelectionChange={(selected) =>
          console.log("Selection changed:", selected)
        }
      />
    </div>
  );
};

export default BasicExample;
