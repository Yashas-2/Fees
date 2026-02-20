import React, { useState, useEffect } from 'react';
import {
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  CheckCircle,
  IndianRupee,
  FileText,
  MoreHorizontal,
  Filter,
  Users,
  Wallet,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import ProductionTable from './ui/production-table/ProductionTable';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const StatCard = ({ title, value, icon: Icon, iconColor, iconBg, trend, trendUp }) => (
  <Card className="border-border bg-card shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all duration-300">
    <CardContent className="p-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className={cn("p-3 rounded-lg transition-transform duration-300 group-hover:scale-110", iconBg)}>
          <Icon className={cn("w-6 h-6", iconColor)} />
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold text-foreground mt-1">{value}</h3>
        </div>
      </div>
      {trend && (
        <div className={cn("flex items-center text-xs font-medium px-2 py-1 rounded-full", 
          trendUp ? "text-green-600 bg-green-50 dark:bg-green-900/20" : "text-red-600 bg-red-50 dark:bg-red-900/20")}>
          {trendUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trend}
        </div>
      )}
    </CardContent>
  </Card>
);

export default function StudentFees() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLedgerModal, setShowLedgerModal] = useState(false);
  const [ledgerEntries, setLedgerEntries] = useState([]);
  const [loadingLedger, setLoadingLedger] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    amount: '',
    method: 'Cash',
    transactionId: '',
    remarks: '',
    isPaid: false
  });
  const [installments, setInstallments] = useState([]);
  const [selectedInstallment, setSelectedInstallment] = useState(null);

  const [selectedBatch, setSelectedBatch] = useState('All');
  const [quickStatusFilter, setQuickStatusFilter] = useState('All');

  // Helper functions that were missing
  const handleRecordPayment = (student) => {
    setSelectedStudent(student);
    setShowPaymentModal(true);
    // Fetch installments or other payment data here if needed
  };

  const handleViewLedger = (student) => {
    setSelectedStudent(student);
    setShowLedgerModal(true);
    // Fetch ledger entries here if needed
  };

  const handleDownloadReceipt = (student) => {
    console.log("Downloading receipt for:", student);
    // Implement download logic
  };

  const submitPayment = () => {
    console.log("Submitting payment:", paymentDetails);
    // Implement payment submission logic
    setShowPaymentModal(false);
  };

  const ledgerSummary = React.useMemo(() => {
    if (!selectedStudent) return { assigned: 0, paid: 0, balance: 0 };
    return {
      assigned: selectedStudent.totalAssigned || 0,
      paid: (selectedStudent.totalAssigned || 0) - (selectedStudent.balance || 0),
      balance: selectedStudent.balance || 0
    };
  }, [selectedStudent]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Fully Paid':
        return (
          <Badge variant="success" className="gap-1.5">
            <CheckCircle size={12} strokeWidth={3} />
            <span>Active</span>
          </Badge>
        );
      case 'Pending':
        return (
          <Badge variant="warning" className="gap-1.5">
            <Clock size={12} strokeWidth={3} />
            <span>Pending</span>
          </Badge>
        );
      case 'Overdue':
        return (
          <Badge variant="destructive" className="gap-1.5">
            <AlertCircle size={12} strokeWidth={3} />
            <span>Overdue</span>
          </Badge>
        );
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (batchId = null) => {
    setLoading(true);
    try {
      let url = 'http://localhost:8000/api/fees/students/';
      if (batchId) url += `?batch_id=${batchId}`;

      const studentsRes = await fetch(url);
      if (!studentsRes.ok) throw new Error('Failed to fetch students');
      const studentsData = await studentsRes.json();

      const transformedData = studentsData.map((item, index) => {
        const user = item.user || {};
        return {
          id: item.id,
          name: user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : (user.username || 'Unknown Student'),
          usn: item.student_id || 'N/A',
          status: item.is_blocked ? 'Overdue' : (parseFloat(item.pending_balance) > 0 ? 'Pending' : 'Fully Paid'),
          batch: item.batch_name || 'Unassigned',
          balance: parseFloat(item.pending_balance) || 0,
          totalAssigned: parseFloat(item.total_assigned_fee) || 0,
          category: 'Student',
          phone: user.phone || '9876543210',
          email: user.email || (user.username ? `${user.username}@example.com` : 'no-email@example.com'),
          location: 'Bangalore, Karnataka',
          verified: 'Pending',
          governing_body: ['KEA', 'COMEDK', 'Management'][Math.floor(Math.random() * 3)],
          scope: ['Tuition Fee', 'Hostel Fee'][Math.floor(Math.random() * 2)],
          publication: ['Published', 'Draft'][Math.floor(Math.random() * 2)]
        };
      });

      setStudents(transformedData);
    } catch (error) {
      console.error('Error fetching student fees:', error);
    } finally {
      setLoading(false);
    }
  };

  const uniqueBatches = React.useMemo(() => {
    const batches = [...new Set(students.map(s => s.batch))].filter(Boolean);
    return ['All', ...batches.sort()];
  }, [students]);

  const [statusFilter, setStatusFilter] = useState('');
  const [governingBodyFilter, setGoverningBodyFilter] = useState('');
  const [scopeFilter, setScopeFilter] = useState('');
  const [publicationFilter, setPublicationFilter] = useState('');

  const filteredStudents = React.useMemo(() => {
    return students.filter(student => {
      const matchBatch = selectedBatch === 'All' || student.batch === selectedBatch;
      const matchStatus = !statusFilter || student.status === statusFilter;
      const matchGov = !governingBodyFilter || student.governing_body === governingBodyFilter;
      const matchScope = !scopeFilter || student.scope === scopeFilter;
      const matchPub = !publicationFilter || student.publication === publicationFilter;
      const matchQuickStatus = quickStatusFilter === 'All' || student.status === quickStatusFilter;
      
      return matchBatch && matchStatus && matchGov && matchScope && matchPub && matchQuickStatus;
    });
  }, [students, selectedBatch, statusFilter, governingBodyFilter, scopeFilter, publicationFilter, quickStatusFilter]);

  const actions = React.useMemo(() => [
    {
      label: 'Collect Fee',
      icon: <IndianRupee className="mr-2 h-4 w-4" />,
      onClick: (student) => handleRecordPayment(student)
    },
    {
      label: 'View Ledger',
      icon: <FileText className="mr-2 h-4 w-4" />,
      onClick: (student) => handleViewLedger(student)
    },
    {
      label: 'Download Receipt',
      icon: <Download className="mr-2 h-4 w-4" />,
      onClick: (student) => handleDownloadReceipt(student)
    }
  ], []);

  const columns = React.useMemo(() => [
    {
      key: 'usn',
      label: 'USN',
      width: 100,
      sortable: true,
      resizable: false,
      render: (value) => <span className="font-mono">{value}</span>
    },
    {
      key: 'name',
      label: 'Name',
      width: 250,
      sortable: true,
      render: (value) => <span className="font-medium">{value}</span>
    },
    {
      key: 'batch',
      label: 'Batch',
      width: 150,
      sortable: true
    },
    {
      key: 'totalAssigned',
      label: 'Total Fee',
      width: 120,
      sortable: true,
      render: (value) => `₹ ${value.toLocaleString()}`
    },
    {
      key: 'balance',
      label: 'Balance',
      width: 120,
      sortable: true,
      render: (value) => <span className={value > 0 ? "text-red-600 font-medium" : "text-green-600"}>₹ {value.toLocaleString()}</span>
    },
    {
      key: 'status',
      label: 'Status',
      width: 150,
      sortable: true,
      render: (value) => getStatusBadge(value)
    },
    {
      key: 'phone',
      label: 'Contact',
      width: 120,
      sortable: false
    }
  ], []);

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Header & Stats */}
      <div className="flex flex-col space-y-6 md:space-y-0 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Student Fees</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage and track student fee payments, dues, and history.</p>
        </div>
        <div className="flex items-center space-x-2">
           <Button variant="outline" className="gap-2">
             <Download className="w-4 h-4" /> Export
           </Button>
           <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
             <IndianRupee className="w-4 h-4" /> Collect Fee
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Students"
          value={students.length}
          icon={Users}
          iconColor="text-blue-600"
          iconBg="bg-blue-100 dark:bg-blue-900/20"
          trend="+12%"
          trendUp={true}
        />
        <StatCard
          title="Total Collected"
          value={`₹${students.reduce((acc, curr) => acc + (curr.totalAssigned - curr.balance), 0).toLocaleString()}`}
          icon={Wallet}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-100 dark:bg-emerald-900/20"
          trend="+8%"
          trendUp={true}
        />
        <StatCard
          title="Pending Dues"
          value={`₹${students.reduce((acc, curr) => acc + curr.balance, 0).toLocaleString()}`}
          icon={AlertCircle}
          iconColor="text-red-600"
          iconBg="bg-red-100 dark:bg-red-900/20"
          trend="-5%"
          trendUp={false}
        />
      </div>

      {/* Quick Status Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Pending', 'Paid', 'Overdue'].map((status) => (
          <Button
            key={status}
            variant={quickStatusFilter === status ? 'default' : 'outline'}
            onClick={() => setQuickStatusFilter(status)}
            className={`
              h-8 rounded-full px-4 text-xs font-medium transition-colors
              ${quickStatusFilter === status 
                ? 'bg-blue-600 hover:bg-blue-700 text-white border-transparent' 
                : 'bg-transparent hover:bg-blue-50 text-muted-foreground border-border hover:text-blue-600'}
            `}
          >
            {status}
          </Button>
        ))}
      </div>

      <ProductionTable
        data={filteredStudents}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search students by name or USN..."
        selectable={true}
        resizableColumns={true}
        exportable={true}
        pageSizeOptions={[10, 20, 50, 100]}
        itemsPerPage={10}
        loading={loading}
        onRefresh={fetchData}
        filters={[
          { 
            key: 'status', 
            label: 'Status', 
            options: [
              { label: 'Paid', value: 'Paid' },
              { label: 'Pending', value: 'Pending' },
              { label: 'Overdue', value: 'Overdue' }
            ],
            value: statusFilter,
            onChange: setStatusFilter
          },
          {
            key: 'governingBody',
            label: 'Governing Body',
            options: [
              { label: 'KEA', value: 'KEA' },
              { label: 'COMEDK', value: 'COMEDK' },
              { label: 'Management', value: 'Management' }
            ],
            value: governingBodyFilter,
            onChange: setGoverningBodyFilter
          },
          {
            key: 'scope',
            label: 'Scope',
            options: [
              { label: 'Tuition Fee', value: 'Tuition Fee' },
              { label: 'Hostel Fee', value: 'Hostel Fee' }
            ],
            value: scopeFilter,
            onChange: setScopeFilter
          },
          {
            key: 'publication',
            label: 'Publication',
            options: [
              { label: 'Published', value: 'Published' },
              { label: 'Draft', value: 'Draft' }
            ],
            value: publicationFilter,
            onChange: setPublicationFilter
          }
        ]}
      />

      {/* Record Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md bg-card border-border p-0 overflow-hidden max-h-[95vh] flex flex-col shadow-2xl">
          <div className="p-6 border-b border-border bg-card/80 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-lg font-black text-primary-foreground">₹</span>
              </div>
              <div>
                <p className="text-[9px] text-primary font-black uppercase tracking-[0.2em]">Malnad College</p>
                <h2 className="text-xl font-bold text-foreground tracking-tight">Record Collection</h2>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg border border-border">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
                {selectedStudent?.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground">{selectedStudent?.name}</p>
                <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-tighter">USN: {selectedStudent?.usn} • {selectedStudent?.batch}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="bg-card border border-border rounded-lg p-2.5 shadow-sm">
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">Assigned</p>
                <p className="text-sm font-black text-foreground">₹{selectedStudent?.totalAssigned?.toLocaleString()}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-2.5 shadow-sm">
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">Balance</p>
                <p className="text-sm font-black text-destructive">₹{selectedStudent?.balance?.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6 flex-1 overflow-y-auto">
            {installments.length > 0 && (
              <div className="space-y-3">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Installment</Label>
                <Select
                  value={selectedInstallment?.id?.toString()}
                  onValueChange={(val) => {
                    const inst = installments.find(i => i.id.toString() === val);
                    setSelectedInstallment(inst);
                    setPaymentDetails(prev => ({
                      ...prev,
                      amount: (parseFloat(inst.amount) - parseFloat(inst.paid_amount || 0)).toString()
                    }));
                  }}
                >
                  <SelectTrigger className="w-full h-10 bg-background border-border">
                    <SelectValue placeholder="Select Installment" />
                  </SelectTrigger>
                  <SelectContent>
                    {installments.map(inst => (
                      <SelectItem key={inst.id} value={inst.id.toString()}>
                        {inst.name} (Due: ₹{(parseFloat(inst.amount) - parseFloat(inst.paid_amount || 0)).toLocaleString()})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Payment Method</Label>
              <Select
                value={paymentDetails.method}
                onValueChange={(val) => setPaymentDetails({ ...paymentDetails, method: val })}
              >
                <SelectTrigger className="w-full h-10 bg-background border-border">
                  <SelectValue placeholder="Select Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cash">Cash</SelectItem>
                  <SelectItem value="UPI">UPI / PhonePe / GPay</SelectItem>
                  <SelectItem value="EduExpertAI">EduExpertAI Gateway</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer / NEFT</SelectItem>
                  <SelectItem value="Cheque">Cheque</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Payment Amount</Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">₹</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={paymentDetails.amount}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, amount: e.target.value })}
                  className="pl-8 h-12 text-lg font-bold bg-muted/30 border-border focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Remarks Field */}
            <div className="space-y-3">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Remarks (Optional)</Label>
              <Textarea
                placeholder="Enter transaction details or notes..."
                className="bg-background border-border min-h-[80px]"
                value={paymentDetails.remarks}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, remarks: e.target.value })}
              />
            </div>
          </div>

          <div className="p-5 bg-card border-t border-border flex justify-end gap-3 shrink-0">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground hover:bg-muted" onClick={() => setShowPaymentModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={submitPayment}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 shadow-lg shadow-primary/20"
              disabled={!paymentDetails.amount}
            >
              Confirm Collection
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Ledger Modal */}
      <Dialog open={showLedgerModal} onOpenChange={setShowLedgerModal}>
        <DialogContent className="bg-card border-border max-w-2xl p-0 overflow-hidden max-h-[95vh] flex flex-col shadow-2xl rounded-lg">
          <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
            {/* Receipt Header */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl font-black text-primary">MCE</span>
              </div>
            </div>

            <div className="text-center border-b-2 border-foreground pb-8">
              <h2 className="text-2xl font-bold text-foreground uppercase tracking-tight">Malnad College of Engineering, Hassan</h2>
              <p className="text-muted-foreground font-semibold mt-1">Student Fee Statement • Academic Year 2025-26</p>
            </div>

            {/* Student Details Grid */}
            <div className="mt-8 mb-8">
              <div className="grid grid-cols-2 gap-8 text-sm border-b border-border pb-8">
                <div className="space-y-4">
                  <p className="flex justify-between"><span className="text-muted-foreground font-bold uppercase text-[10px]">Student Name:</span> <span className="text-foreground font-black">{selectedStudent?.name}</span></p>
                  <p className="flex justify-between"><span className="text-muted-foreground font-bold uppercase text-[10px]">USN / ID:</span> <span className="text-foreground font-mono font-bold">{selectedStudent?.usn}</span></p>
                </div>
                <div className="space-y-4">
                  <p className="flex justify-between"><span className="text-muted-foreground font-bold uppercase text-[10px]">Batch / Branch:</span> <span className="text-foreground font-bold">{selectedStudent?.batch}</span></p>
                  <p className="flex justify-between items-center">
                    <span className="text-muted-foreground font-bold uppercase text-[10px]">Payment Status:</span>
                    {getStatusBadge(selectedStudent?.status)}
                  </p>
                </div>
              </div>
            </div>

            {/* Fee Summary Table */}
            <div className="mb-12">
              <div className="border border-border shadow-sm overflow-hidden rounded-lg">
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="p-5 text-base font-bold text-foreground bg-muted/30">Total Fee Amount:</td>
                      <td className="p-5 text-xl font-black text-foreground text-right tabular-nums">Rs. {ledgerSummary.assigned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-5 text-base font-bold text-foreground bg-muted/30">Paid Amount:</td>
                      <td className="p-5 text-xl font-black text-foreground text-right tabular-nums">Rs. {ledgerSummary.paid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                    <tr>
                      <td className="p-5 text-base font-bold text-foreground bg-muted/30">Outstanding Balance:</td>
                      <td className="p-5 text-xl font-black text-foreground text-right tabular-nums">Rs. {ledgerSummary.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer Signatures */}
            <div className="grid grid-cols-2 gap-12 mt-12 mb-4">
              <div className="text-center">
                <div className="h-16 mb-2"></div>
                <div className="border-t border-muted-foreground/50 pt-2">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Parent / Guardian Signature</p>
                  <p className="text-[9px] text-muted-foreground mt-1">Date: ____/____/202__</p>
                </div>
              </div>
              <div className="text-center">
                <div className="h-16 mb-2 flex items-end justify-center pb-2">
                  <div className="w-24 h-24 absolute opacity-10 border-4 border-primary rounded-full flex items-center justify-center rotate-[-15deg] pointer-events-none">
                    <span className="text-[10px] font-black text-primary uppercase text-center leading-tight">MCE<br />OFFICIAL<br />SEAL</span>
                  </div>
                </div>
                <div className="border-t border-muted-foreground/50 pt-2">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Cashier / Office Seal</p>
                  <p className="text-[9px] text-muted-foreground mt-1">Authorized Signatory</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dialog Footer Actions */}
          <div className="p-6 border-t border-border bg-muted/30 flex items-center justify-between shrink-0">
            <Button
              variant="outline"
              onClick={() => setShowLedgerModal(false)}
              className="text-muted-foreground border-border hover:bg-muted font-bold"
            >
              Close Viewer
            </Button>
            <Button
              onClick={() => handleDownloadReceipt(selectedStudent)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 px-6 font-bold"
            >
              <Download size={18} className="mr-2" />
              Download Official Receipt
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
