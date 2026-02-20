import React, { useState } from 'react';
import { MyCampaign, QuickActionType } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../../../../ui/tabs';
import { 
  ArrowLeft,
  Calendar,
  DollarSign,
  Share2,
  BarChart3,
  Download,
  MessageCircle,
  CheckCircle,
  Upload,
  Link,
  QrCode,
  Target,
  TrendingUp,
  Star
} from 'lucide-react';

// Import Section Components
import {
  LinkManagementSection,
  AnalyticsTrackingSection,
  EarningsPaymentsSection,
  CampaignManagementSection,
  ContentSubmissionsSection,
  ComplianceQualitySection
} from './sections';

interface MyCampaignDetailsEnhancedProps {
  campaign: MyCampaign;
  onBack: () => void;
  onUpdate: (campaign: MyCampaign) => void;
  onQuickAction?: (action: QuickActionType, campaign: MyCampaign) => void;
}

export const MyCampaignDetailsEnhanced: React.FC<MyCampaignDetailsEnhancedProps> = ({
  campaign,
  onBack,
  onUpdate,
  onQuickAction
}) => {
  const [activeTab, setActiveTab] = useState('links');

  // Status configuration
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Paused': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'Approved': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Tab configurations with icons and counts
  const tabConfigs = [
    {
      id: 'links',
      label: 'Link Management',
      icon: Link,
      description: 'Generate & manage affiliate links',
      count: campaign.links.affiliate.length + campaign.links.social.length
    },
    {
      id: 'analytics',
      label: 'Analytics & Tracking',
      icon: BarChart3,
      description: 'Performance metrics & insights',
      count: campaign.performance.clicks
    },
    {
      id: 'earnings',
      label: 'Earnings & Payments',
      icon: DollarSign,
      description: 'Commission tracking & history',
      count: `$${campaign.earnings.total.toFixed(0)}`
    },
    {
      id: 'management',
      label: 'Campaign Management',
      icon: Calendar,
      description: 'Timeline & communication',
      count: '5 tasks'
    },
    {
      id: 'content',
      label: 'Content & Submissions',
      icon: Upload,
      description: 'Deliverables & assets',
      count: campaign.assets.images.length + campaign.assets.videos.length
    },
    {
      id: 'compliance',
      label: 'Compliance & Quality',
      icon: CheckCircle,
      description: 'Guidelines & validation',
      count: '98%'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Left Side - Navigation & Title */}
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={onBack} className="flex items-center">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Campaigns
              </Button>
              
              <div className="border-l border-gray-300 pl-4">
                <div className="flex items-center space-x-3">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{campaign.title}</h1>
                    <p className="text-sm text-gray-600">
                      {campaign.brand} • {campaign.category} • #{campaign.id}
                    </p>
                  </div>
                  <Badge className={getStatusColor(campaign.status)}>
                    {campaign.status}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Right Side - Key Metrics */}
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  ${campaign.earnings.total.toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">Total Earnings</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {campaign.performance.clicks.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">Total Clicks</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {campaign.performance.conversions}
                </div>
                <div className="text-xs text-gray-500">Conversions</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {campaign.performance.clicks > 0 
                    ? ((campaign.performance.conversions / campaign.performance.clicks) * 100).toFixed(2)
                    : '0.00'}%
                </div>
                <div className="text-xs text-gray-500">CVR</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          
          {/* Enhanced Tab Navigation */}
          <div className="bg-white rounded-lg border border-gray-200 p-2">
            <TabsList className="grid w-full grid-cols-6 gap-1 bg-transparent p-1">
              {tabConfigs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="flex flex-col items-center p-3 space-y-1 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-blue-200 border border-transparent rounded-md transition-all duration-200 hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-2">
                      <IconComponent className="h-5 w-5" />
                      <span className="font-medium text-sm hidden lg:inline">{tab.label}</span>
                    </div>
                    <div className="text-xs text-gray-500 hidden lg:block max-w-24 text-center">
                      {tab.description}
                    </div>
                    <Badge variant="secondary" className="text-xs px-2 py-0">
                      {tab.count}
                    </Badge>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {/* Tab Content Sections */}
          <div className="space-y-6">
            
            {/* Link Management Section */}
            <TabsContent value="links" className="space-y-6">
              <LinkManagementSection 
                campaign={campaign} 
                onUpdate={onUpdate}
                onQuickAction={onQuickAction}
              />
            </TabsContent>

            {/* Analytics & Tracking Section */}
            <TabsContent value="analytics" className="space-y-6">
              <AnalyticsTrackingSection 
                campaign={campaign}
                onUpdate={onUpdate}
              />
            </TabsContent>

            {/* Earnings & Payments Section */}
            <TabsContent value="earnings" className="space-y-6">
              <EarningsPaymentsSection 
                campaign={campaign}
                onUpdate={onUpdate}
              />
            </TabsContent>

            {/* Campaign Management Section */}
            <TabsContent value="management" className="space-y-6">
              <CampaignManagementSection 
                campaign={campaign}
                onUpdate={onUpdate}
              />
            </TabsContent>

            {/* Content & Submissions Section */}
            <TabsContent value="content" className="space-y-6">
              <ContentSubmissionsSection 
                campaign={campaign}
                onUpdate={onUpdate}
              />
            </TabsContent>

            {/* Compliance & Quality Section */}
            <TabsContent value="compliance" className="space-y-6">
              <ComplianceQualitySection 
                campaign={campaign}
                onUpdate={onUpdate}
              />
            </TabsContent>

          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default MyCampaignDetailsEnhanced;
