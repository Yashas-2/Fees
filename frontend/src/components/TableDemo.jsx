import React, { useState, useMemo } from 'react';
import ProductionTable from './ui/production-table/ProductionTable';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, Clock, AlertTriangle, Edit, Trash, Eye, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';

const TableDemo = () => {
  const [data, setData] = useState([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'Admin',
      status: 'Active',
      lastLogin: '2023-10-25T10:30:00',
      amount: 1200.50,
      avatar: 'https://github.com/shadcn.png',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'User',
      status: 'Inactive',
      lastLogin: '2023-10-24T14:20:00',
      amount: 850.00,
      avatar: 'https://github.com/shadcn.png',
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      role: 'Editor',
      status: 'Pending',
      lastLogin: '2023-10-23T09:15:00',
      amount: 2100.75,
    },
    {
      id: '4',
      name: 'Alice Brown',
      email: 'alice.brown@example.com',
      role: 'User',
      status: 'Active',
      lastLogin: '2023-10-22T16:45:00',
      amount: 950.25,
    },
    {
      id: '5',
      name: 'Charlie Wilson',
      email: 'charlie.wilson@example.com',
      role: 'Admin',
      status: 'Active',
      lastLogin: '2023-10-21T11:00:00',
      amount: 3500.00,
    },
  ]);

  const columns = useMemo(() => [
    {
      key: 'name',
      label: 'User',
      sortable: true,
      searchable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
            {row.avatar ? (
              <img src={row.avatar} alt={value} className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm font-medium text-gray-600">{value.charAt(0)}</span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-gray-900 dark:text-gray-100">{value}</span>
            <span className="text-xs text-gray-500">{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      filterable: true,
      type: 'badge',
      getBadgeVariant: (value) => {
        switch (value) {
          case 'Admin': return 'default'; // primary
          case 'Editor': return 'secondary';
          default: return 'outline';
        }
      },
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      filterable: true,
      render: (value) => {
        switch (value) {
          case 'Active':
            return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200"><CheckCircle className="w-3 h-3 mr-1" /> Active</Badge>;
          case 'Inactive':
            return <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200"><XCircle className="w-3 h-3 mr-1" /> Inactive</Badge>;
          case 'Pending':
            return <Badge variant="outline" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-yellow-200"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
          default:
            return <Badge variant="outline">{value}</Badge>;
        }
      },
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      sortable: true,
      type: 'datetime',
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      type: 'currency',
      align: 'right',
    },
  ], []);

  const actions = [
    {
      label: 'View',
      icon: <Eye className="h-4 w-4" />,
      onClick: (row) => toast.info(`Viewing ${row.name}`),
    },
    {
      label: 'Edit',
      icon: <Edit className="h-4 w-4" />,
      onClick: (row) => toast.info(`Editing ${row.name}`),
    },
    {
      label: 'Delete',
      icon: <Trash className="h-4 w-4" />,
      variant: 'destructive',
      onClick: (row) => {
        if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
          setData(prev => prev.filter(item => item.id !== row.id));
          toast.success(`${row.name} deleted`);
        }
      },
    },
  ];

  const filters = [
    {
      key: 'role',
      label: 'Role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'Admin' },
        { label: 'Editor', value: 'Editor' },
        { label: 'User', value: 'User' },
      ],
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' },
        { label: 'Pending', value: 'Pending' },
      ],
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50/50 min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage users, roles, and permissions.</p>
        </div>
        <Button onClick={() => toast.success('Add User clicked')}>Add User</Button>
      </div>

      <ProductionTable
        title="All Users"
        subtitle="A list of all users in your organization"
        data={data}
        columns={columns}
        actions={actions}
        filters={filters}
        searchable={true}
        pagination={true}
        itemsPerPage={5}
        selectable={true}
        onSelectionChange={(selected) => console.log('Selected rows:', selected)}
        exportable={true}
        onExport={(format) => toast.success(`Exporting as ${format}`)}
        onRefresh={() => {
          toast.promise(new Promise(resolve => setTimeout(resolve, 1000)), {
            loading: 'Refreshing...',
            success: 'Refreshed successfully',
            error: 'Failed to refresh',
          });
        }}
      />
    </div>
  );
};

export default TableDemo;
