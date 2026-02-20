/**
 * QuickActions Component
 * Displays quick action buttons for common tasks
 */

import React from 'react';
import { quickActionsData } from '../data/dashboardData';

const QuickActions: React.FC = () => {
  const handleAction = (action: string) => {
    // Handle navigation or action
    console.log(`Navigate to: ${action}`);
  };

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3 className="section-title">Quick Actions</h3>
      </div>
      <div className="section-content">
        <div className="quick-actions">
          {quickActionsData.map((action) => {
            const Icon = action.icon;
            return (
              <div
                key={action.id}
                className="quick-action group"
                onClick={() => handleAction(action.action)}
              >
                <div className={`quick-action-icon ${action.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="quick-action-title">{action.title}</div>
                <div className="quick-action-description">{action.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
