import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  FileText,
  User,
  ShieldCheck,
  History
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '@/components/ui/table';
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

export default function Exceptions() {
  const [exceptions, setExceptions] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('PENDING'); // PENDING, APPROVED, REJECTED

  const [requestData, setRequestData] = useState({
    student: '',
    type: 'SCHOLARSHIP',
    amount: '',
    reason: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [excRes, stdRes] = await Promise.all([
        fetch('http://localhost:8000/api/fees/adjustments/'),
        fetch('http://localhost:8000/api/fees/students/')
      ]);

      const excData = await excRes.json();
      const stdData = await stdRes.json();

      setExceptions(excData);
      setStudents(stdData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestSubmit = async () => {
    if (!requestData.student || !requestData.amount || !requestData.reason) return;

    try {
      const response = await fetch('http://localhost:8000/api/fees/adjustments/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: requestData.student,
          adjustment_type: requestData.type,
          amount: requestData.amount,
          reason: requestData.reason
        })
      });

      if (!response.ok) throw new Error('Failed to request exception');

      setShowRequestModal(false);
      setRequestData({ student: '', type: 'SCHOLARSHIP', amount: '', reason: '' });
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/fees/adjustments/${id}/approve/`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Approval failed');
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleReject = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/fees/adjustments/${id}/reject/`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Rejection failed');
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredExceptions = exceptions.filter(exc =>
    exc.status === activeTab &&
    (exc.student_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exc.reason?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED': return <Badge variant="success">Approved</Badge>;
      case 'PENDING': return <Badge variant="warning">Pending</Badge>;
      case 'REJECTED': return <Badge variant="destructive">Rejected</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground tracking-tight">Fee Exceptions</h1>
          <p className="text-muted-foreground mt-1 text-sm">Scholarships, Concessions, and Penalty Waivers with Audit Trail</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="blue" className="space-x-2" onClick={() => setShowRequestModal(true)}>
            <Plus size={18} />
            <span>New Exception</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary-orange">
              {exceptions.filter(e => e.status === 'PENDING').length}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Approved (This Month)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary-green">
              ₹{exceptions.filter(e => e.status === 'APPROVED').reduce((acc, curr) => acc + Number(curr.amount), 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Audit Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary-blue flex items-center gap-2">
              <ShieldCheck size={24} />
              <span className="text-sm font-normal text-muted-foreground">100% Traceable</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-fit">
          <TabsList>
            <TabsTrigger value="PENDING">Pending</TabsTrigger>
            <TabsTrigger value="APPROVED">Approved</TabsTrigger>
            <TabsTrigger value="REJECTED">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              placeholder="Search exceptions..."
              className="pl-12 bg-muted/40 border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg overflow-hidden shadow-2xl">
          <Table>
            <TableHeader>
              <TableRow className="border-border bg-muted/60">
                <TableHead>Student</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-20 text-center">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </TableCell>
                </TableRow>
              ) : filteredExceptions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-20 text-center text-muted-foreground font-medium">
                    No {activeTab.toLowerCase()} exceptions found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredExceptions.map((exc) => (
                  <TableRow key={exc.id} className="border-border hover:bg-muted/20 transition-colors">
                    <TableCell className="font-bold text-foreground">
                      {exc.student_name || "Student #" + exc.student}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-border text-muted-foreground">
                        {exc.adjustment_type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-primary font-bold">₹{Number(exc.amount).toLocaleString()}</TableCell>
                    <TableCell className="max-w-xs truncate text-muted-foreground">{exc.reason}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{exc.requested_by_name}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{new Date(exc.created_at).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      {exc.status === 'PENDING' ? (
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-primary-green hover:bg-primary-green/10"
                            onClick={() => handleApprove(exc.id)}
                          >
                            <CheckCircle2 size={18} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => handleReject(exc.id)}
                          >
                            <XCircle size={18} />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          {getStatusBadge(exc.status)}
                          <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <History size={16} />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={showRequestModal} onOpenChange={setShowRequestModal}>
        <DialogContent className="max-w-md bg-background border-border text-foreground">
          <DialogHeader>
            <DialogTitle>Request New Exception</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Create a scholarship, concession, or correction request. All exceptions require approval.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Select Student</Label>
              <Select
                value={requestData.student}
                onValueChange={(val) => setRequestData({ ...requestData, student: val })}
              >
                <SelectTrigger className="bg-muted/50 border-border">
                  <SelectValue placeholder="Search student..." />
                </SelectTrigger>
                <SelectContent className="bg-background border-border text-foreground">
                  {students.map(s => (
                    <SelectItem key={s.id} value={s.id.toString()}>
                      {s.user.first_name} {s.user.last_name} ({s.student_id})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Exception Type</Label>
                <Select
                  value={requestData.type}
                  onValueChange={(val) => setRequestData({ ...requestData, type: val })}
                >
                  <SelectTrigger className="bg-muted/50 border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-border text-foreground">
                    <SelectItem value="SCHOLARSHIP">Scholarship</SelectItem>
                    <SelectItem value="CONCESSION">Concession</SelectItem>
                    <SelectItem value="WAIVER">Penalty Waiver</SelectItem>
                    <SelectItem value="CORRECTION">Data Correction</SelectItem>
                    <SelectItem value="REFUND">Refund</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Amount (₹)</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  className="bg-muted/50 border-border"
                  value={requestData.amount}
                  onChange={(e) => setRequestData({ ...requestData, amount: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground">Reason / Justification</Label>
              <Textarea
                placeholder="Explain why this exception is needed..."
                className="bg-muted/50 border-border min-h-[100px]"
                value={requestData.reason}
                onChange={(e) => setRequestData({ ...requestData, reason: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowRequestModal(false)} className="text-muted-foreground">
              Cancel
            </Button>
            <Button onClick={handleRequestSubmit}>
              Submit for Approval
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
