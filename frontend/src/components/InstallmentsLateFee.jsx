import React, { useState, useEffect } from 'react';
import {
  Plus,
  Calendar,
  ArrowLeft,
  Clock,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AddInstallmentSchedule from './AddInstallmentSchedule';

export default function InstallmentsLateFee({ onBack }) {
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/fees/installment-schedules/');
      const data = await response.json();
      setSchedules(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching schedules:', error);
      setLoading(false);
    }
  };

  if (showAddSchedule || editingSchedule) {
    return <AddInstallmentSchedule
      editData={editingSchedule}
      onBack={() => {
        setShowAddSchedule(false);
        setEditingSchedule(null);
        fetchSchedules();
      }}
    />;
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="group flex items-center gap-2 px-8 py-2 border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="font-medium">Back</span>
          </Button>
          <div>
            <h1 className="text-xl font-semibold text-foreground tracking-tight">Installment Schedules</h1>
            <p className="text-xs text-muted-foreground mt-2">Configure payment schedules</p>
          </div>
        </div>
        <Button
          onClick={() => setShowAddSchedule(true)}
          className="shadow-lg shadow-primary/20"
        >
          <Plus size={18} className="mr-2" />
          Add Schedule
        </Button>
      </div>

      <div className="space-y-6">
          {loading ? (
            <div className="bg-card border border-border rounded-lg p-20 flex justify-center items-center shadow-sm">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-muted-foreground text-sm font-medium">Loading schedules...</p>
              </div>
            </div>
          ) : schedules.length === 0 ? (
            <div className="bg-muted/20 border border-dashed border-border rounded-lg p-20 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Calendar className="text-muted-foreground w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">No Installment Schedules</h3>
              <p className="text-muted-foreground max-w-sm mt-2 mb-6">
                Create installment plans to allow students to pay fees in parts.
              </p>
              <Button
                onClick={() => setShowAddSchedule(true)}
              >
                <Plus size={16} className="mr-2" />
                Create First Schedule
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schedules.map((schedule) => (
                <Card
                  key={schedule.id}
                  className="group hover:border-primary/50 transition-all shadow-sm hover:shadow-md cursor-pointer relative"
                  onClick={() => setEditingSchedule(schedule)}
                >
                  <CardContent className="p-6">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-2 bg-muted rounded-full hover:bg-primary/10 hover:text-primary">
                        <Settings size={16} />
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-foreground mb-2 pr-8">{schedule.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-6 h-10">
                      {schedule.description || "No description provided"}
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Installments</span>
                        <Badge variant="secondary" className="font-mono">{schedule.installments?.length || 0}</Badge>
                      </div>

                      <div className="pt-2 border-t border-border space-y-2">
                        {schedule.installments?.slice(0, 4).map((inst, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                             <span className="font-medium text-foreground truncate max-w-[120px]" title={inst.name}>
                               {inst.name}
                             </span>
                             <div className="flex items-center gap-2">
                               <span className="font-semibold text-primary">{inst.percentage}%</span>
                               <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                                 {inst.dueDate || inst.due_date || 'N/A'}
                               </span>
                             </div>
                          </div>
                        ))}
                        {(schedule.installments?.length || 0) > 4 && (
                          <p className="text-[10px] text-center text-muted-foreground pt-1">
                            + {schedule.installments.length - 4} more
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                        <Clock size={12} />
                        <span>Updated recently</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <Button
                variant="ghost"
                onClick={() => setShowAddSchedule(true)}
                className="bg-muted/10 border border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-muted/30 transition-colors h-full min-h-[200px] whitespace-normal"
              >
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-3">
                  <Plus className="text-muted-foreground w-6 h-6" />
                </div>
                <span className="font-medium text-foreground">Add New Schedule</span>
              </Button>
            </div>
          )}
          
          {/* Sample Structure (Hidden when real data exists) */}
          {schedules.length === 0 && (
            <div className="bg-muted/10 border border-dashed border-border rounded-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Clock size={120} />
              </div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <h5 className="text-foreground font-bold text-lg mb-1">Sample Installment Structure</h5>
                  <p className="text-muted-foreground text-sm">Preview of how a standard plan looks</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingSchedule({
                      name: 'Standard 3-Installment Plan',
                      installments: [
                        { id: 1, name: 'Installment 1 (Admission)', percentage: 40, dueDate: 'At admission' },
                        { id: 2, name: 'Installment 2', percentage: 30, dueDate: 'Oct 15' },
                        { id: 3, name: 'Installment 3', percentage: 30, dueDate: 'Jan 15' }
                      ]
                    });
                  }}
                  className="text-primary hover:text-primary hover:bg-primary/10 border-primary/20"
                >
                  Use this Sample
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {[
                  { name: 'Installment 1 (Admission)', pct: '40%', date: 'At admission' },
                  { name: 'Installment 2', pct: '30%', date: 'Oct 15' },
                  { name: 'Installment 3', pct: '30%', date: 'Jan 15' }
                ].map((item, i) => (
                  <Card key={i} className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Step {i + 1}</span>
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">{item.pct}</Badge>
                      </div>
                      <h4 className="font-bold text-foreground text-sm mb-1">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">Due: {item.date}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
