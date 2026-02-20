import React, { useState, useEffect } from 'react';
import {
  Download,
  Filter,
  BarChart3,
  Users,
  AlertTriangle,
  TrendingUp,
  FileSpreadsheet,
  Calendar,
  Search,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '@/components/ui/table';

export default function Reports() {
  const [activeReport, setActiveReport] = useState('revenue'); // revenue, defaulters, scholarship, collection
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const reportTypes = [
    { id: 'revenue', title: 'Revenue Report', desc: 'Expected vs Collected revenue', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { id: 'defaulters', title: 'Defaulters List', desc: 'Students with overdue payments', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10' },
    { id: 'collection', title: 'Daily Collection', desc: 'Daily fee collection stats', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'aging', title: 'Aging Report', desc: 'Fee aging analysis', icon: PieChart, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  useEffect(() => {
    fetchReportData();
  }, [activeReport]);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      if (activeReport === 'revenue') {
        const res = await fetch('http://localhost:8000/api/fees/reports/revenue/');
        const revenueData = await res.json();
        setData(revenueData);
      } else if (activeReport === 'defaulters') {
        const res = await fetch('http://localhost:8000/api/fees/reports/defaulters/');
        const defaulters = await res.json();
        setData(defaulters);
      } else if (activeReport === 'scholarship') {
        const res = await fetch('http://localhost:8000/api/fees/reports/scholarship-impact/');
        const scholarship = await res.json();
        setData(scholarship);
      } else if (activeReport === 'collection') {
        const res = await fetch('http://localhost:8000/api/fees/stats/');
        const stats = await res.json();
        setData([
          { label: 'Today Total', value: stats.today_collection, type: 'currency' },
          { label: 'Today Transactions', value: stats.today_transactions, type: 'text' },
          { label: 'Total Collected', value: stats.total_collected, type: 'currency' },
        ]);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    // Use backend export endpoints for audit-safe reports
    let endpoint = '';
    if (activeReport === 'revenue') {
      endpoint = 'http://localhost:8000/api/fees/reports/export/revenue/';
    } else if (activeReport === 'defaulters') {
      endpoint = 'http://localhost:8000/api/fees/reports/export/defaulters/';
    } else if (activeReport === 'scholarship') {
      endpoint = 'http://localhost:8000/api/fees/reports/export/scholarship/';
    } else {
      // Fallback for reports without direct export endpoints
      const headers = Object.keys(data[0] || {}).join(',');
      const rows = data.map(obj => Object.values(obj).join(',')).join('\n');
      const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `${activeReport}_report.csv`);
      document.body.appendChild(link);
      link.click();
      return;
    }

    // Direct download from backend
    window.open(endpoint, '_blank');
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500 bg-background text-foreground">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground tracking-tight">Financial Reports</h1>
          <p className="text-muted-foreground mt-1 text-sm">Audit-safe, exportable reports for institutional analysis</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="space-x-2" onClick={exportToCSV}>
            <Download size={18} />
            <span>Export CSV</span>
          </Button>
          <Button className="space-x-2">
            <FileSpreadsheet size={18} />
            <span>Generate PDF</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-card border border-border rounded-lg p-4 space-y-2">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-4 mb-4">Report Types</h3>
            {reportTypes.map((report) => (
              <Button
                key={report.id}
                variant="ghost"
                onClick={() => setActiveReport(report.id)}
                className={cn(
                  "w-full flex items-center justify-start gap-4 p-4 rounded-lg transition-all duration-300 text-left group h-auto",
                  activeReport === report.id
                    ? "bg-primary/10 border border-primary/20 shadow-sm hover:bg-primary/15"
                    : "hover:bg-accent/50 border border-transparent"
                )}
              >
                <div className={cn("p-2 rounded-lg", report.bg)}>
                  <report.icon className={cn("w-5 h-5", report.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={cn("text-sm font-semibold", activeReport === report.id ? "text-foreground" : "text-muted-foreground")}>
                    {report.title}
                  </div>
                  <div className="text-xs text-muted-foreground font-medium truncate">{report.desc}</div>
                </div>
                <ChevronRight size={16} className={cn("text-muted-foreground", activeReport === report.id && "text-primary")} />
              </Button>
            ))}
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="text-primary w-5 h-5" />
                <CardTitle className="text-sm font-bold text-foreground">Quick Insights</CardTitle>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                Reports are generated in real-time based on the latest ledger entries.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Report Content */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={`Search ${activeReport} report...`}
                className="pl-12 bg-card border-border"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="secondary" className="gap-2">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm min-h-[500px]">
            {loading ? (
              <div className="flex items-center justify-center h-full py-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
              </div>
            ) : activeReport === 'revenue' ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border bg-muted/50">
                    <TableHead className="text-xs text-muted-foreground">Batch Name</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Total Assigned</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Total Collected</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Pending</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="py-20 text-center text-muted-foreground font-medium text-sm">
                        No revenue data found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((row, idx) => (
                      <TableRow key={idx} className="border-border hover:bg-muted/50 transition-colors">
                        <TableCell className="font-semibold text-foreground text-sm">{row.batch_name}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">₹{Number(row.total_assigned).toLocaleString()}</TableCell>
                        <TableCell className="text-emerald-500 font-semibold text-sm">₹{Number(row.total_collected).toLocaleString()}</TableCell>
                        <TableCell className="text-red-500 font-semibold text-sm">₹{Number(row.pending).toLocaleString()}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            ) : activeReport === 'defaulters' ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border bg-muted/50">
                    <TableHead className="text-xs text-muted-foreground">Student</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Batch</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Fee Type</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Due Amount</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Due Date</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Days Overdue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-20 text-center text-muted-foreground font-medium text-sm">
                        No defaulters found. Great job!
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((row, idx) => (
                      <TableRow key={idx} className="border-border hover:bg-muted/20 transition-colors">
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-semibold text-foreground text-sm">{row.student_name}</span>
                            <span className="text-xs text-muted-foreground">{row.student_id}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.batch}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.fee_type}</TableCell>
                        <TableCell className="text-red-500 font-semibold text-sm">₹{Number(row.due_amount).toLocaleString()}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.due_date}</TableCell>
                        <TableCell>
                          <Badge variant="destructive" className="bg-red-500/10 text-red-500 border-red-500/20 text-xs font-medium rounded px-1.5 py-0.5">
                            {row.days_overdue} days
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            ) : activeReport === 'scholarship' ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border bg-muted/60">
                    <TableHead className="text-xs text-muted-foreground">Student</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Batch</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Type</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Amount</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Date</TableHead>
                    <TableHead className="text-xs text-muted-foreground">Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-20 text-center text-muted-foreground font-medium text-sm">
                        No scholarship data found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((row, idx) => (
                      <TableRow key={idx} className="border-border hover:bg-muted/50 transition-colors">
                        <TableCell className="font-semibold text-foreground text-sm">{row.student_name}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.batch}</TableCell>
                        <TableCell>
                          <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 text-xs font-medium rounded px-1.5 py-0.5">{row.type}</Badge>
                        </TableCell>
                        <TableCell className="text-emerald-500 font-semibold text-sm">₹{Number(row.amount).toLocaleString()}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.date}</TableCell>
                        <TableCell className="text-muted-foreground text-xs max-w-[200px] truncate">{row.reason}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            ) : activeReport === 'collection' ? (
              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.map((item, idx) => (
                  <div key={idx} className="p-6 bg-card border border-border rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground mb-2">{item.label}</div>
                    <div className="text-2xl font-bold text-foreground">
                      {item.type === 'currency' ? `₹${Number(item.value).toLocaleString()}` : item.value}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-20">
                <BarChart3 size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-muted-foreground font-bold text-lg">Report Template Under Development</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
