/**
 * RevenueChart Component
 * Displays revenue analytics with beautiful charts using Recharts
 */

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { revenueData } from '../data/dashboardData';
import { BarChart3, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const RevenueChart: React.FC = () => {
  const currentMonth = revenueData[revenueData.length - 1];
  const previousMonth = revenueData[revenueData.length - 2];
  
  const revenueChange = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue * 100).toFixed(1);
  const profitChange = ((currentMonth.profit - previousMonth.profit) / previousMonth.profit * 100).toFixed(1);

  // Revenue source breakdown for pie chart
  const revenueSourceData = [
    { name: 'Course Sales', value: 45, color: '#667eea' },
    { name: 'Subscriptions', value: 30, color: '#764ba2' },
    { name: 'Certificates', value: 15, color: '#f093fb' },
    { name: 'Partnerships', value: 10, color: '#4facfe' }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{`${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {`${entry.dataKey}: $${entry.value.toLocaleString()}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="charts-grid">
      {/* Main Revenue Chart */}
      <div className="chart-container">
        <div className="chart-title">
          <BarChart3 className="w-6 h-6 text-blue-600" />
          Revenue Analytics
        </div>
        
        {/* Revenue Summary Cards */}
        <div className="revenue-summary">
          <div className="revenue-summary-item">
            <div className="revenue-summary-value revenue-blue">
              ${currentMonth.revenue.toLocaleString()}
            </div>
            <div className="revenue-summary-label">Total Revenue</div>
            <div className={`text-xs mt-1 flex items-center justify-center gap-1 ${
              parseFloat(revenueChange) >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {parseFloat(revenueChange) >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(parseFloat(revenueChange))}%
            </div>
          </div>
          <div className="revenue-summary-item">
            <div className="revenue-summary-value revenue-red">
              ${currentMonth.expenses.toLocaleString()}
            </div>
            <div className="revenue-summary-label">Total Expenses</div>
          </div>
          <div className="revenue-summary-item">
            <div className="revenue-summary-value revenue-green">
              ${currentMonth.profit.toLocaleString()}
            </div>
            <div className="revenue-summary-label">Net Profit</div>
            <div className={`text-xs mt-1 flex items-center justify-center gap-1 ${
              parseFloat(profitChange) >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {parseFloat(profitChange) >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(parseFloat(profitChange))}%
            </div>
          </div>
        </div>

        <div className="revenue-chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="month" 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stackId="1"
                stroke="#667eea"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stackId="2"
                stroke="#ef4444"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorExpenses)"
              />
              <Area
                type="monotone"
                dataKey="profit"
                stackId="3"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorProfit)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue Sources Pie Chart */}
      <div className="chart-container">
        <div className="chart-title">
          <DollarSign className="w-6 h-6 text-green-600" />
          Revenue Sources
        </div>
        
        <div className="chart-content">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={revenueSourceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {revenueSourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => [`${value}%`, 'Percentage']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry) => (
                  <span style={{ color: entry.color, fontWeight: 600 }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
