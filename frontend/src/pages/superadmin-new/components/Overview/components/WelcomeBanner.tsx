/**
 * WelcomeBanner Component
 * Displays a beautiful welcome banner with animated elements
 */

import React from 'react';
import { Crown, Users, BookOpen, Award, Clock, Heart, Calendar } from 'lucide-react';

const WelcomeBanner: React.FC = () => {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const stats = [
    { label: 'Total Users', value: '24,847', icon: Users },
    { label: 'Active Courses', value: '1,247', icon: BookOpen },
    { label: 'Certificates', value: '8,394', icon: Award }
  ];

  return (
    <div className="welcome-section">
      <div className="welcome-content">
        <div className="welcome-header">
          <h1 className="welcome-title">
            Welcome back, Super Admin! 
            <Heart className="w-8 h-8 ml-2 text-red-500 inline-block animate-pulse" />
          </h1>
          <div className="welcome-subtitle">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            {currentDate} • {currentTime}
          </div>
        </div>
        
        <div className="welcome-stats">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="welcome-stat">
                <div className="welcome-stat-icon">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="welcome-stat-number">{stat.value}</div>
                <div className="welcome-stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
