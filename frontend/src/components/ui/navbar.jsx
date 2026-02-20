/**
 * NavBar Component
 * Reusable navigation bar with proper alignment and responsive design
 * Uses UI kit components (Button, DropdownMenu) with design system colors
 */

import React from 'react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NavBar({ items, activeTab, onTabChange, className }) {
    return (
        <nav
            className={cn(
                'flex gap-1 items-center overflow-visible scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent pb-1',
                className
            )}
            style={{ scrollbarWidth: 'thin' }}
        >
            {items.map((item) => {
                const Icon = item.icon;
                const isActive = item.isActive || activeTab === item.value;

                if (item.hasDropdown) {
                    return (
                        <DropdownMenu key={item.value}>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={cn(
                                        'relative gap-2 px-4 py-2.5 text-sm font-medium h-auto rounded-lg',
                                        isActive
                                            ? 'text-[#3b82f6] bg-[#3b82f6]/[0.12] border border-[#3b82f6]/40'
                                            : 'text-[#94a3b8] hover:text-[#e5e7eb] hover:bg-transparent'
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                    <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="start"
                                className="min-w-[220px] bg-[#0f172a] border border-white/[0.08] rounded-lg shadow-2xl p-2"
                            >
                                {item.items.map((dropdownItem) => {
                                    const isDropdownActive = activeTab === dropdownItem;
                                    return (
                                        <DropdownMenuItem
                                            key={dropdownItem}
                                            onClick={() => onTabChange && onTabChange(dropdownItem)}
                                            className={cn(
                                                'px-3.5 py-2.5 text-[13px] rounded-lg cursor-pointer flex items-center gap-2',
                                                isDropdownActive
                                                    ? 'bg-[#3b82f6]/[0.20] text-[#3b82f6] font-medium'
                                                    : 'text-[#e5e7eb] hover:bg-[#3b82f6]/[0.10]'
                                            )}
                                        >
                                            {isDropdownActive && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                                            )}
                                            {dropdownItem}
                                        </DropdownMenuItem>
                                    );
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    );
                } else {
                    return (
                        <Button
                            key={item.value}
                            variant="ghost"
                            size="sm"
                            onClick={() => onTabChange && onTabChange(item.value)}
                            className={cn(
                                'relative gap-2 px-4 py-2.5 text-sm font-medium h-auto rounded-lg',
                                isActive
                                    ? 'text-[#3b82f6] bg-[#3b82f6]/[0.12] border border-[#3b82f6]/40'
                                    : 'text-[#94a3b8] hover:text-[#e5e7eb] hover:bg-transparent'
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {item.label}
                        </Button>
                    );
                }
            })}
        </nav>
    );
}

// Example Usage:
/*
const navigationItems = [
  { label: 'Dashboard', icon: LayoutDashboard, value: 'Dashboard' },
  { 
    label: 'Fees', 
    icon: IndianRupee, 
    value: 'Fees',
    hasDropdown: true,
    items: ['Student Fees', 'Assign Fees', 'Fee Templates']
  }
];

<NavBar 
  items={navigationItems} 
  activeTab={activeTab} 
  onTabChange={setActiveTab} 
/>
*/
