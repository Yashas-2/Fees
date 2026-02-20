/**
 * Example usage of DataTable component for Test Patterns
 * Purpose: Demonstrates how to use the reusable DataTable component
 */

import React from 'react';
import DataTable, { ColumnConfig, FilterConfig, ActionConfig, BulkActionConfig } from './DataTable';
import { Badge } from './badge';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { BookOpen, Clock, Target, Share2, Edit, Copy, Trash2, Eye, EyeOff } from 'lucide-react';

interface TestPattern {
  id: string;
  name: string;
  description: string;
  examType: string;
  totalQuestions: number;
  totalMarks: number;
  duration: string;
  sections: number;
  status: 'Active' | 'Draft' | 'Archived';
  isShared: boolean;
  createdAt: string;
  createdBy: string;
}

interface TestPatternDataTableProps {
  patterns: TestPattern[];
  onCreateNew: () => void;
  onEdit: (pattern: TestPattern) => void;
  onDelete: (id: string) => void;
  onDuplicate: (pattern: TestPattern) => void;
  onShare: (id: string) => void;
  onView: (pattern: TestPattern) => void;
  onImport: (data: TestPattern[]) => void;
  onBulkDelete: (patterns: TestPattern[]) => void;
  onBulkBlock: (patterns: TestPattern[]) => void;
  onBulkActivate: (patterns: TestPattern[]) => void;
  onCellEdit?: (rowIndex: number, column: string, value: any) => void;
  onSaveView?: (view: any) => void;
  onDeleteView?: (viewId: string) => void;
  savedViews?: any[];
}

