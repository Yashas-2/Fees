import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Input } from '../../../../../../ui/input';
import { Progress } from '../../../../../../ui/progress';
import { CampaignReferralSystem } from '../CampaignReferralSystem/CampaignReferralSystem';
import { 
  ArrowLeft,
  Share,
  Download,
  TrendingUp,
  Users,
  Eye,
  Heart,
  MessageCircle,
  ExternalLink,
  DollarSign,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Globe,
  Target,
  UserCheck,
  Link2,
  Upload
} from 'lucide-react';

interface CampaignDetailPageProps {
  campaignId?: string;
  onBack?: () => void;
}

export const CampaignDetailPage: React.FC<CampaignDetailPageProps> = ({ 
  campaignId = 'summer-fashion-2025',
  onBack
}) => {
  const [activeAnalyticsTab, setActiveAnalyticsTab] = useState('Platform Performance');

  // Campaign data based on your screenshot
  const campaignData = {
    title: 'Summer Fashion Collection 2025',
    brand: 'StyleHub Fashion',
    category: 'Fashion',
    status: 'Active',
    description: 'Promote our latest summer collection featuring trendy outfits, accessories, and lifestyle products.',
    
    // Referral system data
    referralCode: 'SUMMER2025REF',
    referralLink: 'https://stylehub.com/ref/summer2025ref',
    organizer: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@stylehub.com',
      phone: '+91 7483868010',
      avatar: ''
    },
    
    // Analytics data matching your screenshot
    platformPerformance: [
      { platform: 'Instagram', value: 6250, color: 'bg-pink-500' },
      { platform: 'TikTok', value: 4375, color: 'bg-black' },
      { platform: 'YouTube', value: 1875, color: 'bg-red-500' }
    ],
    
    ageDemographics: [
      { range: '18-24', percentage: 45, color: 'bg-blue-500' },
      { range: '25-34', percentage: 35, color: 'bg-green-500' },
      { range: '35-44', percentage: 15, color: 'bg-yellow-500' },
      { range: '45+', percentage: 5, color: 'bg-gray-500' }
    ],
    
    geographicData: [
      { country: 'United States', percentage: 60, color: 'bg-blue-600' },
      { country: 'Canada', percentage: 25, color: 'bg-red-500' },
      { country: 'United Kingdom', percentage: 10, color: 'bg-purple-500' },
      { country: 'Others', percentage: 5, color: 'bg-gray-500' }
    ],
    
    // Content submissions from your screenshot
    contentSubmissions: [
      {
        id: 1,
        title: 'Summer Collection Launch Post',
        platform: 'Instagram Post',
        date: '2025-06-15',
        status: 'approved',
        metrics: {
          likes: 3420,
          comments: 156,
          shares: 89,
          clicks: 1250,
          revenue: 2840
        },
        thumbnail: '📸'
      },
      {
        id: 2,
        title: 'TikTok Dance Challenge',
        platform: 'TikTok Video',
        date: '2025-07-05',
        status: 'approved',
        metrics: {
          likes: 8920,
          comments: 456,
          shares: 234,
          clicks: 3400,
          revenue: 4560
        },
        thumbnail: '🎵'
      },
      {
        id: 3,
        title: 'Product Review Video',
        platform: 'YouTube Video',
        date: '2025-08-20',
        status: 'pending',
        metrics: {
          likes: 0,
          comments: 0,
          shares: 0,
          clicks: 0,
          revenue: 0
        },
        thumbnail: '📹'
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatNumber = (num: number) => {
    if (num === 0) return '0';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    if (amount === 0) return '$0';
    return '$' + amount.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Campaigns
            </Button>
            
            <div className="border-l border-gray-300 pl-4">
              <h1 className="text-2xl font-bold text-gray-900">{campaignData.title}</h1>
              <div className="flex items-center space-x-3 mt-1">
                <span className="text-gray-600">{campaignData.brand}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{campaignData.category}</span>
                <Badge className={campaignData.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                  {campaignData.status}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <UserCheck className="h-4 w-4 mr-2" />
              Contact Brand
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        
        {/* Analytics Breakdown Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-xl">Analytics Breakdown</CardTitle>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Platform Performance */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Platform Performance</h3>
                <div className="space-y-4">
                  {campaignData.platformPerformance.map((platform) => (
                    <div key={platform.platform} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{platform.platform}</span>
                        <span className="text-sm font-bold text-gray-900">{platform.value.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${platform.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${(platform.value / 6250) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Age Demographics */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Age Demographics</h3>
                <div className="space-y-4">
                  {campaignData.ageDemographics.map((demo) => (
                    <div key={demo.range} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{demo.range}</span>
                        <span className="text-sm font-bold text-gray-900">{demo.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${demo.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${demo.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geographic Data */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Geographic Data</h3>
                <div className="space-y-4">
                  {campaignData.geographicData.map((geo) => (
                    <div key={geo.country} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{geo.country}</span>
                        <span className="text-sm font-bold text-gray-900">{geo.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${geo.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${geo.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Submissions Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Upload className="h-5 w-5 text-green-600" />
              <CardTitle className="text-xl">Content Submissions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {campaignData.contentSubmissions.map((submission) => (
                <div key={submission.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {submission.thumbnail}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{submission.title}</h4>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className="text-sm text-gray-600">{submission.platform}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-600">{submission.date}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(submission.status)}>
                      {submission.status}
                    </Badge>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-5 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-500">
                        {formatNumber(submission.metrics.likes)}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-500">
                        {formatNumber(submission.metrics.comments)}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Comments</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">
                        {formatNumber(submission.metrics.shares)}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Shares</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-500">
                        {formatNumber(submission.metrics.clicks)}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Clicks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-500">
                        {formatCurrency(submission.metrics.revenue)}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Revenue</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Referral System Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Link2 className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-xl">Affiliate Links & Communication</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CampaignReferralSystem campaignData={campaignData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
