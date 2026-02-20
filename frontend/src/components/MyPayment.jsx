import React, { useState } from 'react';
import {
  CreditCard,
  Search,
  User,
  Hash,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  IndianRupee,
  History,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '@/components/ui/table';

export default function MyPayment() {
  const [step, setStep] = useState('login'); // login, verification, payment, success
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [installments, setInstallments] = useState([]);
  const [credentials, setCredentials] = useState({ name: '', usn: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!credentials.name || !credentials.usn) {
      setError("Please enter both Name and USN");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/api/fees/students/verify-payment-access/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Student verification failed");
      }

      const data = await response.json();
      setStudentData(data.student);
      setInstallments(data.installments);
      setStep('verification');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProcessPayment = async (installment) => {
    setLoading(true);
    setError(null);
    try {
      // eduexpertai integration simulation
      const response = await fetch('http://localhost:8000/api/fees/collections/process-eduexpert-payment/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: studentData.id,
          installment_id: installment.id,
          amount: installment.total_amount - installment.paid_amount
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Payment processing failed");
      }

      setStep('success');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="p-8 max-w-2xl mx-auto animate-in zoom-in duration-500">
        <Card className="border-primary-green/20 bg-primary-green/5 backdrop-blur-sm text-center p-10">
          <div className="w-20 h-20 bg-primary-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-primary-green" size={40} />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground mb-2">Payment Successful!</CardTitle>
          <CardDescription className="text-muted-foreground text-lg mb-8">
            Your transaction has been processed securely through eduexpertai.
          </CardDescription>
          <div className="flex justify-center gap-4">
            <Button variant="outline" className="border-border text-muted-foreground" onClick={() => setStep('login')}>
              Make Another Payment
            </Button>
            <Button className="bg-primary-green hover:bg-primary-green/90 text-white" onClick={() => window.location.reload()}>
              Go to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground tracking-tight flex items-center gap-3">
            <CreditCard className="text-primary" size={32} />
            My Payment
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Secure fee payment gateway powered by eduexpertai</p>
        </div>
        <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary gap-2 px-4 py-2 rounded-full">
          <ShieldCheck size={16} />
          <span className="text-xs font-semibold uppercase tracking-wider">Secured by eduexpertai</span>
        </Badge>
      </div>

      {step === 'login' ? (
        <div className="max-w-md mx-auto mt-12">
          <Card className="border-border bg-card/40 backdrop-blur-md shadow-2xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl text-foreground">Student Verification</CardTitle>
              <CardDescription>Enter your official details to access fee records</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {error}
                  </AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input
                    placeholder="e.g. Rahul Sharma"
                    className="pl-10 bg-background/50 border-border text-foreground"
                    value={credentials.name}
                    onChange={(e) => setCredentials({ ...credentials, name: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">USN / Student ID</Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input
                    placeholder="e.g. 4MC21CS001"
                    className="pl-10 bg-background/50 border-border text-foreground font-mono"
                    value={credentials.usn}
                    onChange={(e) => setCredentials({ ...credentials, usn: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-2">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11"
                disabled={loading}
                onClick={handleLogin}
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <ArrowRight className="mr-2" />}
                Verify & Continue
              </Button>
            </CardFooter>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-border bg-card/40">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground uppercase tracking-widest">Student Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold text-xl">
                    {studentData.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-foreground font-bold text-lg">{studentData.name}</h3>
                    <p className="text-muted-foreground font-mono text-sm">{studentData.usn}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Batch</span>
                    <span className="text-foreground font-medium">{studentData.batch}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Academic Year</span>
                    <span className="text-foreground font-medium">2025-26</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Info size={16} className="text-primary" />
                  <CardTitle className="text-xs font-bold text-primary uppercase">Payment Policy</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Payments are processed instantly. Please do not close the window during transaction.
                  Digital receipts will be sent to your registered email address.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-card border-border p-4 flex flex-col justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Due</span>
                <div className="text-2xl font-bold text-foreground mt-2">
                  ₹{installments.reduce((acc, curr) => acc + Number(curr.total_amount), 0).toLocaleString()}
                </div>
              </Card>
              <Card className="bg-card border-border p-4 flex flex-col justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Paid Amount</span>
                <div className="text-2xl font-bold text-emerald-600 mt-2">
                  ₹{installments.reduce((acc, curr) => acc + Number(curr.paid_amount), 0).toLocaleString()}
                </div>
              </Card>
              <Card className="bg-card border-border p-4 flex flex-col justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Outstanding</span>
                <div className="text-2xl font-bold text-destructive mt-2">
                  ₹{installments.reduce((acc, curr) => acc + (Number(curr.total_amount) - Number(curr.paid_amount)), 0).toLocaleString()}
                </div>
              </Card>
            </div>

            <Card className="border-border bg-card/40 overflow-hidden">
              <CardHeader className="bg-muted/60 border-b border-border">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-foreground">Pending Installments</CardTitle>
                  <Badge className="bg-destructive/20 text-destructive border-destructive/20">
                    {installments.length} Pending
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border bg-muted/30">
                      <TableHead className="text-muted-foreground font-bold uppercase text-[10px]">Installment Name</TableHead>
                      <TableHead className="text-muted-foreground font-bold uppercase text-[10px]">Due Date</TableHead>
                      <TableHead className="text-muted-foreground font-bold uppercase text-[10px] text-right">Balance</TableHead>
                      <TableHead className="text-muted-foreground font-bold uppercase text-[10px] text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {installments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="py-12 text-center text-muted-foreground font-medium">
                          All fees are paid! No pending installments found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      installments.map((inst) => (
                        <TableRow key={inst.id} className="border-border hover:bg-muted/20">
                          <TableCell className="font-bold text-foreground py-4">{inst.name}</TableCell>
                          <TableCell className="text-muted-foreground">{new Date(inst.due_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right text-destructive font-bold">
                            ₹{(inst.total_amount - inst.paid_amount).toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-8"
                              onClick={() => handleProcessPayment(inst)}
                              disabled={loading}
                            >
                              Pay Now
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between p-4 bg-card/40 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <History size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Need payment history?</h4>
                  <p className="text-xs text-muted-foreground">View all your past transactions</p>
                </div>
              </div>
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5">
                View History
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
