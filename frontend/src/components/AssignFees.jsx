import React, { useState, useEffect } from 'react';
import {
  Search,
  UserPlus,
  Library,
  FileText,
  ArrowRight,
  CheckCircle2,
  School,
  Users,
  Zap,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProductionTable from './ui/production-table/ProductionTable';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function AssignFees() {
  const [currentStep, setCurrentStep] = useState(1);
  const [recipientType, setRecipientType] = useState('batch'); // 'batch' or 'individual'
  const [templates, setTemplates] = useState([]);
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedRecipients, setSelectedRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTemplate, setSearchTemplate] = useState('');
  const [searchRecipient, setSearchRecipient] = useState('');
  const [assigning, setAssigning] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [templatesRes, batchesRes, studentsRes] = await Promise.all([
        fetch('http://localhost:8000/api/fees/templates/'),
        fetch('http://localhost:8000/api/fees/batches/'),
        fetch('http://localhost:8000/api/fees/students/')
      ]);

      const templatesData = await templatesRes.json();
      const batchesData = await batchesRes.json();
      const studentsData = await studentsRes.json();

      setTemplates(templatesData);
      setBatches(batchesData);
      setStudents(studentsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    if (currentStep === 1) setCurrentStep(2);
  };

  const toggleRecipientSelection = (id) => {
    setSelectedRecipients(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleAssignFees = async () => {
    if (!selectedTemplate || selectedRecipients.length === 0) return;

    setAssigning(true);
    setStatus(null);
    try {
      const results = await Promise.all(selectedRecipients.map(id =>
        fetch('http://localhost:8000/api/fees/assignments/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            template: selectedTemplate.id,
            recipient_type: recipientType === 'batch' ? 'Batch' : 'Student',
            batch: recipientType === 'batch' ? id : null,
            student: recipientType === 'individual' ? id : null
          })
        }).then(async res => {
          let data;
          const text = await res.text();
          try {
            data = JSON.parse(text);
          } catch (e) {
            console.error('Non-JSON response:', text);
            throw new Error(`Server Error: ${res.status} ${res.statusText}`);
          }
          if (!res.ok) throw new Error(data.error || 'Failed to assign');
          return data;
        })
      ));

      setStatus({
        type: 'success',
        message: `Successfully assigned ${selectedTemplate.name}. Ledger entries and installments generated for ${selectedRecipients.length} recipients. Notifications sent.`
      });
      setSelectedRecipients([]);
      setSelectedTemplate(null);
      setCurrentStep(1);
      setTimeout(() => setStatus(null), 10000);
    } catch (error) {
      console.error('Error assigning fees:', error);
      setStatus({ type: 'error', message: error.message || 'Failed to assign fees. Please try again.' });
    } finally {
      setAssigning(false);
    }
  };

  const filteredTemplates = templates.filter(t =>
    t.name.toLowerCase().includes(searchTemplate.toLowerCase())
  );

  const filteredRecipients = (recipientType === 'batch' ? batches : students).filter(r => {
    if (recipientType === 'individual' && !searchRecipient.trim()) return false;
    if (!searchRecipient.trim()) return true;
    const name = recipientType === 'batch' ? r.name : `${r.first_name} ${r.last_name}`;
    return name.toLowerCase().includes(searchRecipient.toLowerCase());
  });

  // Batch columns for DataTable
  const batchColumns = React.useMemo(() => [
    {
      key: 'actions',
      label: 'Actions',
      width: 80,
      minWidth: 80,
      sortable: false,
      render: (_, batch) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => console.log('Edit', batch)}>
              <Edit className="mr-2 h-4 w-4" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-600" onClick={() => console.log('Delete', batch)}>
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
    {
      key: 'name',
      label: 'Batch Name',
      width: 250,
      minWidth: 200,
      sortable: true,
      render: (name) => <span className="font-medium text-foreground">{name}</span>
    },
    {
      key: 'branch_name',
      label: 'Branch Name',
      width: 200,
      minWidth: 150,
      sortable: true,
    },
    {
      key: 'student_count',
      label: 'Enrollment',
      width: 150,
      minWidth: 100,
      sortable: true,
      render: (count) => (
        <Badge variant="secondary" className="font-normal">
          {count || 0} Students
        </Badge>
      )
    },
    {
      key: 'created_by',
      label: 'Created By',
      width: 130,
      minWidth: 100,
      sortable: true,
      render: (by) => (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
            {by.charAt(0)}
          </div>
          <span>{by}</span>
        </div>
      )
    }
  ], []);

  // Transform batches data to include missing fields
  const tableData = React.useMemo(() => {
    return filteredRecipients.map(batch => ({
      ...batch,
      branch_name: batch.branch_name || 'Computer Science', // Dummy data
      created_by: batch.created_by || 'Admin', // Dummy data
      student_count: batch.student_count || 42 // Fixed dummy data to avoid flickering
    }));
  }, [filteredRecipients]);

  const handleBatchSelection = (selectedRows) => {
    const ids = selectedRows.map(row => row.id);
    setSelectedRecipients(ids);
  };

  const renderBatchCard = (batch, index, { isSelected, toggleSelection }) => (
    <Card
      key={batch.id}
      onClick={toggleSelection}
      className={cn(
        "cursor-pointer transition-all duration-200 border-l-4 hover:shadow-md bg-card",
        isSelected
          ? "border-l-blue-500 ring-1 ring-blue-500/20 bg-blue-50/10 dark:bg-blue-900/10"
          : "border-l-transparent hover:border-l-gray-300 dark:hover:border-l-gray-700"
      )}
    >
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-foreground tracking-tight line-clamp-1">{batch.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-normal">
                {batch.branch_name}
              </Badge>
            </div>
          </div>
          <div className={cn(
            "w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0",
            isSelected ? "bg-blue-500 border-blue-500 text-white" : "border-gray-300 dark:border-gray-600 text-transparent"
          )}>
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>{batch.student_count} Students</span>
          </div>
          <div className="flex items-center gap-1.5">
             <span>By {batch.created_by}</span>
          </div>
        </div>
      </div>
    </Card>
  );

  const steps = [
    { id: 1, title: 'Select Template', sub: 'Choose structure', icon: FileText },
    { id: 2, title: 'Select Recipients', sub: 'Choose audience', icon: Users },
    { id: 3, title: 'Review & Assign', sub: 'Final confirmation', icon: CheckCircle2 },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="lg:col-span-4 min-h-[550px] flex flex-col p-0 overflow-hidden bg-card border border-border rounded-lg shadow-sm">
              <CardHeader className="p-6 border-b border-border bg-muted/20">
                <div className="flex items-center space-x-3 mb-1.5">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-500" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground tracking-tight">Fee Templates</CardTitle>
                </div>
                <p className="text-xs text-muted-foreground font-medium ml-11">Select a template to assign to students</p>
              </CardHeader>

              <CardContent className="p-6 flex-1 flex flex-col bg-card">
                <div className="relative mb-6 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search structures..."
                    value={searchTemplate}
                    onChange={(e) => setSearchTemplate(e.target.value)}
                    className="pl-10 bg-background border-input h-10 rounded-lg text-sm"
                  />
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto max-h-[420px] pr-2 custom-scrollbar">
                  {filteredTemplates.length > 0 ? (
                    filteredTemplates.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => handleSelectTemplate(t)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-lg border transition-all duration-300 text-left group relative overflow-hidden",
                          selectedTemplate?.id === t.id
                            ? "bg-blue-500/5 border-blue-500/30 shadow-sm ring-1 ring-blue-500/20"
                            : "bg-card border-border hover:border-blue-500/30 hover:bg-blue-500/5"
                        )}
                      >
                        {selectedTemplate?.id === t.id && (
                          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
                        )}
                        <div className="flex items-center space-x-4">
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
                            selectedTemplate?.id === t.id
                              ? "bg-blue-500 text-white shadow-sm"
                              : "bg-muted text-muted-foreground group-hover:text-blue-500 group-hover:bg-blue-500/10"
                          )}>
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <div className={cn(
                                "text-sm font-semibold tracking-tight transition-colors",
                                selectedTemplate?.id === t.id ? "text-foreground" : "text-foreground/80 group-hover:text-foreground"
                              )}>
                                {t.name}
                              </div>
                              {t.category && (
                                <span className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-medium text-muted-foreground uppercase tracking-wider border border-border">
                                  {t.category}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="text-sm text-blue-500 font-semibold">₹{Number(t.amount).toLocaleString()}</span>
                              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{t.fee_heads?.length || 0} Components</span>
                            </div>
                          </div>
                        </div>
                        <div className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300",
                          selectedTemplate?.id === t.id
                            ? "bg-blue-500 text-white opacity-100"
                            : "bg-muted text-muted-foreground opacity-0 -rotate-90 group-hover:opacity-100 group-hover:rotate-0"
                        )}>
                          {selectedTemplate?.id === t.id ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <ArrowRight className="w-3 h-3" />
                          )}
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
                      <div className="w-16 h-16 bg-muted/50 rounded-lg flex items-center justify-center mb-4 border border-border/50">
                        <FileText className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h4 className="text-muted-foreground font-semibold mb-1 text-sm">No templates found</h4>
                      <p className="text-muted-foreground/70 text-xs max-w-[200px] leading-relaxed">Create templates first to assign them to students.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-8 bg-muted/10 border border-border/40 rounded-lg p-12 flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-50" />

              <div className="relative">
                <div className="w-20 h-20 bg-muted/60 rounded-lg flex items-center justify-center mb-6 border border-border/50 shadow-sm transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 group-hover:border-blue-500/30 group-hover:bg-muted">
                  <ArrowRight className="w-10 h-10 text-muted-foreground transition-all duration-700 group-hover:text-blue-500 group-hover:translate-x-1" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-foreground font-semibold text-xl tracking-tight">Ready for Next Step</h3>
                  <p className="text-muted-foreground text-sm max-w-[320px] mx-auto leading-relaxed">
                    Select a fee structure from the library to unlock recipient selection and final assignment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-4 space-y-6">
              <Card className="p-6 bg-card border border-border rounded-lg shadow-sm">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Selected Template</h3>
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white shadow-sm">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground tracking-tight">{selectedTemplate?.name}</div>
                    <div className="text-xs text-blue-500 font-semibold">₹{Number(selectedTemplate?.amount).toLocaleString()}</div>
                  </div>
                </div>
                <Button
                  onClick={() => setCurrentStep(1)}
                  variant="outline"
                  className="w-full mt-4"
                >
                  Change Template
                </Button>
              </Card>

              <Card className="p-6 bg-card border border-border rounded-lg shadow-sm">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Assignment Rules</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="mt-0.5 p-1 bg-blue-500/10 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">Fees will be added to student ledger immediately upon assignment.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-0.5 p-1 bg-blue-500/10 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">Automatic notifications will be sent via Email and SMS to guardians.</p>
                  </div>
                </div>
              </Card>

              {/* EduExpert.ai Integration Info */}
              <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-6 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 transition-transform duration-500 group-hover:scale-110">
                  <Zap className="w-12 h-12 text-blue-500" />
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Zap className="w-4 h-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground tracking-tight">Integrated Source</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
                  Data is synced in real-time from <span className="text-blue-500 font-semibold">EduExpert.ai</span>. All batches and student records are always up-to-date.
                </p>
              </div>
            </div>

            <Card className="lg:col-span-8 min-h-[550px] flex flex-col p-0 overflow-hidden bg-card border-border rounded-lg">
              <CardHeader className="p-8 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center space-x-3 mb-1">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <Users className="w-5 h-5 text-blue-500" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-foreground tracking-tight">Select Recipients</CardTitle>
                  </div>
                  <p className="text-muted-foreground text-xs font-medium ml-12">Choose from <span className="text-blue-500 font-semibold">EduExpert.ai</span> database</p>
                </div>

                <Tabs value={recipientType} onValueChange={(val) => { setRecipientType(val); setSelectedRecipients([]); }}>
                  <TabsList>
                    <TabsTrigger value="batch" className="flex items-center gap-2">
                      <Library size={16} />
                      <span>By Batch</span>
                    </TabsTrigger>
                    <TabsTrigger value="individual" className="flex items-center gap-2">
                      <UserPlus size={16} />
                      <span>Individual</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col overflow-hidden">
                {recipientType === 'batch' ? (
                  <div className="flex-1 overflow-auto p-0 custom-scrollbar">
                    <ProductionTable
                      data={tableData}
                      columns={batchColumns}
                      selectable={true}
                      resizableColumns={true}
                      onSelectionChange={handleBatchSelection}
                      pagination={true}
                      pageSizeOptions={[5, 10, 20]}
                      itemsPerPage={10}
                      searchPlaceholder="Search batches..."
                      emptyMessage="No batches found"
                      selectedRowKeys={selectedRecipients}
                      primaryKey="id"
                      onRefresh={fetchData}
                    />
                  </div>
                ) : (
                  <>
                    <div className="relative p-8 pb-4">
                      <Search className="absolute left-12 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        type="text"
                        placeholder="Search students from EduExpert.ai..."
                        value={searchRecipient}
                        onChange={(e) => setSearchRecipient(e.target.value)}
                        className="pl-10 bg-background border-input h-10 rounded-lg text-sm"
                      />
                    </div>

                    <div className="flex-1 overflow-y-auto max-h-[350px] px-8 pb-8 custom-scrollbar">
                      {recipientType === 'individual' && !searchRecipient.trim() ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-60">
                          <div className="w-16 h-16 bg-muted/50 rounded-lg flex items-center justify-center mb-4 border border-border/50">
                            <Search className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <h4 className="text-muted-foreground font-semibold mb-1 text-sm">Start searching</h4>
                          <p className="text-muted-foreground/70 text-xs max-w-[200px] leading-relaxed">
                            Type to find students to assign fees.
                          </p>
                        </div>
                      ) : filteredRecipients.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {filteredRecipients.map((r) => (
                            <button
                              key={r.id}
                              onClick={() => toggleRecipientSelection(r.id)}
                              className={cn(
                                "flex items-center space-x-4 p-4 rounded-lg border transition-all duration-300 text-left group",
                                selectedRecipients.includes(r.id)
                                  ? "bg-blue-500/5 border-blue-500/30 shadow-sm ring-1 ring-blue-500/20"
                                  : "bg-card border-border hover:border-blue-500/30 hover:bg-blue-500/5"
                              )}
                            >
                              <div className={cn(
                                "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 border",
                                selectedRecipients.includes(r.id)
                                  ? "bg-blue-500 border-blue-500 text-white shadow-sm"
                                  : "bg-muted border-border text-muted-foreground group-hover:text-blue-500 group-hover:bg-blue-500/10"
                              )}>
                                <UserPlus size={18} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                  <span className={cn(
                                    "font-semibold truncate",
                                    selectedRecipients.includes(r.id) ? "text-foreground" : "text-foreground/80"
                                  )}>
                                    {r.first_name} {r.last_name}
                                  </span>
                                  {selectedRecipients.includes(r.id) && (
                                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                  )}
                                </div>
                                <div className="text-xs text-muted-foreground truncate">
                                  {r.usn || r.email}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center py-12">
                          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-3">
                            <Search className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <p className="text-sm text-muted-foreground">No students found matching "{searchRecipient}"</p>
                        </div>
                      )}
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between p-4 border-t border-border bg-muted/5 mt-auto shadow-[0_-1px_2px_rgba(0,0,0,0.03)] z-10 relative">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold transition-colors flex items-center gap-2",
                      selectedRecipients.length > 0 ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : "bg-muted text-muted-foreground"
                    )}>
                      {selectedRecipients.length > 0 && <CheckCircle2 className="w-3 h-3" />}
                      {selectedRecipients.length} Selected
                    </div>
                    <span className="text-xs text-muted-foreground hidden sm:inline border-l border-border pl-3">
                      Recipients for <span className="font-medium text-foreground">{selectedTemplate?.name}</span>
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-foreground hover:bg-muted"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setCurrentStep(3)}
                      disabled={selectedRecipients.length === 0}
                      size="sm"
                      className={cn(
                        "transition-all duration-300 font-medium px-4",
                        selectedRecipients.length > 0 
                          ? "bg-primary text-primary-foreground shadow-md hover:shadow-lg hover:scale-[1.02] hover:bg-primary/90" 
                          : "opacity-50 cursor-not-allowed bg-muted text-muted-foreground"
                      )}
                    >
                      <span>Review & Assign</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 3:
        return (
          <div className="lg:col-span-12 max-w-2xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500">
            <Card className="rounded-lg overflow-hidden p-0 bg-card border border-border">
              <div className="p-8 border-b border-border bg-gradient-to-br from-blue-500/5 via-transparent to-transparent">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-sm">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-foreground tracking-tight">Review Assignment</CardTitle>
                    <p className="text-muted-foreground text-sm font-medium mt-1">Please confirm the details below</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fee Template</span>
                    <div className="text-base font-semibold text-foreground tracking-tight">{selectedTemplate?.name}</div>
                    <div className="text-sm text-blue-500 font-semibold">₹{Number(selectedTemplate?.amount).toLocaleString()} per student</div>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recipients</span>
                    <div className="text-base font-semibold text-foreground tracking-tight">{selectedRecipients.length} {recipientType === 'batch' ? 'Batches' : 'Students'}</div>
                    <div className="text-xs text-muted-foreground font-medium">Source: EduExpert.ai</div>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-8">
                <div className="p-5 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-start space-x-4">
                  <div className="p-1.5 bg-orange-500/20 rounded-md text-orange-600 flex-shrink-0">
                    <AlertCircle size={18} />
                  </div>
                  <p className="text-xs text-orange-700/80 leading-relaxed font-medium">
                    Confirming this will immediately generate fee invoices for all {selectedRecipients.length} selected recipients. This action is tracked in the system audit logs.
                  </p>
                </div>

                <div className="flex flex-col space-y-4">
                  <Button
                    onClick={handleAssignFees}
                    disabled={assigning}
                    variant="default"
                    size="lg"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {assigning ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mr-3" />
                        <span>Processing Assignment...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm & Assign Fees</span>
                        <ArrowRight size={18} className="ml-3" />
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(2)}
                    disabled={assigning}
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    Back to Selection
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        );
      case 4:
        return (
          <div className="col-span-12 flex flex-col items-center justify-center min-h-[400px] text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 ring-8 ring-emerald-500/5">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3">Assignment Complete!</h2>
            <p className="text-muted-foreground max-w-md mb-8 text-lg">
              Fees have been successfully assigned to the selected {recipientType === 'batch' ? 'batches' : 'students'}.
            </p>
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setCurrentStep(1);
                  setSelectedRecipients([]);
                  setSelectedTemplate(null);
                }}
              >
                Assign More
              </Button>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90"
                onClick={() => window.location.href = '/fees/dashboard'}
              >
                Go to Dashboard
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-10 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground tracking-tight">Assign Fees</h1>
          <p className="text-xs text-muted-foreground mt-2">Assign fee templates to batches or individual students</p>
        </div>

        {/* Stepper */}
        <div className="w-full bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between w-full max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                    currentStep === step.id
                      ? "bg-blue-500/10 text-blue-500 shadow-sm ring-1 ring-blue-500/20"
                      : currentStep > step.id
                        ? "bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20"
                        : "bg-muted text-muted-foreground border border-border"
                  )}>
                    {currentStep > step.id ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                  </div>
                  <div className="hidden sm:block">
                    <p className={cn(
                      "text-sm font-semibold leading-none mb-1",
                      currentStep === step.id ? "text-foreground" : "text-muted-foreground"
                    )}>{step.title}</p>
                    <p className="text-xs text-muted-foreground font-medium leading-none">{step.sub}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="mx-8 text-muted-foreground/30">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {status && (
        <div className={cn(
          "p-4 rounded-lg border animate-in slide-in-from-top-2 duration-300 flex items-center space-x-3 shadow-sm",
          status.type === 'success' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600" : "bg-red-500/10 border-red-500/20 text-red-600"
        )}>
          {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span className="text-sm font-semibold tracking-tight">{status.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {loading ? (
          <div className="lg:col-span-12 flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4" />
            <p className="text-muted-foreground font-semibold animate-pulse text-sm">Connecting to EduExpert.ai...</p>
          </div>
        ) : (
          renderStepContent()
        )}
      </div>
    </div>
  );
}
