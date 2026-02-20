/**
 * MetricsCard Component
 * Enhanced with mini charts and professional design
 */

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { MetricData } from '../data/dashboardData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricsCardProps {
  metric: MetricData;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ metric }) => {
  const {
    title,
    value,
    change,
    changeType,
    icon: Icon,
    color,
    trend
  } = metric;

  const getTrendIcon = () => {
    switch (changeType) {
      case 'positive':
        return <TrendingUp className="w-4 h-4" />;
      case 'negative':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  // Create mini chart data
  const chartData = trend.map((value, index) => ({
    name: `Day ${index + 1}`,
    value: value
  }));

  // Create pie chart data for progress visualization
  const progressValue = Math.abs(parseFloat(change.replace('%', '')));
  const pieData = [
    { name: 'Progress', value: progressValue, color: changeType === 'positive' ? '#10b981' : '#ef4444' },
    { name: 'Remaining', value: 100 - progressValue, color: '#e5e7eb' }
  ];

  return (
    <div className="metric-card">
      <div className="metric-header">
        <div className="metric-info">
          <h3>{title}</h3>
          <div className="metric-value">{value}</div>
          <div className={`metric-change ${changeType}`}>
            {getTrendIcon()}
            {change}
          </div>
        </div>
        <div className={`metric-icon ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Enhanced Chart Section */}
      <div className="metric-chart">
        {title.includes('Users') || title.includes('Revenue') ? (
          // Bar chart for Users and Revenue
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Bar 
                dataKey="value" 
                fill={changeType === 'positive' ? '#10b981' : changeType === 'negative' ? '#ef4444' : '#6b7280'}
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          // Mini pie chart for other metrics
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={20}
                outerRadius={35}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default MetricsCard;
