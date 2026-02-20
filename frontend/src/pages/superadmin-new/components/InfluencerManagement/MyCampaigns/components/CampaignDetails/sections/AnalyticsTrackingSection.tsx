import React, { useState } from 'react';
import { MyCampaign } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Badge } from '../../../../../../../ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  MousePointer, 
  Target, 
  Globe, 
  Smartphone,
  Monitor,
  MapPin,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';

interface AnalyticsTrackingSectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
}

export const AnalyticsTrackingSection: React.FC<AnalyticsTrackingSectionProps> = ({
  campaign,
  onUpdate
}) => {
  const [dateRange, setDateRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('clicks');

  // Sample analytics data
  const platformTracking = [
    { platform: 'Instagram', clicks: 8500, conversions: 123, revenue: 1840.50, ctr: 12.3, cvr: 1.45 },
    { platform: 'TikTok', clicks: 4200, conversions: 64, revenue: 960.00, ctr: 8.7, cvr: 1.52 },
    { platform: 'YouTube', clicks: 3500, conversions: 89, revenue: 1335.00, ctr: 15.2, cvr: 2.54 },
    { platform: 'Facebook', clicks: 2100, conversions: 32, revenue: 480.00, ctr: 6.8, cvr: 1.52 },
    { platform: 'Twitter', clicks: 1200, conversions: 15, revenue: 225.00, ctr: 4.2, cvr: 1.25 },
    { platform: 'LinkedIn', clicks: 800, conversions: 12, revenue: 180.00, ctr: 9.1, cvr: 1.50 }
  ];

  const clickSources = [
    { source: 'Direct Link Clicks', clicks: 6500, percentage: 32.5 },
    { source: 'Social Media Posts', clicks: 5200, percentage: 26.0 },
    { source: 'Story/Reels', clicks: 3800, percentage: 19.0 },
    { source: 'QR Code Scans', clicks: 2200, percentage: 11.0 },
    { source: 'Email Campaigns', clicks: 1500, percentage: 7.5 },
    { source: 'Other Sources', clicks: 800, percentage: 4.0 }
  ];

  const geographicData = [
    { country: 'United States', clicks: 8500, conversions: 145, flag: '🇺🇸', percentage: 42.5 },
    { country: 'Canada', clicks: 3200, conversions: 58, flag: '🇨🇦', percentage: 16.0 },
    { country: 'United Kingdom', clicks: 2800, conversions: 42, flag: '🇬🇧', percentage: 14.0 },
    { country: 'Australia', clicks: 2100, conversions: 35, flag: '🇦🇺', percentage: 10.5 },
    { country: 'Germany', clicks: 1800, conversions: 28, flag: '🇩🇪', percentage: 9.0 },
    { country: 'France', clicks: 1600, conversions: 22, flag: '🇫🇷', percentage: 8.0 }
  ];

  const deviceBreakdown = [
    { device: 'Mobile', clicks: 14500, percentage: 72.5, icon: Smartphone },
    { device: 'Desktop', clicks: 4200, percentage: 21.0, icon: Monitor },
    { device: 'Tablet', clicks: 1300, percentage: 6.5, icon: Monitor }
  ];

  const timelineData = [
    { date: '2025-08-22', clicks: 445, conversions: 8, revenue: 120.50 },
    { date: '2025-08-23', clicks: 523, conversions: 12, revenue: 180.00 },
    { date: '2025-08-24', clicks: 398, conversions: 6, revenue: 90.00 },
    { date: '2025-08-25', clicks: 234, conversions: 3, revenue: 45.00 },
    { date: '2025-08-26', clicks: 189, conversions: 2, revenue: 30.00 },
    { date: '2025-08-27', clicks: 267, conversions: 4, revenue: 60.00 },
    { date: '2025-08-28', clicks: 298, conversions: 5, revenue: 75.00 }
  ];

  const conversionMetrics = {
    totalConversions: 335,
    conversionRate: 1.67,
    averageOrderValue: 15.25,
    revenuePerClick: 0.254,
    topConvertingSource: 'Instagram Stories',
    bestPerformingTime: '2:00 PM - 4:00 PM',
    peakDay: 'Tuesday'
  };

  const revenueAttribution = [
    { source: 'Instagram Posts', revenue: 1240.50, percentage: 31.2, conversions: 98 },
    { source: 'TikTok Videos', revenue: 960.00, percentage: 24.1, conversions: 64 },
    { source: 'YouTube Reviews', revenue: 890.25, percentage: 22.4, conversions: 67 },
    { source: 'Story Links', revenue: 520.75, percentage: 13.1, conversions: 42 },
    { source: 'Email Newsletter', revenue: 285.00, percentage: 7.2, conversions: 28 },
    { source: 'QR Code Scans', revenue: 78.50, percentage: 2.0, conversions: 8 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            Analytics & Tracking
          </h2>
          <p className="text-gray-600 mt-1">
            Comprehensive performance insights and tracking data
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="all">All Time</option>
          </select>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4 text-center">
            <Eye className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-900">
              {campaign.performance.clicks.toLocaleString()}
            </div>
            <div className="text-sm text-blue-600">Total Clicks</div>
            <div className="text-xs text-blue-500 mt-1">+12.5% vs last week</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-900">
              {conversionMetrics.totalConversions}
            </div>
            <div className="text-sm text-green-600">Conversions</div>
            <div className="text-xs text-green-500 mt-1">+8.3% vs last week</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-900">
              {conversionMetrics.conversionRate.toFixed(2)}%
            </div>
            <div className="text-sm text-purple-600">Conversion Rate</div>
            <div className="text-xs text-purple-500 mt-1">+0.2% vs last week</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4 text-center">
            <MousePointer className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-900">
              ${conversionMetrics.revenuePerClick.toFixed(3)}
            </div>
            <div className="text-sm text-orange-600">Revenue per Click</div>
            <div className="text-xs text-orange-500 mt-1">+5.1% vs last week</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Platform Performance Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" />
              Share Tracking by Platform
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {platformTracking.map((platform, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">{platform.platform}</span>
                    <Badge variant="outline">{platform.cvr.toFixed(2)}% CVR</Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="text-gray-500">Clicks</div>
                      <div className="font-semibold">{platform.clicks.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Conversions</div>
                      <div className="font-semibold text-green-600">{platform.conversions}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Revenue</div>
                      <div className="font-semibold text-blue-600">${platform.revenue.toFixed(2)}</div>
                    </div>
                  </div>

                  {/* Performance Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(platform.clicks / 8500) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Click Sources Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MousePointer className="h-5 w-5 text-green-600" />
              Click Sources Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clickSources.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{source.source}</span>
                      <span className="text-sm text-gray-500">{source.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {source.clicks.toLocaleString()} clicks
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Geographic Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-purple-600" />
              Geographic Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {geographicData.map((country, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{country.flag}</span>
                    <div>
                      <div className="font-medium text-gray-900">{country.country}</div>
                      <div className="text-sm text-gray-500">
                        {country.clicks.toLocaleString()} clicks • {country.conversions} conversions
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{country.percentage}%</div>
                    <div className="text-xs text-gray-500">of total traffic</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-orange-600" />
              Device Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deviceBreakdown.map((device, index) => {
                const IconComponent = device.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <IconComponent className="h-6 w-6 text-gray-600" />
                      <div>
                        <div className="font-semibold text-gray-900">{device.device}</div>
                        <div className="text-sm text-gray-600">{device.clicks.toLocaleString()} clicks</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">{device.percentage}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Attribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Revenue Attribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {revenueAttribution.map((source, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gradient-to-br from-gray-50 to-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900 text-sm">{source.source}</span>
                  <Badge variant="outline">{source.percentage}%</Badge>
                </div>
                <div className="text-2xl font-bold text-green-600 mb-1">
                  ${source.revenue.toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">
                  {source.conversions} conversions
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${source.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Performance Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">Clicks</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">Conversions</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">CVR</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {timelineData.map((day, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-3 text-sm">{new Date(day.date).toLocaleDateString()}</td>
                    <td className="py-3 px-3 text-sm font-medium">{day.clicks}</td>
                    <td className="py-3 px-3 text-sm text-green-600">{day.conversions}</td>
                    <td className="py-3 px-3 text-sm">
                      {day.clicks > 0 ? ((day.conversions / day.clicks) * 100).toFixed(2) : '0.00'}%
                    </td>
                    <td className="py-3 px-3 text-sm font-medium text-blue-600">${day.revenue.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsTrackingSection;