const TestPatternDataTable: React.FC<TestPatternDataTableProps> = ({
  patterns,
  onCreateNew,
  onEdit,
  onDelete,
  onDuplicate,
  onShare,
  onView,
  onImport,
  onBulkDelete,
  onBulkBlock,
  onBulkActivate,
  onCellEdit,
  onSaveView,
  onDeleteView,
  savedViews = [],
}) => {
  // Define columns configuration
  const columns: ColumnConfig[] = [
    {
      key: 'name',
      label: 'Pattern Name',
      sortable: true,
      tooltip: 'Test pattern name and description',
      editable: true,
      editType: 'text',
      width: '300px',
      minWidth: '200px',
      render: (value, item) => (
        <div>
          <div className="font-semibold">{value}</div>
          <div className="text-sm text-gray-600">{item.description}</div>
        </div>
      ),
    },
    {
      key: 'examType',
      label: 'Exam Type',
      sortable: true,
      tooltip: 'Category of examination (Engineering, Medical, etc.)',
      editable: true,
      editType: 'select',
      editOptions: [
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Medical', label: 'Medical' },
        { value: 'Banking', label: 'Banking' },
        { value: 'Civil Services', label: 'Civil Services' },
        { value: 'General', label: 'General' },
      ],
      width: '150px',
      render: (value) => <Badge variant="outline">{value}</Badge>,
    },
    {
      key: 'totalQuestions',
      label: 'Questions',
      sortable: true,
      tooltip: 'Total number of questions in this pattern',
      editable: true,
      editType: 'number',
      width: '120px',
      hideOnMobile: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-gray-400" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: 'duration',
      label: 'Duration',
      tooltip: 'Time allocated to complete this test',
      editable: true,
      editType: 'text',
      width: '120px',
      hideOnMobile: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      tooltip: 'Current status: Active (live), Draft (being created), Archived (disabled)',
      editable: true,
      editType: 'select',
      editOptions: [
        { value: 'Active', label: 'Active' },
        { value: 'Draft', label: 'Draft' },
        { value: 'Archived', label: 'Archived' },
      ],
      width: '120px',
      render: (value) => (
        <Badge
          variant={value === 'Active' ? 'default' : 'secondary'}
          className={
            value === 'Active'
              ? 'bg-green-100 text-green-800'
              : value === 'Draft'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
          }
        >
          {value}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      tooltip: 'Date when this pattern was created',
      width: '120px',
      hideOnMobile: true,
      render: (value) => <span className="text-sm text-gray-600">{value}</span>,
    },
  ];

  // Define filters configuration
  const filters: FilterConfig[] = [
    {
      key: 'examType',
      label: 'Exam Type',
      type: 'multiSelect',
      options: [
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Medical', label: 'Medical' },
        { value: 'Banking', label: 'Banking' },
        { value: 'Civil Services', label: 'Civil Services' },
        { value: 'General', label: 'General' },
      ],
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Draft', label: 'Draft' },
        { value: 'Archived', label: 'Archived' },
      ],
    },
    {
      key: 'isShared',
      label: 'Sharing',
      type: 'select',
      options: [
        { value: 'true', label: 'Shared' },
        { value: 'false', label: 'Private' },
      ],
    },
    {
      key: 'totalQuestions',
      label: 'Question Count',
      type: 'numberRange',
      min: 0,
      max: 500,
    },
    {
      key: 'createdAt',
      label: 'Created Date',
      type: 'dateRange',
    },
  ];

  // Define bulk actions configuration
  const bulkActions: BulkActionConfig[] = [
    {
      label: 'Activate Selected',
      icon: <Eye className="h-4 w-4" />,
      onClick: onBulkActivate,
      tooltip: 'Make all selected patterns active and available for use',
    },
    {
      label: 'Block Selected',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: onBulkBlock,
      variant: 'destructive',
      tooltip: 'Block all selected patterns to prevent their use',
    },
    {
      label: 'Delete Selected',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: onBulkDelete,
      variant: 'destructive',
      tooltip: 'Permanently delete all selected patterns (cannot be undone)',
    },
  ];

  // Define enhanced actions configuration
  const actions: ActionConfig[] = [
    {
      id: 'view',
      label: 'View',
      icon: <Eye className="h-4 w-4" />,
      onClick: onView,
      tooltip: 'View complete pattern details and question sets',
      variant: 'outline',
      showInMobile: true,
    },
    {
      id: 'edit',
      label: (item) => (item.status === 'Active' ? 'Edit (Active)' : 'Edit'),
      icon: <Edit className="h-4 w-4" />,
      onClick: onEdit,
      tooltip: 'Modify pattern structure and question sets',
      visible: (item) => item.status !== 'Archived',
      disabled: (item) => item.status === 'Active' && !item.isShared,
      variant: 'default',
      showInMobile: true,
      badge: {
        text: 'Premium',
        variant: 'secondary',
        condition: (item) => item.examType === 'Engineering',
      },
    },
    {
      id: 'duplicate',
      label: 'Duplicate',
      icon: <Copy className="h-4 w-4" />,
      onClick: onDuplicate,
      tooltip: 'Create a copy of this pattern for modification',
      variant: 'outline',
      showInMobile: false,
    },
    {
      id: 'activate',
      label: (item) => (item.status === 'Active' ? 'Deactivate' : 'Activate'),
      icon: (item) =>
        item.status === 'Active' ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />,
      onClick: (item) => {
        // Toggle status logic here
        //console(`Toggling status for ${item.name}`);
      },
      tooltip: (item) =>
        item.status === 'Active' ? 'Deactivate this pattern' : 'Activate this pattern',
      variant: (item) => (item.status === 'Active' ? 'secondary' : 'default'),
      visible: (item) => item.status !== 'Archived',
      showInMobile: true,
      confirmAction: {
        title: 'Confirm Status Change',
        description: 'Are you sure you want to change the status of this pattern?',
        confirmText: 'Yes, Change Status',
        cancelText: 'Cancel',
      },
    },
    {
      id: 'share',
      label: (item) => (item.isShared ? 'Unshare' : 'Share'),
      icon: <Share2 className="h-4 w-4" />,
      onClick: (item) => onShare(item.id),
      separator: true,
      tooltip: (item) =>
        item.isShared ? 'Stop sharing this pattern' : 'Share this pattern with others',
      variant: 'outline',
      visible: (item) => item.status === 'Active',
      showInMobile: false,
    },
    {
      id: 'archive',
      label: 'Archive',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (item) => {
        //console(`Archiving ${item.name}`);
      },
      tooltip: 'Archive this pattern (can be restored later)',
      variant: 'secondary',
      visible: (item) => item.status !== 'Archived',
      showInMobile: false,
      confirmAction: {
        title: 'Archive Pattern',
        description:
          'This pattern will be archived and hidden from active lists. You can restore it later.',
        confirmText: 'Archive',
        cancelText: 'Cancel',
      },
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (item) => onDelete(item.id),
      variant: 'destructive',
      tooltip: 'Permanently delete this pattern (cannot be undone)',
      visible: (item) => item.status === 'Draft' || item.status === 'Archived',
      showInMobile: true,
      confirmAction: {
        title: 'Delete Pattern',
        description: 'This action cannot be undone. The pattern will be permanently deleted.',
        confirmText: 'Delete Forever',
        cancelText: 'Keep Pattern',
      },
    },
  ];

  // Row expansion render function
  const renderExpandedRow = (pattern: TestPattern, index: number) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <div>
        <h4 className="font-semibold mb-2">Pattern Details</h4>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium">Description:</span> {pattern.description}
          </div>
          <div>
            <span className="font-medium">Total Marks:</span> {pattern.totalMarks}
          </div>
          <div>
            <span className="font-medium">Sections:</span> {pattern.sections}
          </div>
          <div>
            <span className="font-medium">Created By:</span> {pattern.createdBy}
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Question Sets</h4>
        <div className="space-y-1 text-sm">
          {pattern.questionSets && pattern.questionSets.length > 0 ? (
            pattern.questionSets.map((set, idx) => (
              <div key={idx} className="bg-gray-100 p-2 rounded">
                <span className="font-medium">{set.source}:</span> {set.count} questions
              </div>
            ))
          ) : (
            <div className="text-gray-500">No question sets configured</div>
          )}
        </div>
      </div>
    </div>
  );

  // Card render function with search highlighting support
  const renderCard = (pattern: TestPattern) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{pattern.name}</CardTitle>
            <Badge variant="outline">{pattern.examType}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">{pattern.description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-gray-400" />
            <span>{pattern.totalQuestions} questions</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-gray-400" />
            <span>{pattern.totalMarks} marks</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{pattern.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={pattern.status === 'Active' ? 'default' : 'secondary'}
              className={
                pattern.status === 'Active'
                  ? 'bg-green-100 text-green-800'
                  : pattern.status === 'Draft'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
              }
            >
              {pattern.status}
            </Badge>
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Created: {pattern.createdAt}</span>
            {pattern.isShared && (
              <Badge variant="outline" className="text-blue-600">
                <Share2 className="h-3 w-3 mr-1" />
                Shared
              </Badge>
            )}
          </div>
        </div>

        {/* Creator info for better search demonstration */}
        <div className="text-xs text-gray-500">
          <span>Created by: {pattern.createdBy}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DataTable
      title="Test Patterns"
      description="Create and manage test patterns for different exam types"
      data={patterns}
      columns={columns}
      filters={filters}
      actions={actions}
      bulkActions={bulkActions}
      onCreateNew={onCreateNew}
      createButtonLabel="Create Pattern"
      enableExport={true}
      enableImport={true}
      onImport={onImport}
      exportFilename="test-patterns"
      defaultViewMode="table"
      renderCard={renderCard}
      searchPlaceholder="Search patterns by name, type, description..."
      emptyMessage="No test patterns found"
      enableBulkActions={true}
      enablePagination={true}
      itemsPerPageOptions={[10, 25, 50, 100]}
      defaultItemsPerPage={10}
      // Advanced features
      enableInlineEdit={true}
      onCellEdit={onCellEdit}
      enableSavedViews={true}
      savedViews={savedViews}
      onSaveView={onSaveView}
      onDeleteView={onDeleteView}
      enableRowExpansion={true}
      renderExpandedRow={renderExpandedRow}
      enableColumnResize={true}
      stickyHeader={true}
      mobileBreakpoint={768}
      // Action configuration
      maxVisibleActions={2}
      actionMenuLabel="More options"
      userPermissions={['edit', 'delete', 'share', 'manage']}
      confirmHandler={async (action, item) => {
        // Custom confirmation logic
        if (action.id === 'delete' && item.isShared) {
          return window.confirm(
            'This pattern is shared with others. Are you sure you want to delete it?',
          );
        }
        return true;
      }}
    />
  );
};

export default TestPatternDataTable;
