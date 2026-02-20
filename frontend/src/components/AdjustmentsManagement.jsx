import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  FileText,
  User,
  ShieldCheck,
  History,
  MoreHorizontal,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { format } from 'date-fns';
import ProductionTable from './ui/production-table/ProductionTable';

export default function AdjustmentsManagement() {
  const [adjustments, setAdjustments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  const [editingAdjustment, setEditingAdjustment] = useState(null);
  const [formData, setFormData] = useState({
    student: '',
    adjustment_type: 'SCHOLARSHIP',
    amount: '',
    reason: ''
  });
  const [userRole, setUserRole] = useState('PRINCIPAL'); // 'STAFF' or 'PRINCIPAL'
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [adjRes, stdRes] = await Promise.all([
        fetch('http://localhost:8000/api/fees/adjustments/'),
        fetch('http://localhost:8000/api/fees/students/')
      ]);

      if (!adjRes.ok || !stdRes.ok) throw new Error('Failed to fetch data');

      const adjData = await adjRes.json();
      const stdData = await stdRes.json();

      setAdjustments(adjData);
      setStudents(stdData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to load adjustments data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.student || !formData.amount || !formData.reason) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      const url = editingAdjustment 
        ? `http://localhost:8000/api/fees/adjustments/${editingAdjustment.id}/`
        : 'http://localhost:8000/api/fees/adjustments/';
      
      const method = editingAdjustment ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to save adjustment');

      toast({
        title: "Success",
        description: `Adjustment ${editingAdjustment ? 'updated' : 'created'} successfully.`,
      });

      setShowAddModal(false);
      setEditingAdjustment(null);
      setFormData({
        student: '',
        adjustment_type: 'SCHOLARSHIP',
        amount: '',
        reason: ''
      });
      fetchData();
    } catch (error) {
      console.error('Error saving adjustment:', error);
      toast({
        title: "Error",
        description: "Failed to save adjustment.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (adjustment) => {
    if (adjustment.status !== 'PENDING') {
      toast({
        title: "Action Denied",
        description: "Only pending adjustments can be edited.",
        variant: "destructive",
      });
      return;
    }
    setEditingAdjustment(adjustment);
    setFormData({
      student: adjustment.student,
      adjustment_type: adjustment.adjustment_type,
      amount: adjustment.amount,
      reason: adjustment.reason
    });
    setShowAddModal(true);
  };

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/fees/adjustments/${id}/approve/`, {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to approve adjustment');

      toast({
        title: "Approved",
        description: "Adjustment has been approved successfully.",
      });
      fetchData();
    } catch (error) {
      console.error('Error approving adjustment:', error);
      toast({
        title: "Error",
        description: "Failed to approve adjustment.",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/fees/adjustments/${id}/reject/`, {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to reject adjustment');

      toast({
        title: "Rejected",
        description: "Adjustment has been rejected.",
      });
      fetchData();
    } catch (error) {
      console.error('Error rejecting adjustment:', error);
      toast({
        title: "Error",
        description: "Failed to reject adjustment.",
        variant: "destructive",
      });
    }
  };

  const handleViewHistory = async (adjustment) => {
    try {
      // In a real app, filtering would happen on backend
      // Here we assume we fetch all logs and filter, or fetch specific logs
      // The current API might not support filtering by object_id directly unless implemented
      // Let's assume standard DRF filtering if enabled, or just fetch all for now (mock behavior if needed)
      // Based on views.py, AuditLogViewSet is ReadOnlyModelViewSet.
      // We'll try to filter by object_id if supported, otherwise fetch all and filter client side (not ideal but works for small data)
      
      const response = await fetch('http://localhost:8000/api/fees/audit-logs/'); 
      if (!response.ok) throw new Error('Failed to fetch audit logs');
      
      const logs = await response.json();
      // Filter for this adjustment
      const relatedLogs = logs.filter(log => 
        log.model_name === 'FeeAdjustment' && String(log.object_id) === String(adjustment.id)
      );
      
      setAuditLogs(relatedLogs);
      setShowHistoryModal(true);
    } catch (error) {
      console.error('Error fetching history:', error);
      toast({
        title: "Error",
        description: "Failed to load audit history.",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-green-200"><CheckCircle2 className="w-3 h-3 mr-1" /> Approved</Badge>;
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200 border-red-200"><XCircle className="w-3 h-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    }
  };

  const getTypeBadge = (type) => {
    const colors = {
      'SCHOLARSHIP': 'bg-blue-100 text-blue-800 border-blue-200',
      'CONCESSION': 'bg-purple-100 text-purple-800 border-purple-200',
      'WAIVER': 'bg-orange-100 text-orange-800 border-orange-200',
      'CORRECTION': 'bg-gray-100 text-gray-800 border-gray-200',
      'REFUND': 'bg-pink-100 text-pink-800 border-pink-200',
    };
    return <Badge className={`${colors[type] || 'bg-gray-100'} hover:bg-opacity-80`}>{type}</Badge>;
  };

  const columns = [
    {
      key: 'student_details',
      label: 'Student',
      render: (row) => {
        // Since we might not have full student details in row (only ID if serializer is flat),
        // we might need to look up student name from 'students' array or rely on serializer providing names.
        // Looking at serializer: requested_by_name, approved_by_name are there.
        // But student name might not be directly in row if not expanded.
        // Wait, FeeAdjustmentSerializer does NOT include student_name. It only has student ID.
        // We need to match with students state.
        const student = students.find(s => String(s.id) === String(row.student));
        return (
          <div className="flex flex-col">
            <span className="font-medium text-sm">
              {student ? `${student.user.first_name} ${student.user.last_name}` : 'Unknown Student'}
            </span>
            <span className="text-xs text-muted-foreground">
              {student ? student.student_id : `ID: ${row.student}`}
            </span>
          </div>
        );
      }
    },
    {
      key: 'adjustment_type',
      label: 'Type',
      render: (row) => getTypeBadge(row.adjustment_type)
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => <span className="font-medium">₹{parseFloat(row.amount).toLocaleString()}</span>
    },
    {
      key: 'reason',
      label: 'Reason',
      render: (row) => <span className="text-sm text-muted-foreground truncate max-w-[200px]" title={row.reason}>{row.reason}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => getStatusBadge(row.status)
    },
    {
      key: 'requested_by',
      label: 'Requested By',
      render: (row) => <span className="text-sm">{row.requested_by_name || 'Unknown'}</span>
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (row) => <span className="text-sm">{new Date(row.created_at).toLocaleDateString()}</span>
    },
  ];

  const actions = [
    {
      label: 'Edit',
      icon: Edit,
      onClick: handleEdit,
      show: (row) => row.status === 'PENDING' && userRole === 'STAFF'
    },
    {
      label: 'Approve',
      icon: CheckCircle2,
      onClick: (row) => handleApprove(row.id),
      className: 'text-green-600 hover:text-green-700 hover:bg-green-50',
      show: (row) => row.status === 'PENDING' && userRole === 'PRINCIPAL'
    },
    {
      label: 'Reject',
      icon: XCircle,
      onClick: (row) => handleReject(row.id),
      className: 'text-red-600 hover:text-red-700 hover:bg-red-50',
      show: (row) => row.status === 'PENDING' && userRole === 'PRINCIPAL'
    },
    {
      label: 'View History',
      icon: History,
      onClick: handleViewHistory
    }
  ];

  return (
    <div className="space-y-6 p-6 pb-16">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Adjustment Management</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-muted-foreground">
              {userRole === 'STAFF' 
                ? 'Create and manage adjustment requests for principal approval.' 
                : 'Review and approve pending adjustment requests.'}
            </p>
            <Badge variant="outline" className="ml-2">
              Current View: {userRole}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2 bg-muted p-1 rounded-lg">
            <Button
              variant={userRole === 'STAFF' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setUserRole('STAFF')}
              className={userRole === 'STAFF' ? 'bg-background shadow-sm' : ''}
            >
              Staff View
            </Button>
            <Button
              variant={userRole === 'PRINCIPAL' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setUserRole('PRINCIPAL')}
              className={userRole === 'PRINCIPAL' ? 'bg-background shadow-sm' : ''}
            >
              Principal View
            </Button>
          </div>
          {userRole === 'STAFF' && (
            <Button onClick={() => {
              setEditingAdjustment(null);
              setFormData({
                student: '',
                adjustment_type: 'SCHOLARSHIP',
                amount: '',
                reason: ''
              });
              setShowAddModal(true);
            }}>
              <Plus className="w-4 h-4 mr-2" />
              New Request
            </Button>
          )}
        </div>
      </div>

      <ProductionTable
        data={adjustments}
        columns={columns}
        actions={actions}
        searchable={true}
        searchPlaceholder="Search adjustments..."
        loading={loading}
        pagination={true}
        itemsPerPage={10}
        emptyMessage="No adjustments found."
      />

      {/* Add/Edit Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingAdjustment ? 'Edit Adjustment' : 'New Adjustment Request'}</DialogTitle>
            <DialogDescription>
              {editingAdjustment ? 'Update the details of this adjustment request.' : 'Create a new fee adjustment request for a student.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Student</Label>
              <Select 
                value={formData.student ? String(formData.student) : ''} 
                onValueChange={(val) => handleSelectChange('student', val)}
                disabled={!!editingAdjustment} // Prevent changing student on edit
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map(student => (
                    <SelectItem key={student.id} value={String(student.id)}>
                      {student.user.first_name} {student.user.last_name} ({student.student_id})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select 
                  value={formData.adjustment_type} 
                  onValueChange={(val) => handleSelectChange('adjustment_type', val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SCHOLARSHIP">Scholarship</SelectItem>
                    <SelectItem value="CONCESSION">Concession</SelectItem>
                    <SelectItem value="WAIVER">Penalty Waiver</SelectItem>
                    <SelectItem value="CORRECTION">Correction</SelectItem>
                    <SelectItem value="REFUND">Refund</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Amount (₹)</Label>
                <Input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                placeholder="Detailed reason for this adjustment..."
                className="min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>{editingAdjustment ? 'Update Request' : 'Submit Request'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* History Modal */}
      <Dialog open={showHistoryModal} onOpenChange={setShowHistoryModal}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Audit Trail</DialogTitle>
            <DialogDescription>History of changes for this adjustment record.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {auditLogs.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No history found.</p>
            ) : (
              <div className="relative border-l border-border ml-2 space-y-6 pl-6 py-2">
                {auditLogs.map((log, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{log.action.replace(/_/g, ' ')}</span>
                        <span className="text-xs text-muted-foreground">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">by <span className="font-medium text-foreground">{log.user_name || 'System'}</span></p>
                      
                      {log.old_value && (
                        <div className="mt-2 bg-red-50/50 p-2 rounded text-xs font-mono border border-red-100 dark:bg-red-900/10 dark:border-red-900/20">
                          <p className="font-semibold text-red-600 dark:text-red-400 mb-1">Before:</p>
                          {Object.entries(log.old_value).map(([key, val]) => (
                            <div key={key} className="flex gap-2">
                              <span className="font-semibold text-muted-foreground">{key}:</span>
                              <span>{typeof val === 'object' ? JSON.stringify(val) : String(val)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {log.new_value && (
                        <div className="mt-2 bg-green-50/50 p-2 rounded text-xs font-mono border border-green-100 dark:bg-green-900/10 dark:border-green-900/20">
                          <p className="font-semibold text-green-600 dark:text-green-400 mb-1">After:</p>
                          {Object.entries(log.new_value).map(([key, val]) => (
                            <div key={key} className="flex gap-2">
                              <span className="font-semibold text-muted-foreground">{key}:</span>
                              <span>{typeof val === 'object' ? JSON.stringify(val) : String(val)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}