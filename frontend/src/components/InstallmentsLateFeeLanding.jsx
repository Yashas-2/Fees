import React from 'react';
import { Calendar, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function InstallmentsLateFeeLanding({ onManageInstallments, onManageLateFee }) {
  return (
    <div className="p-8 bg-background flex items-start justify-center h-full">
      <div className="w-full max-w-[1400px] space-y-6">
        <div className="mb-2">
          <h1 className="text-xl font-semibold text-foreground tracking-tight">Installments & Late Fee</h1>
          <p className="text-xs text-muted-foreground mt-2">Manage payment schedules and late fee policies across all templates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Installment Schedules Card */}
                <Card className="border-border bg-card shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-10 flex flex-col items-start h-full">
                    <div className="flex items-center space-x-4 mb-5">
                      <div className="p-2.5 bg-blue-500/10 rounded-lg">
                        <Calendar className="text-blue-500 w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground tracking-tight">Installment Management</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-8 leading-relaxed font-normal flex-grow">
                      Add, edit, and manage installment schedules for different fee templates. Configure payment dates and percentage breakdowns for easy collection.
                    </p>
                    <Button 
                      onClick={onManageInstallments}
                      variant="default"
                      className="group px-6 py-6 rounded-lg text-[15px] font-semibold shadow-lg shadow-primary/20 w-full sm:w-auto"
                    >
                      <span>Manage Installments</span>
                      <ArrowRight size={18} className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Late Fee Management Card */}
                <Card className="border-border bg-card shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-10 flex flex-col items-start h-full">
                    <div className="flex items-center space-x-4 mb-5">
                      <div className="p-2.5 bg-orange-500/10 rounded-lg">
                        <AlertCircle className="text-orange-500 w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground tracking-tight">Late Fee Management</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-8 leading-relaxed font-normal flex-grow">
                      Define late fee policies, grace periods, and penalty calculations. Automatically apply late fees to overdue payments based on configured rules.
                    </p>
                    <Button 
                      onClick={onManageLateFee}
                      variant="default"
                      className="group px-6 py-6 rounded-lg text-[15px] font-semibold shadow-lg shadow-orange-500/20 w-full sm:w-auto bg-orange-600 hover:bg-orange-700"
                    >
                      <span>Manage Late Fees</span>
                      <ArrowRight size={18} className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
        </div>
      </div>
    </div>
  );
}
