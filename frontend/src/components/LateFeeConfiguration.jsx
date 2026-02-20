import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Settings,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

export default function LateFeeConfiguration({ onBack, hideBackButton = false }) {
  const [lateFeeRule, setLateFeeRule] = useState({
    id: null,
    type: 'Percentage',
    is_enabled: false,
    grace_period: 7,
    amount: 0,
    is_recurring: false,
    recurring_frequency: 'Daily'
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'saving', 'success', 'error'

  useEffect(() => {
    fetchLateFeeRule();
  }, []);

  const fetchLateFeeRule = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/fees/late-fee/');
      const data = await response.json();
      if (data && data.length > 0) {
        setLateFeeRule(data[0]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching late fee rule:', error);
      setLoading(false);
    }
  };

  const handleFieldChange = (updates) => {
    if (!isEditing) return;
    setLateFeeRule(prev => ({ ...prev, ...updates }));
  };

  const saveConfiguration = async () => {
    setSaveStatus('saving');
    try {
      const method = lateFeeRule.id ? 'PUT' : 'POST';
      const url = lateFeeRule.id
        ? `http://localhost:8000/api/fees/late-fee/${lateFeeRule.id}/`
        : 'http://localhost:8000/api/fees/late-fee/';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lateFeeRule),
      });

      if (response.ok) {
        setSaveStatus('success');
        setIsEditing(false);
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (error) {
      console.error('Error updating late fee rule:', error);
      setSaveStatus('error');
    }
  };

  if (loading) {
    return (
      <div className="p-6 bg-background min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-background min-h-screen text-foreground">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            {!hideBackButton && (
              <Button
                variant="ghost"
                onClick={onBack}
                className="group flex items-center gap-2 px-8 py-2 border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span className="font-medium">Back</span>
              </Button>
            )}
            <div className="flex items-center space-x-3">
              <AlertCircle size={24} className="text-destructive" />
              <h1 className="text-xl font-semibold text-foreground">Late Fee Rules</h1>
            </div>
          </div>
          {saveStatus === 'success' && (
            <Badge variant="success" className="animate-in fade-in zoom-in">
              Saved Successfully
            </Badge>
          )}
          <Button
            onClick={isEditing ? saveConfiguration : () => setIsEditing(true)}
            variant={isEditing ? "default" : "outline"}
            className={cn(
              "flex items-center space-x-2 shadow-lg",
              isEditing
                ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20"
                : "border-border hover:bg-muted"
            )}
          >
            {isEditing ? (
              <>
                <Settings size={18} className="animate-spin" />
                <span>{saveStatus === 'saving' ? 'Saving...' : 'Save Rules'}</span>
              </>
            ) : (
              <>
                <Settings size={18} />
                <span>Configure</span>
              </>
            )}
          </Button>
        </div>

        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-card-foreground">Late Fee Settings</CardTitle>
            <CardDescription>Configure penalties for late fee payments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-10">
            <div className="space-y-6">
              <Label className="text-sm font-medium text-muted-foreground block">Late Fee Type</Label>
              <div className="grid grid-cols-2 gap-6">
                <button
                  onClick={() => handleFieldChange({ type: 'Percentage' })}
                  disabled={!isEditing}
                  className={cn(
                    "flex items-center p-6 rounded-lg border transition-all text-left",
                    lateFeeRule.type === 'Percentage'
                      ? "bg-primary/10 border-primary/50"
                      : "bg-background border-border hover:border-primary/30",
                    !isEditing && "opacity-60 cursor-not-allowed"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mr-5",
                    lateFeeRule.type === 'Percentage' ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  )}>
                    <span className="text-2xl font-bold">%</span>
                  </div>
                  <div>
                    <div className={cn("text-base font-bold", lateFeeRule.type === 'Percentage' ? "text-foreground" : "text-muted-foreground")}>Percentage</div>
                    <div className="text-xs text-muted-foreground">% of pending amount</div>
                  </div>
                </button>
                <button
                  onClick={() => handleFieldChange({ type: 'Fixed' })}
                  disabled={!isEditing}
                  className={cn(
                    "flex items-center p-6 rounded-lg border transition-all text-left",
                    lateFeeRule.type === 'Fixed'
                      ? "bg-primary/10 border-primary/50"
                      : "bg-background border-border hover:border-primary/30",
                    !isEditing && "opacity-60 cursor-not-allowed"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mr-5",
                    lateFeeRule.type === 'Fixed' ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  )}>
                    <span className="text-2xl font-bold">₹</span>
                  </div>
                  <div>
                    <div className={cn("text-base font-bold", lateFeeRule.type === 'Fixed' ? "text-foreground" : "text-muted-foreground")}>Fixed Amount</div>
                    <div className="text-xs text-muted-foreground">Fixed late fee</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-base font-bold text-foreground">Enable Late Fee</div>
                  <div className="text-sm text-muted-foreground">Automatically apply late fee after due date</div>
                </div>
                <Switch
                  checked={lateFeeRule.is_enabled}
                  onCheckedChange={(c) => handleFieldChange({ is_enabled: c })}
                  disabled={!isEditing}
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grace Period (Days)</Label>
                  <Input
                    type="number"
                    value={lateFeeRule.grace_period}
                    onChange={(e) => handleFieldChange({ grace_period: e.target.value })}
                    readOnly={!isEditing}
                    className={cn(
                      !isEditing && "opacity-60 cursor-default"
                    )}
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Late Fee Amount</Label>
                  <Input
                    type="number"
                    value={lateFeeRule.amount}
                    onChange={(e) => handleFieldChange({ amount: e.target.value })}
                    readOnly={!isEditing}
                    className={cn(
                      !isEditing && "opacity-60 cursor-default"
                    )}
                  />
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-base font-bold text-foreground">Recurring Late Fee</div>
                    <div className="text-sm text-muted-foreground">Apply repeatedly after grace period</div>
                  </div>
                  <Switch
                    checked={lateFeeRule.is_recurring}
                    onCheckedChange={(c) => handleFieldChange({ is_recurring: c })}
                    disabled={!isEditing}
                  />
                </div>

                {lateFeeRule.is_recurring && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4 flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-300">
                    <span className="text-sm font-medium text-muted-foreground">Frequency</span>
                    <ToggleGroup
                      type="single"
                      value={lateFeeRule.recurring_frequency}
                      onValueChange={(val) => val && handleFieldChange({ recurring_frequency: val })}
                      disabled={!isEditing}
                    >
                      {['Daily', 'Weekly', 'Monthly'].map((freq) => (
                        <ToggleGroupItem
                          key={freq}
                          value={freq}
                          aria-label={freq}
                          className={cn(
                            "px-4 py-1.5 h-auto text-xs font-bold transition-all",
                            lateFeeRule.recurring_frequency === freq
                              ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {freq}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}