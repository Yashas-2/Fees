import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Calendar,
  Trash2,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Textarea } from './ui/textarea';

export default function AddInstallmentSchedule({ onBack, editData }) {
  const [scheduleName, setScheduleName] = useState(editData?.name || '');
  const [description, setDescription] = useState(editData?.description || '');
  const [installments, setInstallments] = useState(editData?.installments || [
    { id: 1, name: 'Installment 1', percentage: 40, dueDate: 'At Admission' },
    { id: 2, name: 'Installment 2', percentage: 30, dueDate: '' },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addInstallment = () => {
    setInstallments([
      ...installments,
      { id: Date.now(), name: `Installment ${installments.length + 1}`, percentage: 0, dueDate: '' }
    ]);
  };

  const removeInstallment = (id) => {
    setInstallments(installments.filter(inst => inst.id !== id));
  };

  const updateInstallment = (id, field, value) => {
    setInstallments(installments.map(inst =>
      inst.id === id ? { ...inst, [field]: value } : inst
    ));
  };

  const totalPercentage = installments.reduce((sum, inst) => sum + (Number(inst.percentage) || 0), 0);

  const handleSave = async () => {
    if (!scheduleName) {
      alert('Please enter a schedule name');
      return;
    }
    if (totalPercentage !== 100) {
      alert('Total percentage must equal 100%');
      return;
    }

    setIsSubmitting(true);
    try {
      const method = editData?.id ? 'PUT' : 'POST';
      const url = editData?.id
        ? `http://localhost:8000/api/fees/installment-schedules/${editData.id}/`
        : 'http://localhost:8000/api/fees/installment-schedules/';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: scheduleName,
          description: description,
          installments: installments
        }),
      });

      if (response.ok) {
        onBack();
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Save failed:', errorData);
        alert(`Failed to save schedule: ${errorData.error || response.statusText}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Connection error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 bg-background min-h-screen text-foreground">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="group flex items-center gap-2 px-8 py-2 border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="font-medium">Back</span>
            </Button>
            <h1 className="text-2xl font-bold text-foreground">{editData ? 'Edit' : 'Create'} Installment Schedule</h1>
          </div>
          <Button
            onClick={handleSave}
            disabled={isSubmitting}
            className={cn(
              "flex items-center space-x-2 bg-primary px-6 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors text-primary-foreground shadow-lg shadow-primary/20",
              isSubmitting && "opacity-50 cursor-not-allowed"
            )}
          >
            <Save size={18} />
            <span>{isSubmitting ? 'Saving...' : (editData ? 'Update Schedule' : 'Save Schedule')}</span>
          </Button>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Schedule Name *</Label>
                  <Input
                    type="text"
                    value={scheduleName}
                    onChange={(e) => setScheduleName(e.target.value)}
                    placeholder="e.g., Standard 3-Step Installment"
                    className="w-full bg-background border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe this installment plan..."
                    rows={3}
                    className="resize-none"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Installments Table */}
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-card-foreground flex items-center">
                  <Clock className="mr-2 text-primary" size={20} />
                  Installment Breakdown
                </h3>
                <Button
                  onClick={addInstallment}
                  variant="ghost"
                  className="text-primary hover:text-primary/80 hover:bg-primary/10 text-sm font-bold flex items-center"
                >
                  <Plus size={16} className="mr-1" />
                  Add Installment
                </Button>
              </div>

              <div className="space-y-4">
                {installments.map((inst, index) => (
                  <div key={inst.id} className="grid grid-cols-12 gap-4 items-center bg-muted/30 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors">
                    <div className="col-span-1 text-muted-foreground font-bold">{index + 1}</div>
                    <div className="col-span-4">
                      <Input
                        type="text"
                        value={inst.name}
                        onChange={(e) => updateInstallment(inst.id, 'name', e.target.value)}
                        placeholder="Name"
                        className="w-full bg-transparent border-none text-sm focus:ring-0 text-foreground p-0 shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div className="col-span-3 flex items-center">
                      <Input
                        type="number"
                        value={inst.percentage}
                        onChange={(e) => updateInstallment(inst.id, 'percentage', e.target.value)}
                        className="w-16 bg-transparent border-none text-sm focus:ring-0 text-foreground p-0 text-right shadow-none focus-visible:ring-0"
                      />
                      <span className="ml-1 text-muted-foreground">%</span>
                    </div>
                    <div className="col-span-3">
                      <Input
                        type="text"
                        value={inst.dueDate}
                        onChange={(e) => updateInstallment(inst.id, 'dueDate', e.target.value)}
                        placeholder="Due Date/Event"
                        className="w-full bg-transparent border-none text-sm focus:ring-0 text-foreground p-0 shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button onClick={() => removeInstallment(inst.id)} className="text-muted-foreground hover:text-destructive transition-colors p-1 rounded-md hover:bg-destructive/10">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-between items-center px-4 pt-4 border-t border-border">
                <span className="text-muted-foreground text-sm font-medium">Total Percentage</span>
                <div className={cn(
                  "text-lg font-bold",
                  totalPercentage === 100 ? "text-primary-green" : "text-destructive"
                )}>
                  {totalPercentage}%
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}