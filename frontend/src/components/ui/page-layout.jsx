/**
 * PageLayout Component
 * Standardized page layout with proper alignment and spacing
 */

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function PageLayout({
    title,
    description,
    badge,
    actions,
    children,
    className
}) {
    return (
        <div className={cn('p-6 lg:p-10 bg-background text-foreground h-full overflow-y-auto', className)}>
            <div className="max-w-[1600px] mx-auto">
                {/* Page Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
                    <div className="flex-1">
                        {badge && (
                            <div className="flex items-center space-x-2 mb-2">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                                    {badge}
                                </span>
                            </div>
                        )}
                        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
                        {description && (
                            <p className="text-muted-foreground mt-1.5 text-sm">{description}</p>
                        )}
                    </div>

                    {actions && (
                        <div className="flex flex-wrap gap-3">
                            {actions}
                        </div>
                    )}
                </div>

                {/* Page Content */}
                <div>{children}</div>
            </div>
        </div>
    );
}

// Example Usage:
/*
<PageLayout
  title="Student Fees"
  description="Manage and track student fee payments"
  badge="Live Overview"
  actions={
    <>
      <Button variant="outline">Export</Button>
      <Button>Add Payment</Button>
    </>
  }
>
  <DataTable columns={columns} data={data} />
</PageLayout>
*/
