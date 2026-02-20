/**
 * Overview Dashboard Component
 * Enhanced main dashboard with beautiful charts and animations
 */

import React, { Suspense } from 'react';
import { metricsData, recentActivities } from './data/dashboardData';
import MetricsCard from './components/MetricsCard';
import WelcomeBanner from './components/WelcomeBanner';
import RecentActivity from './components/RecentActivity';
import QuickActions from './components/QuickActions';
import TopCourses from './components/TopCourses';
import SystemPerformance from './components/SystemPerformance';
import RevenueChart from './components/RevenueChart';
import './styles/Overview.css';

const LoadingComponent = () => (
  <div className="loading-skeleton rounded-lg h-32"></div>
);

const OverviewDashboard: React.FC = () => {
  return (
    <div className="overview-content">
      {/* Welcome Banner with Animation */}
      <Suspense fallback={<LoadingComponent />}>
        <WelcomeBanner />
      </Suspense>

      {/* Enhanced Metrics Grid */}
      <div className="metrics-grid">
        {metricsData.map((metric, index) => (
          <div 
            key={metric.id} 
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <MetricsCard metric={metric} />
          </div>
        ))}
      </div>

      {/* Beautiful Charts Section */}
      <Suspense fallback={<LoadingComponent />}>
        <RevenueChart />
      </Suspense>

      {/* Enhanced Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-column">
          <Suspense fallback={<LoadingComponent />}>
            <RecentActivity activities={recentActivities} />
          </Suspense>
          
          <Suspense fallback={<LoadingComponent />}>
            <QuickActions />
          </Suspense>
        </div>

        {/* Right Column */}
        <div className="dashboard-column">
          <Suspense fallback={<LoadingComponent />}>
            <TopCourses />
          </Suspense>
          
          <Suspense fallback={<LoadingComponent />}>
            <SystemPerformance />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default OverviewDashboard;
