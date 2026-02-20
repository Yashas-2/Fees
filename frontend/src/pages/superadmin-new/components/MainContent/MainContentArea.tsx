/**
 * MainContentArea Component
 * Purpose: Handles the main content display area with responsive layout
 */

import React, { Suspense, useEffect, useState } from 'react';
import './MainContentArea.css';

// Lazy load heavy components for better performance
const OverviewDashboard = React.lazy(() => import('../Overview/OverviewDashboard'));

// const ServiceManagement = React.lazy(() => import('../ServiceManagement/ServiceManagement'));

// import UnifiedProfileManagement from '../Profile/UnifiedProfileManagement';

const InfluencerManagement = React.lazy(() => import('../InfluencerManagement/InfluencerManagement'));




// const FeedbackManagement = React.lazy(() => import('../FeedbackManagement/FeedbackManagement'));

interface OverviewMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  icon: React.ElementType;
}

interface RecentActivity {
  id: string;
  action: string;
  description: string;
  time: string;
  status: 'success' | 'warning' | 'info';

}

interface MainContentAreaProps {
  activeComponent: string;
  isCollapsed: boolean;
  userData?: any;
  actions?: any;
}

// Import icons for Overview

// import { BatchManagement } from '../InstituteManagement/BatchManagement';
// (AllProfiles now rendered through UnifiedProfileManagement)

// Placeholder Component
const PlaceholderComponent: React.FC<{
  title: string;
  description: string;
}> = ({ title, description }) => (
  <div className="placeholder-component">
    <div className="placeholder-content">
      <h2 className="placeholder-title">{title}</h2>
      <p className="placeholder-description">{description}</p>
      <div className="placeholder-badge">Coming Soon</div>
    </div>
  </div>
);


const MainContentArea: React.FC<MainContentAreaProps> = React.memo(({ activeComponent, isCollapsed, userData, actions }) => {
  class LocalErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; message?: string }> {
    constructor(props: any) { super(props); this.state = { hasError: false }; }
    static getDerivedStateFromError(error: any) { return { hasError: true, message: error?.message }; }
    componentDidCatch(error: any, info: any) { /* eslint-disable no-console */ console.error('Profile subview error', error, info); }
    render() { if (this.state.hasError) { return <div className="p-6 text-sm text-red-600">Profile module error: {this.state.message}</div>; } return this.props.children; }
  }
  const getComponentForId = (id: string): React.ComponentType<any> | null => {
    switch (id) {
      case 'overview':
        return OverviewDashboard;

   

      // Influencer Management
      case 'influencer-management':
      case 'profile-management':
      case 'campaign-management':
      case 'my-campaigns':
      case 'analytics-reports':
      case 'payment-management':
        return () => <InfluencerManagement activeTab={id} />;

      // // Service Management
      // case 'service-management':
      // case 'service-modules':
      // case 'feature-codes':
      // case 'pricing-plans':
      // case 'plan-quotas':
      // case 'usage-records':
      //   return () => <ServiceManagement activeTab={id} />;

      

   
      

      // // Feedback Management
      // case 'feedback-management':
      // case 'question-forms':
      // case 'form-responses':
      // case 'form-analytics':
      // case 'form-templates':
      //   return () => <FeedbackManagement activeTab={id} />;







     


    







      default:
        return OverviewDashboard;
    }
  };

  const ComponentToRender = getComponentForId(activeComponent);

  // TEMP: diagnostic log to verify dynamic import resolution
  if ((activeComponent === 'my-profile' || activeComponent === 'all-profiles' || activeComponent === 'job-fit-cv' || activeComponent === 'my-resume-templates') && !(UnifiedProfileManagement as any)) {
    // eslint-disable-next-line no-console
    console.warn('UnifiedProfileManagement unresolved at runtime');
  }

  // Optimized loading component for Suspense fallback
  const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-gray-600 text-sm">Loading...</p>
      </div>
    </div>
  );




  return (
    <div className={`main-content-area bg-gray-100 dark:bg-gray-900 ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="main-content-container ">
        <Suspense fallback={<LoadingFallback />}>
          <LocalErrorBoundary>
            {ComponentToRender && <ComponentToRender key={activeComponent} />}

          </LocalErrorBoundary>
        </Suspense>
      </div>
    </div>
  );

});

// Memoize the MainContentArea component to prevent unnecessary re-renders
// Only re-render when activeComponent, userData, or refreshTimestamp changes
export default React.memo(MainContentArea, (prevProps, nextProps) => {
  // Return true if we should NOT re-render
  return (
    prevProps.activeComponent === nextProps.activeComponent &&
    prevProps.userData === nextProps.userData &&

    // Allow isCollapsed changes without triggering re-render
    true
  );
});
