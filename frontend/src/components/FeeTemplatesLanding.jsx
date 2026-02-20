import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FeeTemplatesLanding({ onManageClick }) {
  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="bg-[#020617] border border-[#1e293b] rounded-lg p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-white" />
          <h1 className="text-xl font-semibold text-white tracking-tight">
            Fee Templates Management
          </h1>
        </div>
        
        <p className="text-slate-400 text-xs mb-8 max-w-4xl leading-relaxed">
          Create and configure fee structure templates for different student categories, programs, and academic years. Define fee heads, amounts, and applicable groups.
        </p>

        <Button 
          onClick={onManageClick}
          className="relative z-10 px-6 py-2.5 h-auto text-sm"
        >
          <span>Manage Fee Templates</span>
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
