import React, { useState, useEffect } from 'react';
import { MyCampaign, MyCampaignsStats, QuickActionType } from './types';
import { generateMyCampaigns, generateMyCampaignsStats } from './data/myCampaignsData';

// Import Dashboard Components
import { MyCampaignsStatistics } from './components/Dashboard/MyCampaignsStatistics';
import { MyCampaignsTable } from './components/Dashboard/MyCampaignsTable';

// Import Detail Components
import { MyCampaignDetailsUnified } from './components/CampaignDetails/MyCampaignDetailsUnified';
import { ReferralDashboard } from './components/ReferralDashboard/ReferralDashboard';
import { CampaignDetailPage } from './components/CampaignDetail/CampaignDetailPage';

interface MyCampaignsProps {
  className?: string;
}

export const MyCampaigns: React.FC<MyCampaignsProps> = ({ className = '' }) => {
  // State Management
  const [campaigns, setCampaigns] = useState<MyCampaign[]>([]);
  const [stats, setStats] = useState<MyCampaignsStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState<MyCampaign | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'details' | 'referrals' | 'campaign-detail'>('dashboard');

  // Data Loading
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Simulate API loading delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const campaignsData = generateMyCampaigns();
        const statsData = generateMyCampaignsStats();
        
        setCampaigns(campaignsData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to load campaigns data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Event Handlers
  const handleViewCampaign = (campaign: MyCampaign) => {
    setSelectedCampaign(campaign);
    setCurrentView('campaign-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedCampaign(null);
    setCurrentView('dashboard');
  };

  const handleViewReferrals = () => {
    setCurrentView('referrals');
  };

  const handleQuickAction = (action: QuickActionType, campaign: MyCampaign) => {
    console.log(`Quick action: ${action} for campaign: ${campaign.title}`);
    
    switch (action) {
      case 'generate-links':
        // TODO: Implement link generation modal
        break;
      case 'share':
        // TODO: Implement social sharing modal
        break;
      case 'analytics':
        // TODO: Navigate to analytics view
        break;
      case 'download-assets':
        // TODO: Implement asset download
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  const handleCampaignUpdate = (updatedCampaign: MyCampaign) => {
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.id === updatedCampaign.id ? updatedCampaign : campaign
      )
    );
    setSelectedCampaign(updatedCampaign);
    
    // Regenerate stats after campaign update
    const updatedStats = generateMyCampaignsStats();
    setStats(updatedStats);
  };

  // Render Logic
  const renderContent = () => {
    if (currentView === 'campaign-detail' && selectedCampaign) {
      return (
        <CampaignDetailPage
          campaignId={selectedCampaign.id}
          onBack={handleBackToDashboard}
        />
      );
    }

    if (currentView === 'referrals') {
      return (
        <div>
          <div className="mb-6">
            <button
              onClick={handleBackToDashboard}
              className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
            >
              ← Back to Dashboard
            </button>
            <h2 className="text-2xl font-bold text-gray-900">Referral Dashboard</h2>
            <p className="text-gray-600 mt-1">
              Manage your referral links, track analytics, and maximize your earnings
            </p>
          </div>
          <ReferralDashboard />
        </div>
      );
    }

    if (currentView === 'details' && selectedCampaign) {
      return (
        <MyCampaignDetailsUnified
          campaign={selectedCampaign}
          onBack={handleBackToDashboard}
          onUpdate={handleCampaignUpdate}
          onQuickAction={handleQuickAction}
        />
      );
    }

    return (
      <div className="space-y-6">
        {/* Dashboard Statistics */}
        <MyCampaignsStatistics
          stats={stats}
          loading={loading}
        />

        {/* Campaigns Table/Grid */}
        <MyCampaignsTable
          campaigns={campaigns}
          loading={loading}
          onViewCampaign={handleViewCampaign}
          onQuickAction={handleQuickAction}
        />
      </div>
    );
  };

  return (
    <div className={`my-campaigns-container ${className}`}>
      {/* Header - only show on dashboard view */}
      {currentView === 'dashboard' && (
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">My Campaigns</h2>
              <p className="text-gray-600 mt-1">
                Manage your influencer campaigns, track performance, and optimize earnings
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleViewReferrals}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
              >
                <span>🔗</span>
                <span>Referral Dashboard</span>
              </button>
              
              {stats && (
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total Earnings</div>
                  <div className="text-2xl font-bold text-green-600">
                    ${stats.totalEarnings.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-400">
                    ${stats.pendingEarnings.toFixed(2)} pending
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {renderContent()}
    </div>
  );
};
