/**
 * SystemPerformance Component
 * Displays system metrics with beautiful donut charts and performance indicators
 */

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { systemPerformanceData } from '../data/dashboardData';
import { Server, Cpu, HardDrive, Zap, Activity, Clock, Wifi } from 'lucide-react';

const SystemPerformance: React.FC = () => {
  const getPerformanceStatus = (value: number) => {
    if (value >= 80) return 'critical';
    if (value >= 60) return 'warning';
    return 'good';
  };

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3 className="section-title">
          <Activity className="w-5 h-5" />
          System Performance
        </h3>
      </div>
      <div className="section-content">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="performance-item">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-6 h-6 text-green-500" />
            </div>
            <div className="performance-value text-green-600">
              {systemPerformanceData.uptime}
            </div>
            <div className="performance-label">Uptime</div>
          </div>
          
          <div className="performance-item">
            <div className="flex items-center justify-center mb-2">
              <Wifi className="w-6 h-6 text-blue-500" />
            </div>
            <div className="performance-value text-blue-600">
              {systemPerformanceData.responseTime}
            </div>
            <div className="performance-label">Response Time</div>
          </div>
        </div>

        {/* Performance Bars */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="flex items-center gap-2">
                <Server className="w-4 h-4" />
                Server Load
              </span>
              <span className="font-semibold">{systemPerformanceData.serverLoad}%</span>
            </div>
            <div className="performance-indicator">
              <div 
                className={`performance-bar ${getPerformanceStatus(systemPerformanceData.serverLoad)}`}
                style={{ width: `${systemPerformanceData.serverLoad}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Memory Usage
              </span>
              <span className="font-semibold">{systemPerformanceData.memoryUsage}%</span>
            </div>
            <div className="performance-indicator">
              <div 
                className={`performance-bar ${getPerformanceStatus(systemPerformanceData.memoryUsage)}`}
                style={{ width: `${systemPerformanceData.memoryUsage}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                Disk Usage
              </span>
              <span className="font-semibold">{systemPerformanceData.diskUsage}%</span>
            </div>
            <div className="performance-indicator">
              <div 
                className={`performance-bar ${getPerformanceStatus(systemPerformanceData.diskUsage)}`}
                style={{ width: `${systemPerformanceData.diskUsage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Network Traffic */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Network Traffic</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-600">Incoming</div>
              <div className="font-semibold text-green-600">
                {systemPerformanceData.networkTraffic.incoming}
              </div>
            </div>
            <div>
              <div className="text-gray-600">Outgoing</div>
              <div className="font-semibold text-blue-600">
                {systemPerformanceData.networkTraffic.outgoing}
              </div>
            </div>
          </div>
        </div>

        {/* Active Connections */}
        <div className="mt-4 text-center">
          <div className="text-2xl font-bold text-gray-900">
            {systemPerformanceData.activeConnections.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Active Connections</div>
        </div>
      </div>
    </div>
  );
};

export default SystemPerformance;
