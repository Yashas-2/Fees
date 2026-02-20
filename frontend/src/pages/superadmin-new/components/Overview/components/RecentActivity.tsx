/**
 * RecentActivity Component
 * Displays recent platform activities with avatars and status
 */

import React from 'react';
import { ActivityData } from '../data/dashboardData';
import { Clock, User, CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

interface RecentActivityProps {
  activities: ActivityData[];
  maxItems?: number;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ 
  activities, 
  maxItems = 6 
}) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'error':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3 className="section-title">
          <Clock className="w-5 h-5" />
          Recent Activity
        </h3>
      </div>
      <div className="section-content">
        <div className="activity-feed">
          {activities.slice(0, maxItems).map((activity) => (
            <div key={activity.id} className="activity-item">
              <div className={`activity-avatar ${activity.status}`}>
                {activity.avatar || getStatusIcon(activity.status)}
              </div>
              
              <div className="activity-content">
                <div className="activity-title">{activity.title}</div>
                <div className="activity-description">{activity.description}</div>
                
                <div className="activity-meta">
                  <div className="activity-time">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </div>
                  {activity.user && (
                    <div className="activity-user">
                      <User className="w-3 h-3" />
                      {activity.user}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All Activities
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
