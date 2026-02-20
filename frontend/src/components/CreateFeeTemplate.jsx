import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Layers,
  X,
  ChevronDown,
  GripVertical,
  Trash2,
  Search,
  ChevronsUpDown,
  Calendar,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

export default function CreateFeeTemplate({ onBack, editData }) {
  const [templateName, setTemplateName] = useState(editData?.name || '');
  const [academicYear, setAcademicYear] = useState(editData?.academic_year || '2025-26');
  const [description, setDescription] = useState(editData?.description || '');
  const [isActive, setIsActive] = useState(editData ? editData.is_active : true);
  const [selectedGroups, setSelectedGroups] = useState(editData?.applicable_to || ['All Students']);
  const [feeHeads, setFeeHeads] = useState(editData?.fee_heads || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lateFeeType, setLateFeeType] = useState('Percentage');
  const [enableLateFee, setEnableLateFee] = useState(false);
  const [recurringLateFee, setRecurringLateFee] = useState(false);
  const [installments, setInstallments] = useState([]);
  const dropdownRef = useRef(null);

  const handleSave = async () => {
    if (!templateName) {
      alert('Please enter a template name');
      return;
    }

    setIsSubmitting(true);
    try {
      const url = editData
        ? `http://localhost:8000/api/fees/templates/${editData.id}/`
        : 'http://localhost:8000/api/fees/templates/';

      const method = editData ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: templateName,
          academic_year: academicYear,
          is_active: isActive,
          description: description,
          amount: totalAmount,
          fee_heads: feeHeads,
          applicable_to: selectedGroups
        }),
      });

      if (response.ok) {
        onBack();
      } else {
        const errorData = await response.json();
        alert(`Error: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      console.error('Error creating template:', error);
      alert('Failed to create template. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const addFeeHead = () => {
    setFeeHeads([...feeHeads, {
      id: Date.now(),
      name: '',
      amount: '',
      isOptional: false
    }]);
  };

  const updateFeeHead = (id, field, value) => {
    setFeeHeads(feeHeads.map(head =>
      head.id === id ? { ...head, [field]: value } : head
    ));
  };

  const removeFeeHead = (id) => {
    setFeeHeads(feeHeads.filter(head => head.id !== id));
  };

  const totalAmount = feeHeads.reduce((sum, head) =>
    sum + (Number(head.amount) || 0), 0
  );

  const studentGroups = [
    'All Students', 'B.Tech', 'M.Tech', 'MBA', 'MCA',
    'First Year', 'Second Year', 'Third Year', 'Fourth Year',
    'Boys Hostel', 'Girls Hostel', 'Day Scholar'
  ];

  return (
    <div className="p-8 bg-background min-h-screen text-foreground pb-20 scrollbar-custom overflow-y-auto h-full">

      {/* Header */}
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
          <h1 className="text-xl font-semibold text-foreground tracking-tight">{editData ? 'Update Fee Template' : 'Create Fee Template'}</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={onBack}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSubmitting}
            className="shadow-lg shadow-primary/20"
          >
            <Save size={18} className="mr-2" />
            <span>{isSubmitting ? 'Saving...' : (editData ? 'Update Template' : 'Create Template')}</span>
          </Button>
        </div>
      </div>

      <div className="space-y-6 max-w-[1400px] mx-auto">
        {/* Basic Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label>Template Name *</Label>
                <Input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="e.g., B.Tech First Year Fee"
                />
              </div>
              <div className="space-y-2">
                <Label>Academic Year</Label>
                <Input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="2025-26"
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex items-center space-x-3 h-10">
                  <Switch
                    checked={isActive}
                    onCheckedChange={setIsActive}
                  />
                  <span className="text-sm text-muted-foreground">{isActive ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of this fee template..."
                rows={4}
                className="resize-none"
              />
            </div>
          </CardContent>
        </Card>

        {/* Fee Heads Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
            <div className="flex items-center space-x-3">
              <Layers size={20} className="text-primary" />
              <CardTitle>Fee Heads</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={addFeeHead}
            >
              <Plus size={16} className="mr-2" />
              <span>Add Fee Head</span>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-6">
              {feeHeads.map((head, index) => (
                <div
                  key={head.id}
                  className="bg-muted/30 border border-border rounded-lg p-3 flex items-center space-x-4"
                >
                  <div className="flex items-center space-x-3 text-muted-foreground">
                    <GripVertical size={16} className="opacity-50" />
                    <span className="text-sm">{index + 1}.</span>
                  </div>

                  <div className="flex-1 flex items-center space-x-4">
                    <div className="flex-1">
                      <Input
                        type="text"
                        value={head.name}
                        onChange={(e) => updateFeeHead(head.id, 'name', e.target.value)}
                        placeholder="Fee head name"
                      />
                    </div>
                    <div className="relative w-48">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                      <Input
                        type="number"
                        value={head.amount}
                        onChange={(e) => updateFeeHead(head.id, 'amount', e.target.value)}
                        placeholder="Amount"
                        className="pl-7"
                      />
                    </div>

                    <div className="flex items-center space-x-3">
                      <Switch
                        checked={head.isOptional}
                        onCheckedChange={(checked) => updateFeeHead(head.id, 'isOptional', checked)}
                      />
                      <span className="text-xs text-muted-foreground">Optional</span>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFeeHead(head.id)}
                      className="text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}

              {feeHeads.length === 0 && (
                <div className="py-10 border-b border-border/20 flex flex-col items-center justify-center text-center">
                  <Layers size={40} className="text-muted-foreground mb-3" />
                  <h3 className="text-muted-foreground text-sm font-medium">No fee heads added yet.</h3>
                </div>
              )}
            </div>

            <div className="flex justify-end items-center space-x-3 pr-2">
              <span className="text-xl font-bold text-foreground">Total Amount:</span>
              <span className="text-2xl font-bold text-primary flex items-center">
                <span className="mr-1 text-primary font-bold">₹</span>
                {totalAmount.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Applicable To Section */}
        <Card>
          <CardHeader>
            <CardTitle>Applicable To</CardTitle>
            <CardDescription>Select which student groups this fee template applies to:</CardDescription>
          </CardHeader>
          <CardContent>
            <ToggleGroup type="multiple" value={selectedGroups} onValueChange={setSelectedGroups} className="flex flex-wrap gap-2 justify-start">
              {studentGroups.map(group => (
                <ToggleGroupItem
                  key={group}
                  value={group}
                  aria-label={group}
                  variant="outline"
                  className="rounded-full px-3 py-1.5 text-xs h-auto data-[state=on]:bg-primary/10 data-[state=on]:border-primary data-[state=on]:text-primary"
                >
                  {group}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </CardContent>
        </Card>

        {/* Footer Actions */}
        <div className="flex justify-end items-center space-x-3 pt-4">
          <Button
            variant="outline"
            onClick={onBack}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSubmitting}
            className="shadow-lg shadow-primary/20"
          >
            <Save size={18} className="mr-2" />
            <span>{isSubmitting ? 'Saving...' : (editData ? 'Update Template' : 'Create Template')}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
