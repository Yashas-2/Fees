/**
 * SuperAdmin Sidebar Component
 * Purpose: Main container that orchestrates sidebar navigation and main content
 */

import React, { useState } from 'react';
import SidebarNavigation from "./SidebarNavigation";
import MainContentArea from "../MainContent/MainContentArea";

interface SuperAdminSidebarProps {
  onComponentChange?: (componentId: string) => void;
  initialComponent?: string;
}

const SuperAdminSidebar: React.FC<SuperAdminSidebarProps> = ({
  onComponentChange,
  initialComponent = "overview",
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [localActiveComponent, setLocalActiveComponent] = useState<string>('overview');

  // Use local state if no external control
  const activeComponent = localActiveComponent;

const handleComponentChange = (componentId: string) => {
  // If the clicked component is already active → deselect it
  if (localActiveComponent === componentId) {
    setLocalActiveComponent(null);
    onComponentChange(null); // Notify parent that it's deselected
  } else {
    setLocalActiveComponent(componentId);
    onComponentChange(componentId);
  }
};


  // Define default actions for all SuperAdmin features
  const defaultActions: Record<string, string[]> = {
    'billing-management': [
      'billing-dashboard',
      'billing-categories', 
      'tax-compliance',
      'discounts',
      'penalties',
      'templates',
      'billing-plans',
      'company',
      'customer',
      'invoices',
      'company-invoices',
      'refunds',
      'billing-settings',
      'reports-analytics'
    ],
    'product-control': [
      'product-features',
      'roles', 
      'role-permissions',
      'policy-templates',
      'policy-template-permissions',
      'business-model'
    ],
    'service-management': ['usage-records'],
    'library-management': [
      'library-dashboard',
      'library-books',
      'library-locations',
      'library-inventory',
      'library-circulation',
      'library-reservations',
      'library-users',
      'library-procurement',
      'library-donations',
      'library-reports',
      'library-settings',
      'library-logs',
      'library-notifications',
      'library-help'
    ],
    'organization-management': ['institutes', 'scheme-elements', 'program-schemes','academic-courses','branch-elements','my-activities'],
    'viral-management-system': ['vms-reports', 'vms-logs'],
    'app-info': ['version-build-information'],
    'influencer-management': [
      'profile-management', 
      'campaign-management', 
      'my-campaigns', 
      'analytics-reports', 
      'payment-management'
    ],
    'id-card-management': ['id-card-dashboard'],
    'job-portal': [
      'company-profile',
      'job-postings', 
      'applied-jobs',
      'search-profiles',
      'dashboard',
      'candidate-shortlisting',
      'team-management',
      'messaging',
      'sourcing'
    ],
    'hr-management': [
      'hr-dashboard',
      'hr-employees', 
      'hr-settings'
    ],
  };

  return (
    <div className="flex h-screen">
      <SidebarNavigation
        activeComponent={activeComponent}
        onComponentChange={handleComponentChange}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        actions={defaultActions}
      />

      <MainContentArea
        activeComponent={activeComponent}
        isCollapsed={isCollapsed}
      />
    </div>
  );
};

export default SuperAdminSidebar;
