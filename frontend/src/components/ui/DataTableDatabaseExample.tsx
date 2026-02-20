/**
 * Database-Driven DataTable Example
 * Purpose: Demonstrates configurable cell types and database schema integration
 */

import React, { useState } from 'react';
import DataTable, { ColumnConfig, DatabaseSchema, CellConfig } from './DataTable';
import { Badge } from './badge';
import {
  User,
  Mail,
  Phone,
  Globe,
  Calendar,
  Star,
  Activity,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';

interface UserData {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  role: 'admin' | 'user' | 'moderator';
  avatar: string;
  joinDate: string;
  lastLogin: string;
  isVerified: boolean;
  credits: number;
  progress: number;
  rating: number;
  preferences: object;
  website?: string;
}

interface DatabaseDrivenTableProps {
  userData: UserData[];
  onUserUpdate?: (userId: number, field: string, value: any) => void;
}

const DatabaseDrivenTable: React.FC<DatabaseDrivenTableProps> = ({ userData, onUserUpdate }) => {
  const [data, setData] = useState(userData);

  // Database schema definition
  const databaseSchema: DatabaseSchema = {
    tableName: 'users',
    columns: [
      { name: 'id', type: 'number', primaryKey: true },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      {
        name: 'status',
        type: 'enum',
        enumValues: ['active', 'inactive', 'pending'],
      },
      {
        name: 'role',
        type: 'enum',
        enumValues: ['admin', 'user', 'moderator'],
      },
      { name: 'avatar', type: 'string' },
      { name: 'joinDate', type: 'date' },
      { name: 'lastLogin', type: 'date' },
      { name: 'isVerified', type: 'boolean' },
      { name: 'credits', type: 'number' },
      { name: 'progress', type: 'number' },
      { name: 'rating', type: 'number' },
      { name: 'preferences', type: 'json' },
      { name: 'website', type: 'string', nullable: true },
    ],
  };

  // Custom column configurations with different cell types
  const customColumns: ColumnConfig[] = [
    {
      key: 'avatar',
      label: 'Avatar',
      cellType: 'image',
      cellConfig: {
        imageWidth: '40',
        imageHeight: '40',
        imageAlt: (value) => `Avatar for user`,
        imageFallback: <User className="h-6 w-6 text-gray-400" />,
      },
      hideOnMobile: true,
      sortable: false,
    },
    {
      key: 'name',
      label: 'User Name',
      cellType: 'text',
      cellConfig: {
        className: 'font-semibold text-gray-900',
      },
      editable: true,
      editType: 'text',
    },
    {
      key: 'email',
      label: 'Email',
      cellType: 'link',
      cellConfig: {
        linkHref: (value) => `mailto:${value}`,
        prefix: '',
        suffix: '',
      },
      hideOnMobile: true,
    },
    {
      key: 'status',
      label: 'Status',
      cellType: 'badge',
      cellConfig: {
        badgeVariant: 'default',
        badgeColorMap: {
          active: 'bg-green-100 text-green-800',
          inactive: 'bg-red-100 text-red-800',
          pending: 'bg-yellow-100 text-yellow-800',
        },
      },
      editable: true,
      editType: 'select',
      editOptions: [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
        { value: 'pending', label: 'Pending' },
      ],
    },
    {
      key: 'role',
      label: 'Role',
      cellType: 'dropdown',
      cellConfig: {
        dropdownOptions: [
          {
            value: 'admin',
            label: 'Administrator',
            icon: <User className="h-4 w-4" />,
          },
          {
            value: 'moderator',
            label: 'Moderator',
            icon: <Activity className="h-4 w-4" />,
          },
          { value: 'user', label: 'User', icon: <Mail className="h-4 w-4" /> },
        ],
        onDropdownChange: (value, item, index) => {
          onUserUpdate?.(item.id, 'role', value);
          const newData = [...data];
          newData[index] = { ...newData[index], role: value as any };
          setData(newData);
        },
      },
      hideOnMobile: true,
    },
    {
      key: 'isVerified',
      label: 'Verified',
      cellType: 'toggle',
      cellConfig: {
        onToggleChange: (checked, item, index) => {
          onUserUpdate?.(item.id, 'isVerified', checked);
          const newData = [...data];
          newData[index] = { ...newData[index], isVerified: checked };
          setData(newData);
        },
      },
    },
    {
      key: 'credits',
      label: 'Credits',
      cellType: 'currency',
      cellConfig: {
        currencyCode: 'USD',
        currencyLocale: 'en-US',
      },
      editable: true,
      editType: 'number',
    },
    {
      key: 'progress',
      label: 'Progress',
      cellType: 'progress',
      cellConfig: {
        progressMax: 100,
        progressColor: '#10b981',
        progressShowValue: true,
      },
      hideOnMobile: true,
    },
    {
      key: 'rating',
      label: 'Rating',
      cellType: 'icon',
      cellConfig: {
        iconMap: {
          '1': <Star className="h-4 w-4 text-yellow-400 fill-current" />,
          '2': (
            <>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
            </>
          ),
          '3': (
            <>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
            </>
          ),
          '4': (
            <>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
            </>
          ),
          '5': (
            <>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
            </>
          ),
        },
        formatter: (value) => `${value}/5`,
      },
      hideOnMobile: true,
    },
    {
      key: 'joinDate',
      label: 'Join Date',
      cellType: 'date',
      cellConfig: {
        dateFormat: 'MMM dd, yyyy',
        dateLocale: 'en-US',
      },
      hideOnMobile: true,
    },
    {
      key: 'website',
      label: 'Website',
      cellType: 'button',
      cellConfig: {
        buttonVariant: 'outline',
        buttonSize: 'sm',
        buttonIcon: <Globe className="h-4 w-4" />,
        onButtonClick: (value, item) => {
          if (value) {
            window.open(value, '_blank');
          }
        },
      },
      hideOnMobile: true,
      visible: (item) => Boolean(item.website),
    },
    {
      key: 'preferences',
      label: 'Preferences',
      cellType: 'json',
      cellConfig: {
        jsonExpandable: true,
        jsonMaxDepth: 2,
      },
      hideOnMobile: true,
      sortable: false,
    },
  ];

  // Actions configuration
  const actions = [
    {
      id: 'edit',
      label: 'Edit User',
      icon: <User className="h-4 w-4" />,
      onClick: (item: UserData) => {
        //console('Edit user:', item);
      },
      tooltip: 'Edit user details',
    },
    {
      id: 'verify',
      label: (item: UserData) => (item.isVerified ? 'Unverify' : 'Verify'),
      icon: (item: UserData) =>
        item.isVerified ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />,
      onClick: (item: UserData, index: number) => {
        const newData = [...data];
        newData[index] = { ...newData[index], isVerified: !item.isVerified };
        setData(newData);
      },
      variant: (item: UserData) => (item.isVerified ? 'secondary' : 'default'),
      tooltip: (item: UserData) => (item.isVerified ? 'Remove verification' : 'Verify user'),
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: <XCircle className="h-4 w-4" />,
      onClick: (item: UserData) => {
        //console('Delete user:', item);
      },
      variant: 'destructive',
      confirmAction: {
        title: 'Delete User',
        description: 'This will permanently delete the user account. This action cannot be undone.',
        confirmText: 'Delete User',
        cancelText: 'Cancel',
      },
    },
  ];

  return (
    <DataTable
      title="User Management"
      description="Database-driven table with configurable cell types"
      data={data}
      columns={customColumns}
      actions={actions}
      // Database-driven features
      databaseSchema={databaseSchema}
      autoGenerateColumns={false} // Using custom columns instead
      rawDatabaseData={true}
      // Standard features
      enableBulkActions={true}
      enableInlineEdit={true}
      enableRowExpansion={true}
      enableExport={true}
      enableImport={true}
      stickyHeader={true}
      // Callbacks
      onCellEdit={(rowIndex, column, value) => {
        const newData = [...data];
        newData[rowIndex] = { ...newData[rowIndex], [column]: value };
        setData(newData);
        onUserUpdate?.(newData[rowIndex].id, column, value);
      }}
      searchPlaceholder="Search users by name, email, status..."
      emptyMessage="No users found"
      renderExpandedRow={(user) => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <div>
            <h4 className="font-semibold mb-2">Contact Information</h4>
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span>{user.email}</span>
              </div>
              {user.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-gray-400" />
                  <a
                    href={user.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {user.website}
                  </a>
                </div>
              )}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Activity</h4>
            <div className="space-y-1 text-sm">
              <div>
                <span className="font-medium">Last Login:</span> {user.lastLogin}
              </div>
              <div>
                <span className="font-medium">Progress:</span> {user.progress}%
              </div>
              <div>
                <span className="font-medium">Rating:</span> {user.rating}/5
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Account Status</h4>
            <div className="space-y-2">
              <Badge variant={user.isVerified ? 'default' : 'secondary'}>
                {user.isVerified ? 'Verified' : 'Unverified'}
              </Badge>
              <Badge variant="outline">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </Badge>
            </div>
          </div>
        </div>
      )}
    />
  );
};

export default DatabaseDrivenTable;
