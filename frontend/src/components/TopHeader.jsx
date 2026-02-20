import React from 'react';
import {
  LayoutDashboard,
  Settings,
  Users,
  BookOpen,
  Calendar,
  IndianRupee,
  ClipboardCheck,
  CalendarCheck,
  Activity,
  ChevronDown,
  FileCheck,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

function TopHeader({ onTabChange, activeTab }) {
  const [openDropdown, setOpenDropdown] = React.useState(null);
  const timeoutRef = React.useRef(null);

  const handleMouseEnter = (value) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setOpenDropdown(value);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  const [selectedInstitute, setSelectedInstitute] = React.useState({
    name: 'Malnad College of Engineering',
    location: 'Excellence in Education',
    initial: 'M'
  });

  const institutes = [
    { name: 'Malnad College of Engineering', location: 'Excellence in Education', initial: 'M' },
    { name: 'City Engineering College', location: 'Bangalore', initial: 'C' },
    { name: 'Global Tech Institute', location: 'Mysore', initial: 'G' },
  ];

  // Navigation items structured for UI kit
  const navigationItems = [
    { label: 'Overview', icon: LayoutDashboard, value: 'Overview', hasDropdown: false },
    {
      label: 'Setup',
      icon: Settings,
      value: 'Setup',
      hasDropdown: true,
      items: ['Academic Year', 'Classes', 'Sections', 'Subjects'],
    },
    {
      label: 'People',
      icon: Users,
      value: 'People',
      hasDropdown: true,
      items: ['Students', 'Teachers', 'Staff', 'Parents'],
    },
    {
      label: 'Academics',
      icon: BookOpen,
      value: 'Academics',
      hasDropdown: true,
      items: ['Subjects', 'Chapters'],
    },
    {
      label: 'Time Table',
      icon: Calendar,
      value: 'Time Table',
      hasDropdown: true,
      items: ['View Timetable', 'Assign Periods'],
    },
    {
      label: 'Fees',
      icon: IndianRupee,
      value: 'Fees',
      hasDropdown: true,
      items: ['Overview', 'Fee Templates', 'Installments & Late Fee', 'Assign Fees', 'Student Fees', 'Adjustments', 'My Payment'],
    },
    {
      label: 'Settings',
      icon: Settings,
      value: 'Settings',
      hasDropdown: true,
      items: ['General', 'Notifications', 'Users', 'Table Demo'],
    },
    {
      label: 'Attendance',
      icon: ClipboardCheck,
      value: 'Attendance',
      hasDropdown: true,
      items: ['Mark Attendance', 'View Reports'],
    },
    {
      label: 'Leave',
      icon: CalendarCheck,
      value: 'Leave',
      hasDropdown: true,
      items: ['Apply Leave', 'Approve Leave', 'Leave History'],
    },
    { label: 'Activity', icon: Activity, value: 'Activity', hasDropdown: false },
    {
      label: 'Assessments',
      icon: FileCheck,
      value: 'Assessments',
      hasDropdown: true,
      items: ['Create Assessment', 'View Results', 'Gradebook'],
    },
    {
      label: 'Exam Management',
      icon: GraduationCap,
      value: 'Exam Management',
      hasDropdown: true,
      items: ['Exam Schedule', 'Admit Cards', 'Exam Results', 'Reports'],
    },
  ];

  return (
    <>
      {/* Institutional Header */}
      {/* Institutional Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 bg-[#1e293b] text-white">
        <div className="flex flex-col sm:flex-row items-center gap-8">
          {/* Left: Logo/Name */}
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group hover:opacity-90 transition-opacity">
                  <div className="h-12 w-12 rounded-md bg-white/10 flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-colors">
                    <span className="text-xl font-bold">{selectedInstitute.initial}</span>
                  </div>
                  <div>
                    <h1 className="font-bold text-lg sm:text-xl flex items-center gap-2">
                      {selectedInstitute.name}
                      <ChevronDown className="h-4 w-4 text-white/50 group-hover:text-white transition-colors" />
                    </h1>
                    <p className="text-sidebar-primary-foreground/80 text-xs sm:text-sm">{selectedInstitute.location}</p>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-[#1e293b] border-slate-700 text-white">
                {institutes.map((institute) => (
                  <DropdownMenuItem
                    key={institute.name}
                    className="cursor-pointer hover:bg-white/10 focus:bg-white/10 focus:text-white"
                    onClick={() => setSelectedInstitute(institute)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-white/10 flex items-center justify-center border border-white/10">
                        <span className="font-bold text-sm">{institute.initial}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{institute.name}</p>
                        <p className="text-xs text-white/60">{institute.location}</p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Right: Status/Info */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/20 rounded-full">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-green-200 text-xs font-bold tracking-wide uppercase">Active</span>
              </div>
            </div>


          </div>
        </div>
      </div>
      {/* Navigation Bar */}
      <div className="bg-[#090f1f] border-b border-border shadow-sm sticky top-0 z-50">
        <div className="w-full">
          <div className="max-w-full mx-auto px-4 sm:px-6 py-2">
            <nav className="flex items-center gap-1 overflow-x-auto scrollbar-custom p-1 whitespace-nowrap">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                // Check if this tab is active directly OR if one of its dropdown items is the active tab
                const isChildActive = item.items && item.items.includes(activeTab);
                const isActive = item.isActive || activeTab === item.value || isChildActive;

                if (item.hasDropdown) {
                  const isDropdownOpen = openDropdown === item.value;
                  const showActiveStyles = isActive;
                  
                  return (
                    <DropdownMenu
                      key={item.value}
                      open={isDropdownOpen}
                      onOpenChange={(isOpen) => {
                        setOpenDropdown(isOpen ? item.value : null);
                      }}
                      modal={false}
                    >
                      <div
                        onMouseEnter={() => handleMouseEnter(item.value)}
                        onMouseLeave={handleMouseLeave}
                        className="inline-block"
                      >
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onTabChange && onTabChange(item.value)}
                            className={cn(
                              'relative gap-2 px-3 py-1.5 text-[13px] font-medium h-8 transition-all shrink-0 group overflow-visible rounded-none hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:bg-transparent',
                              showActiveStyles
                                ? 'text-[#2055c0]'
                                : 'text-slate-400 hover:text-slate-200'
                            )}
                          >
                            {/* Inner box - pure rectangle */}
                            <span className={cn(
                              "absolute inset-0 pointer-events-none transition-colors border rounded-none",
                              showActiveStyles ? "border-[#23275e]" : "border-transparent"
                            )} />
                            {/* Bottom Indicator */}
                            {showActiveStyles && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0c1f49]" />}

                            <Icon className={cn("h-4 w-4 relative z-10", showActiveStyles ? "text-[#2055c0]" : "text-slate-400 group-hover:text-slate-200")} />
                            <span className="relative z-10">{item.label}</span>
                            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200 relative z-10", showActiveStyles ? "text-[#2055c0] opacity-100" : "opacity-60 group-hover:opacity-100", isDropdownOpen && "rotate-180")} />
                          </Button>
                        </DropdownMenuTrigger>
                      </div>
                      <DropdownMenuContent
                        onMouseEnter={() => handleMouseEnter(item.value)}
                        onMouseLeave={handleMouseLeave}
                        align="start"
                        className="min-w-[180px] bg-[#050c1f] border-[#0f275a] p-1"
                      >
                        {item.items.map((dropdownItem) => {
                          const isDropdownActive = activeTab === dropdownItem;
                          return (
                            <DropdownMenuItem
                              key={dropdownItem}
                              onClick={() => onTabChange && onTabChange(dropdownItem)}
                              className={cn(
                                'cursor-pointer text-slate-400 focus:bg-[#895af6] focus:text-white group',
                                isDropdownActive && 'bg-[#0f275a] text-[#286bf0] font-medium'
                              )}
                            >
                              <span className={cn(
                                "w-1.5 h-1.5 rounded-full mr-2 shrink-0 transition-colors",
                                isDropdownActive ? "bg-[#286bf0]" : "bg-slate-600 group-focus:bg-white"
                              )} />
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
                        'relative gap-2 px-3 py-1.5 text-[13px] font-medium h-8 transition-all shrink-0 group overflow-visible rounded-none hover:bg-transparent focus:bg-transparent active:bg-transparent',
                        isActive
                          ? 'text-[#2055c0]'
                          : 'text-slate-400 hover:text-slate-200'
                      )}
                    >
                      {/* Inner box - pure rectangle */}
                      <span className={cn(
                        "absolute inset-0 pointer-events-none transition-colors border rounded-none",
                        isActive ? "border-[#23275e]" : "border-transparent"
                      )} />
                      {/* Bottom Indicator */}
                      {isActive && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0c1f49]" />}

                      <Icon className={cn("h-4 w-4 relative z-10", isActive ? "text-[#2055c0]" : "text-slate-400 group-hover:text-slate-200")} />
                      <span className="relative z-10">{item.label}</span>
                    </Button>
                  );
                }
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopHeader;
