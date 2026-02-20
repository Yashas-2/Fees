import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Users as UsersIcon,
  DollarSign,
  TrendingUp,
  Clock,
  Calendar,
  PieChart,
  History,
  Info,
  ArrowUpRight,
  PlusCircle,
  FileText,
  CreditCard,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';



const QuickAction = ({ title, description, icon: Icon, color, iconColor, onClick }) => (
  <Button
    variant="ghost"
    onClick={onClick}
    className="flex items-center space-x-4 p-4 rounded-lg bg-card/50 border border-border hover:border-primary/50 hover:bg-accent/50 transition-all text-left group w-full shadow-sm hover:shadow-md h-auto justify-start"
  >
    <div className={cn("p-3 rounded-lg group-hover:scale-110 transition-transform shadow-sm", color)}>
      <Icon size={20} className={cn(iconColor || "text-white")} />
    </div>
    <div>
      <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{title}</p>
      <p className="text-[11px] text-muted-foreground font-medium">{description}</p>
    </div>
  </Button>
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_planned: 0,
    total_collected: 0,
    pending_fees: 0,
    overdue_students: 0,
    today_collection: 0,
    today_transactions: 0,
    pending_students_count: 0,
    collection_rate: 0,
    recent_collections: []
  });

  useEffect(() => {
    fetch('http://localhost:8000/api/fees/stats/')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  return (
    <div className="p-8 bg-background text-foreground h-full overflow-y-auto selection:bg-primary/30">
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-foreground tracking-tight flex items-center">
              Overview
            </h1>
            <p className="text-xs text-muted-foreground mt-2">
              Welcome back, Admin. Here's what's happening with your fee collections today.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="bg-background hover:bg-accent hover:text-accent-foreground border-border transition-all">
              <FileText size={16} className="mr-2 text-muted-foreground" />
              Reports
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm transition-all">
              <PlusCircle size={16} className="mr-2" />
              Collect Fee
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border shadow-sm">
            <p className="text-sm font-medium text-muted-foreground mb-2">Total Revenue Expected</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">₹{(stats.total_planned || 0).toLocaleString()}</span>
            </div>
          </Card>

          <Card className="p-6 border shadow-sm">
            <p className="text-sm font-medium text-muted-foreground mb-2">Total Collected</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-emerald-500">₹{(stats.total_collected || 0).toLocaleString()}</span>
              {stats.today_collection > 0 && (
                <Badge variant="success" className="rounded-full px-2 py-0.5">
                  +₹{stats.today_collection.toLocaleString()} today
                </Badge>
              )}
            </div>
          </Card>

          <Card className="p-6 border shadow-sm">
            <p className="text-sm font-medium text-muted-foreground mb-2">Pending Revenue</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-orange-500">₹{(stats.pending_fees || 0).toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{stats.pending_students_count || 0} students pending</p>
          </Card>

          <Card className="p-6 border shadow-sm">
            <p className="text-sm font-medium text-muted-foreground mb-2">Overdue Accounts</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-red-500">{stats.overdue_students || 0}</span>
              <span className="text-xs text-muted-foreground">students</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
          </Card>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Left Column: Recent Collections & Insights (3/4) */}
          <div className="lg:col-span-3 space-y-8">
            <Card className="border-border bg-card/50 backdrop-blur-sm overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border/50 flex justify-between items-center bg-muted/30">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary-green/10 rounded-lg">
                    <History size={18} className="text-primary-green" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground tracking-tight">Recent Transactions</h2>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs font-bold uppercase tracking-wider">
                  View All Activity
                </Button>
              </div>

              <CardContent className="p-0">
                {stats.recent_collections && stats.recent_collections.length > 0 ? (
                  <div className="divide-y divide-border/50">
                    {stats.recent_collections.map((collection) => (
                      <div key={collection.id} className="flex items-center justify-between p-5 hover:bg-accent/50 transition-all group">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-muted to-secondary flex items-center justify-center text-muted-foreground font-black border border-border group-hover:border-primary/50 transition-colors shadow-inner">
                              {collection.student_name.charAt(0)}
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary-green rounded-full border-2 border-background flex items-center justify-center">
                              <CreditCard size={10} className="text-white" />
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{collection.student_name}</p>
                            <p className="text-[11px] text-muted-foreground font-medium tracking-wide">{collection.template_name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-base font-black text-primary-green">+₹{(collection.amount || 0).toLocaleString()}</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-0.5">{collection.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 bg-muted/50 rounded-lg border border-border flex items-center justify-center mb-4">
                      <Info size={28} className="text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground font-medium italic">No transactions recorded in this period</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Performance Banner */}
            <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/20 rounded-lg p-8 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.1),transparent)] pointer-events-none" />
              <div className="flex items-start space-x-6 relative z-10">
                <div className="p-4 bg-primary/20 rounded-lg shadow-xl shadow-primary/10">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-foreground text-xl font-bold mb-1 tracking-tight">Collection Performance</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                    Your current collection efficiency is <span className="text-primary-green font-bold">{(stats.collection_rate || 0).toFixed(1)}%</span>.
                    Automated reminders have reduced overdue payments by 15% this month.
                  </p>
                </div>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 font-bold rounded-lg transition-all shadow-xl hover:scale-105 relative z-10">
                Optimize Now
              </Button>
            </div>
          </div>

          {/* Right Column: Quick Actions & Upcoming (1/4) */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1 mb-4">Quick Operations</h3>
              <QuickAction
                title="Manage Students"
                description="View and edit student profiles"
                icon={UsersIcon}
                color="bg-primary"
                iconColor="text-primary-foreground"
              />
              <QuickAction
                title="Defaulters List"
                description="Export students with overdue fees"
                icon={AlertTriangle}
                color="bg-destructive"
                iconColor="text-destructive-foreground"
              />
              <QuickAction
                title="System Settings"
                description="Configure fee templates"
                icon={PlusCircle}
                color="bg-secondary"
                iconColor="text-secondary-foreground"
              />
            </div>

            <Card className="border-border bg-card/50 backdrop-blur-sm shadow-sm">
              <div className="p-5 border-b border-border/50">
                <h3 className="text-sm font-bold text-foreground tracking-tight flex items-center">
                  <Calendar size={16} className="mr-2 text-primary-orange" />
                  Upcoming Due Dates
                </h3>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-14 h-14 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                    <Clock size={24} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-xs font-medium px-4">
                    No settlements expected in the next 48 hours.
                  </p>
                </div>
                <Button variant="outline" className="w-full bg-background hover:bg-accent hover:text-accent-foreground border-border text-xs font-bold h-10">
                  Setup Schedule
                </Button>
              </CardContent>
            </Card>

            {/* Daily Summary Card */}
            <Card className="border-border bg-gradient-to-b from-primary/10 to-card/50 p-5 shadow-sm">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3">Daily Summary</p>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Today's Collections</span>
                  <span className="text-xs font-bold text-foreground">₹{stats.today_collection.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Transactions</span>
                  <span className="text-xs font-bold text-foreground">{stats.today_transactions}</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-muted-foreground">Daily Target</span>
                    <span className="text-[10px] text-primary-green font-bold">75%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-3/4 rounded-full" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}

